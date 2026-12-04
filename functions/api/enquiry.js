const MAX_BODY_BYTES = 8 * 1024 * 1024;
const MAX_ATTACHMENT_BYTES = 7.5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "application/pdf"];

function jsonResponse(body, status) {
  return new Response(JSON.stringify(body), {
    status: status,
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}

function cleanLine(value, maxLength) {
  return String(value || "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, maxLength);
}

function detectType(bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "image/png";
  if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) return "image/gif";
  if (bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46) return "application/pdf";
  if (
    bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
    bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50
  ) return "image/webp";
  return "";
}

function base64(bytes) {
  let binary = "";
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode.apply(null, bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary);
}

async function readBoundedForm(request) {
  const contentType = request.headers.get("Content-Type");
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;

  while (true) {
    const result = await reader.read();
    if (result.done) break;
    total += result.value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(result.value);
  }

  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new Response(body, { headers: { "Content-Type": contentType } }).formData();
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) {
    return jsonResponse({ error: "Request origin was not accepted." }, 403);
  }

  const contentLength = Number(request.headers.get("Content-Length") || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: "The request is too large." }, 413);
  }

  if (!request.headers.get("Content-Type")?.toLowerCase().startsWith("multipart/form-data;")) {
    return jsonResponse({ error: "Use the enquiry form to submit your message." }, 415);
  }

  let form;
  try {
    form = await readBoundedForm(request);
  } catch {
    return jsonResponse({ error: "The enquiry could not be read. Please try again." }, 400);
  }
  if (!form) return jsonResponse({ error: "The request is too large." }, 413);

  if (cleanLine(form.get("company_website"), 200)) {
    return jsonResponse({ ok: true }, 200);
  }

  const name = cleanLine(form.get("name"), 100);
  const phone = cleanLine(form.get("phone"), 20);
  const email = cleanLine(form.get("email"), 150);
  const topic = cleanLine(form.get("topic"), 150);
  const details = String(form.get("details") || "").replace(/\u0000/g, "").trim().slice(0, 3000);
  const digits = phone.replace(/\D/g, "");

  if (name.length < 2 || digits.length < 10 || digits.length > 15 || !/^[+0-9()\s.-]+$/.test(phone)) {
    return jsonResponse({ error: "Please check your name and phone number." }, 400);
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ error: "Please enter a valid email address." }, 400);
  }
  if (!topic || details.length < 10) {
    return jsonResponse({ error: "Please provide an enquiry type and at least 10 characters of details." }, 400);
  }

  const attachments = [];
  let totalAttachmentBytes = 0;
  for (const fieldName of ["attachment-1", "attachment-2", "attachment-3"]) {
    const file = form.get(fieldName);
    if (!file || typeof file === "string" || !file.name) continue;

    totalAttachmentBytes += file.size;
    if (file.size === 0 || totalAttachmentBytes > MAX_ATTACHMENT_BYTES) {
      return jsonResponse({ error: "Please keep all attachments together below 7.5 MB." }, 413);
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    const type = detectType(bytes);
    if (!type || ALLOWED_TYPES.indexOf(type) === -1) {
      return jsonResponse({ error: "Only JPEG, PNG, WebP, GIF or PDF attachments are accepted." }, 400);
    }

    const filename = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 100) || "attachment";
    attachments.push({
      content: base64(bytes),
      filename: filename,
      type: type,
      disposition: "attachment"
    });
  }

  if (!env.CF_ACCOUNT_ID || !env.CF_API_TOKEN || !env.EMAIL_FROM || !env.EMAIL_TO || !env.TURNSTILE_SECRET_KEY) {
    console.error("Enquiry service configuration is incomplete.");
    return jsonResponse({ error: "Enquiry delivery is not configured yet. Please use phone, email or WhatsApp." }, 503);
  }

  const turnstileToken = cleanLine(form.get("cf-turnstile-response"), 2048);
  if (!turnstileToken) {
    return jsonResponse({ error: "Complete the spam check and try again." }, 400);
  }

  try {
    const verificationResponse = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: env.TURNSTILE_SECRET_KEY,
        response: turnstileToken,
        remoteip: request.headers.get("CF-Connecting-IP") || undefined
      })
    });
    const verification = await verificationResponse.json();
    if (!verificationResponse.ok || !verification.success || verification.hostname !== new URL(request.url).hostname) {
      return jsonResponse({ error: "The spam check expired or could not be verified. Please try again." }, 403);
    }
  } catch (error) {
    console.error("Turnstile verification failed.", error instanceof Error ? error.message : "Unknown error");
    return jsonResponse({ error: "We couldn’t verify the spam check. Please try again." }, 502);
  }

  const message = [
    "Website enquiry",
    "",
    "Name: " + name,
    "Phone: " + phone,
    "Email: " + (email || "Not provided"),
    "Enquiry type: " + topic,
    "",
    "Requirement:",
    details,
    "",
    "Attachments: " + (attachments.length ? attachments.map(function (file) { return file.filename; }).join(", ") : "None")
  ].join("\n");

  try {
    const response = await fetch(
      "https://api.cloudflare.com/client/v4/accounts/" + encodeURIComponent(env.CF_ACCOUNT_ID) + "/email/sending/send",
      {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + env.CF_API_TOKEN,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          to: env.EMAIL_TO,
          from: env.EMAIL_FROM,
          subject: "New website enquiry",
          text: message,
          attachments: attachments
        })
      }
    );

    const result = await response.json();
    if (!response.ok || !result.success) {
      console.error("Cloudflare Email Service rejected an enquiry.", response.status);
      return jsonResponse({ error: "We couldn’t send your enquiry. Please use the email or WhatsApp options instead." }, 502);
    }
    return jsonResponse({ ok: true }, 200);
  } catch (error) {
    console.error("Cloudflare Email Service request failed.", error instanceof Error ? error.message : "Unknown error");
    return jsonResponse({ error: "We couldn’t send your enquiry. Please use the email or WhatsApp options instead." }, 502);
  }
}
