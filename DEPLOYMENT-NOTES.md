# Powertech Electro Services — production handoff

## Hosting
Deploy the static site to Cloudflare Pages. The project does not need a database or build command. Pages serves the static files; a Pages Function at `/api/enquiry` forwards form submissions to the company inbox through the Cloudflare Email Sending API.

Cloudflare Pages Free currently allows up to 500 builds per month, 20,000 files per site and 25 MiB per file. Static asset requests are free and unlimited; Functions use the Workers Free quota (currently 100,000 requests per day). A custom domain registration is a separate yearly cost. Check Cloudflare's [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) and [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/) before launch in case plan terms change.

Cloudflare Email Service is currently in Beta. On the Free plan it can send only to verified destination addresses. This project sends to the configured business inbox, not to an address supplied by the visitor. No separate database is used; enquiries are delivered by email and are not retained by this site if delivery fails.

## GitHub and Pages deployment
1. Push the site files to GitHub. Include `index.html`, `script.js`, `styles.css`, `404.html`, `_redirects`, `robots.txt`, `sitemap.xml`, `images/`, and `functions/`. Do not commit credentials, private customer data or internal QA artifacts.
2. In Cloudflare, choose **Workers & Pages → Create application → Pages → Connect to Git**. Select the repository and production branch.
3. Use `powertechelectroservices` as the Pages project name to match the temporary `https://powertechelectroservices.pages.dev` SEO URLs currently in the source. If that name is unavailable, update `index.html`, `robots.txt` and `sitemap.xml` to match the actual project URL before deployment.
4. Choose no framework, leave the build command empty, and set the build output directory to `.`. The `functions/` directory must remain at the repository root so Pages detects the enquiry Function.
5. Deploy. Test `/`, `/contact/`, `/products/acb/`, `/api/enquiry` (GET should not send email), and an unknown route.

## Email Sending setup
1. Add the company's domain to the Cloudflare account and finish its DNS setup. Before changing DNS, review existing MX, SPF and DMARC records so any existing email service keeps working.
2. In **Compute → Email Service → Email Sending**, onboard the chosen domain. Use a sender such as `website@yourdomain.in`. Review all DNS records Cloudflare proposes before confirming.
3. Add `powertechelectroservices@gmail.com` under **Email Service → Email Routing → Destination Addresses** and complete the verification email. Free-plan sends work only to verified destination addresses.
4. Create a Turnstile widget for the Pages hostname and the eventual custom domain. Put its public site key in `TURNSTILE_SITE_KEY` near the top of `script.js`. Add the secret key as `TURNSTILE_SECRET_KEY` in Cloudflare.
5. Create an API token restricted to the same account with the Email Sending permission needed to send messages. Never put this token in source files or GitHub.
6. In **Workers & Pages → your Pages project → Settings → Variables and Secrets**, add these for the **Production** environment:
   - `CF_ACCOUNT_ID`: your Cloudflare account ID.
   - `EMAIL_FROM`: the verified sender address, for example `website@yourdomain.in`.
   - `EMAIL_TO`: `powertechelectroservices@gmail.com`.
   - `CF_API_TOKEN`: the API token, stored as an encrypted secret.
   - `TURNSTILE_SECRET_KEY`: the Turnstile secret key, stored as an encrypted secret.
7. Redeploy after saving the variables. Submit a test enquiry with and without attachments. Verify delivery to the inbox and confirm the email attachments open.
8. Test a deliberate email-delivery failure before launch. The form must show an error and offer the phone/email/WhatsApp alternatives; it must not claim that a failed message was sent.

## Custom domain and search
Add the purchased domain under **Workers & Pages → your Pages project → Custom domains** and follow the DNS instructions shown in Cloudflare. Wait for DNS validation and the SSL certificate. Then replace `powertechelectroservices.pages.dev` with the final HTTPS domain in `index.html`, `robots.txt` and `sitemap.xml`, push and redeploy. Verify canonical and social URLs, routes, HTTPS and the sitemap on the final domain.

After launch, verify the domain in [Google Search Console](https://search.google.com/search-console/about) and submit `/sitemap.xml`. Claim and complete the company's [Google Business Profile](https://business.google.com/in/business-profile/) for local Search and Maps visibility.

## Business-owner verification before launch
- Confirm the business address, phone, email, GSTIN and category.
- Confirm authorization for brand names/logos and accuracy of brand claims.
- Confirm ownership/permission for every project photo and caption.
- Review customer-data handling, inbox access and attachment retention. Do not collect sensitive information in attachments.
- Confirm the map pin and custom domain.
- Add certifications, testimonials, project outcomes or specifications only when verified and approved.

## Validation notes
Run the project's pre-production checklist and test the deployed site on real devices. A local syntax check cannot confirm Cloudflare Email Service availability, DNS, email delivery, domain verification or Google indexing.
