
var PHONE="+91 89717 58218", WA="918971758218", ADDRESS="22-194/B, Opp. HP Petrol Bunk, Vaishnavi Towers, Rallaguda Road, Madhura Nagar, Shamshabad, Hyderabad";
var MAP_URL="https://maps.app.goo.gl/3qLajo3wg7afVnNt5";
var EMAIL="powertechelectroservices@gmail.com", GSTIN="36HDDPP4255B1ZM", CATEGORY="Service, Electrical & Electronics Equipments";
var TURNSTILE_SITE_KEY="0x4AAAAAAGhRKY_GFHWiCu4W";
var BR="ABB, Schneider Electric and Siemens";
var P=[
["acb","ACB (Air Circuit Breakers)","Protect main incomers and large distribution boards in low voltage systems, built for high current ratings.",["Main incomer and bus coupler duty","Fixed and draw-out versions","Adjustable electronic protection settings","Available from "+BR]],
["vcb","VCB (Vacuum Circuit Breakers)","Reliable medium voltage switching with long service life and low maintenance.",["Medium voltage panels and substations","Quick, safe fault interruption","Suitable for frequent switching duty","Available from "+BR]],
["mccb-mcb","MCCB and MCB","Moulded case and miniature breakers for feeders, motors, lighting and final circuits.",["Overload and short circuit protection","Wide range of current ratings","Compact sizes for distribution boards","Available from "+BR]],
["contactors-relays","Contactors and relays","Switching and protection devices for motor control and industrial automation.",["Motor starter and control panels","Overload and protection relays","Auxiliary and control relays","Available from "+BR]],
["accessories","Electrical accessories","Auxiliaries and spares that complete your panel and keep it serviceable.",["Coils, auxiliary contacts and terminals","Spares for breakers and starters","Panel accessories and fittings","Tell us the model and we will match it"]],
["other-switchgear","Other switchgear products","Looking for something not listed? We source switchgear through our brand partners.",["Panels and switchboards","Protection and metering devices","Replacement parts for older equipment","Send us your requirement for a quote"]]];
var S=[
["supply","Switchgear supply","Correctly rated breakers and switchgear, delivered with the right documentation.",["Help choosing ratings and models","Genuine products from our brand partners","Quotes for single items or full projects"]],
["installation-testing","Installation and retrofitting","Safe installation and upgrades of panels and breakers, followed by proper testing.",["Panel and breaker installation","Retrofitting existing switchgear to suit requirements","Pre-energisation checks and testing"]],
["commissioning","Testing and commissioning of electrical assets","Bringing new or modified electrical assets into service safely.",["Functional testing of equipment","Protection and settings checks","Handover with documentation"]],
["panel-maintenance","Panel servicing and maintenance","Scheduled upkeep that finds faults before they cause downtime.",["Inspection and cleaning of panels","Tightening, lubrication and testing","Maintenance plans for your plant"]],
["substation","Reorganisation of substations","Layout upgrades and reorganisation of substations for safer, more reliable supply.",["Review of the existing layout","Replacement and re-arrangement of equipment","Planned work to limit shutdowns"]]];
var WORK=[["images/work/WhatsApp Image 2026-11-22 at 11.48.44 PM.jpeg","Ring Main Unit Installation and Inspection","Testing and inspection of an indoor ABB ring main unit panel. The engineer is checking switchgear compartments, indicators and operating controls during maintenance or commissioning."],["images/work/WhatsApp Image 2026-11-22 at 11.48.44 PM (1).jpeg","Undervoltage Trip Unit","Close-up of an ABB undervoltage release/trip unit removed for inspection or replacement. This component supports breaker tripping and operating mechanism protection."],["images/work/WhatsApp Image 2026-11-22 at 11.48.45 PM.jpeg","Switchgear Mechanism Assembly","A disassembled low-voltage switchgear mechanism prepared for servicing. The assembly includes operating parts, springs, linkage and mounting components for repair or reinstallation."],["images/work/WhatsApp Image 2026-11-22 at 11.48.45 PM (1).jpeg","Mechanical Spring Assembly Repair","Close-up of a spring-loaded switchgear assembly fitted with mounting studs and insulation components. The unit was inspected and assembled during maintenance work."],["images/work/vaccum interruptor component.jpeg","Vacuum Interrupter Component","A vacuum interrupter assembly prepared for use in medium-voltage switchgear. The component was handled for replacement or restoration of the breaker system."]];
var SERVICE_CONTENT={
supply:{photo:"images/work/pannel-board-img.webp",paragraphs:[
"<strong>Good switchgear starts with the right selection.</strong> The correct equipment should match your panel, load and the way your site operates.",
"We help you identify suitable breakers, switchgear and accessories from our brand partners, based on the application and specifications you share.",
"From a single replacement to equipment for a larger project, we can help compare options and check key details before you place an order.",
"Get a clear quotation and product documentation, so your team can plan procurement and the next steps with confidence."
]},
"installation-testing":{photo:"images/work/installation & retrofitting.webp",paragraphs:[
"<strong>Installation should fit the way your site works.</strong> Our team supports panel and breaker installation with attention to the equipment, connections and project requirements.",
"For existing systems, retrofitting can help bring selected switchgear up to changing operational needs without treating every upgrade as a complete rebuild.",
"Before energisation, careful checks and testing help identify concerns while there is still time to address them.",
"Clear test records and handover information give your team a useful reference as the equipment moves into service."
]},
commissioning:{photo:"images/work/testing an commissioning.webp",paragraphs:[
"Commissioning is the step between completed electrical work and equipment returning to service. <strong>Every change deserves a careful, planned check.</strong>",
"We carry out functional checks on equipment and review relevant protection settings as part of commissioning new or modified electrical assets.",
"A structured approach helps confirm that the equipment responds as expected and brings attention to settings or operational details that may need follow-up.",
"Clear records and handover notes give your team a practical reference for future operation, maintenance and support."
]},
"panel-maintenance":{photo:"images/work/pannel-servicing and maintennance.webp",paragraphs:[
"Switchgear works hard behind the scenes. <strong>Regular panel servicing helps you understand its condition</strong> before a small concern becomes an unplanned interruption.",
"Our maintenance can include panel inspection and cleaning, checking connections and moving parts, and testing equipment as appropriate to the asset.",
"Routine attention can reveal wear, contamination or other signs that deserve action, giving your team a chance to plan the next step.",
"We can help shape a practical maintenance plan around your equipment and site schedule, with observations that support future upkeep."
]},
substation:{photo:"images/work/reorganisations of substations.webp",paragraphs:[
"Substation changes need to balance equipment layout, safe access and continuity of supply. <strong>A clear plan makes complex work easier to coordinate.</strong>",
"We review the existing arrangement and your project requirements, then support the replacement or rearrangement of equipment to suit the planned outcome.",
"Where work affects operations, sequencing and coordination can help keep shutdowns as limited and predictable as practical.",
"The goal is a considered layout that supports access, serviceability and dependable operation for the equipment your site relies on."
]}
};
var SERVICE_ACTIVITIES={
supply:["Review the application, ratings and panel requirements","Identify suitable switchgear, breakers and accessories","Check compatibility with existing equipment","Prepare quotations and product details","Coordinate supply schedules and documentation"],
"installation-testing":["Review the existing panel and project requirements","Plan the installation or retrofit sequence","Install and secure new switchgear","Reconnect required control and power cables","Perform pre-energisation checks","Record test results and handover details"],
commissioning:["Inspect equipment and connections","Carry out functional and interlock checks","Review relevant protection settings","Complete electrical tests as applicable","Confirm operational readiness before handover","Document results and follow-up recommendations"],
"panel-maintenance":["Inspect panels, breakers and connections","Clean panel interiors and check ventilation","Check operating mechanisms and auxiliaries","Test relevant functions and protection","Document equipment condition and observations","Plan a practical maintenance schedule"],
substation:["Review the existing layout and access requirements","Plan equipment replacement or rearrangement","Coordinate planned shutdowns and work sequencing","Update switchgear, panels or cable arrangements","Verify installation and equipment interfaces","Record changes for future maintenance"]
};
var IND=[["Manufacturing industries","Motor control, distribution panels and maintenance for production lines."],["Power plants","Switchgear supply and servicing for generation and auxiliary systems."],["Commercial buildings","Reliable distribution and protection for offices, malls and campuses."],["Infrastructure projects","Switchgear and commissioning support for large projects."],["Electrical contractors","Genuine breakers and quick supply for your installations."]];
var NAV=[["home","Home"],["products","Products",P],["services","Services",S],["industries","Industries"],["projects","Our work"],["about","About us"],["contact","Contact us"]];
var wa="https://wa.me/"+WA+"?text=";
function waLink(t){return wa+encodeURIComponent("Hello Powertech Electro Services, I would like to enquire about "+t)}
var PHOTOS={
  acb:"images/products_images/acb.webp",
  vcb:"images/products_images/vcb.avif",
  "mccb-mcb":"images/products_images/mccb.webp",
  "contactors-relays":"images/products_images/contactors%20%26%20relays.webp",
  accessories:"images/products_images/other%20switchgear%20products.webp",
  "other-switchgear":"images/products_images/other%20switchgear%20products.webp"
};
var PRODUCT_CONTENT={
acb:{photo:PHOTOS.acb,paragraphs:[
"<strong>Air circuit breakers protect high-current, low-voltage systems.</strong> They are commonly used at main incomers and bus couplers where dependable protection is essential.",
"Fixed and draw-out configurations are available to suit different panel layouts and maintenance preferences.",
"Adjustable electronic protection lets the breaker be selected and set in line with the system design and operating requirements.",
"Share the current rating, panel details and application with our team to help narrow down a suitable ACB and its required accessories."
]},
vcb:{photo:PHOTOS.vcb,paragraphs:[
"<strong>Vacuum circuit breakers are designed for medium-voltage switching.</strong> They are used in panels and substations where controlled operation and dependable interruption matter.",
"The right VCB depends on the system voltage, current, fault level, switching duty and panel arrangement.",
"Our team can help review the application and identify suitable breaker options from our brand partners.",
"Send us the panel details and operating requirements for product guidance, availability and a clear quotation."
]},
"mccb-mcb":{photo:PHOTOS["mccb-mcb"],paragraphs:[
"<strong>MCCBs and MCBs protect feeders and final circuits against electrical faults.</strong> They are used across distribution boards, equipment supplies and a range of site installations.",
"MCBs suit many smaller circuits, while MCCBs offer options for higher current applications and broader adjustment needs.",
"Selecting the correct device means considering load, cable, fault level, trip characteristics and the available panel space.",
"We can help compare ratings and product options so you can specify protection that fits the circuit and installation."
]},
"contactors-relays":{photo:PHOTOS["contactors-relays"],paragraphs:[
"<strong>Contactors and relays support reliable switching and control.</strong> They are widely used in motor starters, control panels and industrial automation.",
"The right combination depends on the load, operating frequency, control voltage and the functions required by the panel.",
"Options include contactors, overload relays, protection relays and auxiliary contacts for control and status signalling.",
"Share the equipment model and control requirements with us, and we can help identify compatible products and accessories."
]},
accessories:{photo:PHOTOS.accessories,paragraphs:[
"<strong>The right accessories help keep a panel complete and serviceable.</strong> Coils, auxiliary contacts, terminals and other components support the equipment around the breaker.",
"Replacement parts should match the make and model of the installed switchgear to ensure the correct fit and function.",
"We can help source common spares, panel accessories and fittings through our product partners.",
"Send the equipment model, part number or a clear photo of the component so we can help check a suitable match."
]},
"other-switchgear":{photo:PHOTOS["other-switchgear"],paragraphs:[
"Need a switchgear item that is not listed? <strong>We can help source a broader range of electrical equipment</strong> through our brand partners.",
"This may include panels and switchboards, protection and metering devices, or replacement parts for existing installations.",
"The best option depends on your application, specifications, site conditions and compatibility with the rest of the system.",
"Tell us what you are looking for and share any available ratings or model details. We will review the requirement and provide a clear next step."
]}
};
var V={};
var wa="https://wa.me/"+WA+"?text=";
function waLink(t){return wa+encodeURIComponent("Hello Powertech Electro Services, I would like to enquire about "+t)}
function esc(value){
  return String(value==null?"":value).replace(/[&<>"']/g,function(ch){
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch];
  });
}
function routePath(key){
  if(key==="home")return "/";
  if(P.some(function(x){return x[0]===key}))return "/products/"+key+"/";
  if(S.some(function(x){return x[0]===key}))return "/services/"+key+"/";
  if(/^project-\d+$/.test(key)){var projectIndex=Number(key.split("-")[1]);return "/projects/"+projectSlug(projectIndex)+"/";}
  return "/"+key+"/";
}
function projectSlug(index){return (WORK[index]&&WORK[index][1]||"project-"+index).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");}
function routeKeyFromLocation(){
  var path=decodeURIComponent(location.pathname||"/").replace(/\/+/g,"/").replace(/\/$/,"");
  if(!path||path==="/") {
    var hash=(location.hash||"").replace(/^#/,"");
    return hash&&V[hash]?hash:"home";
  }
  var parts=path.split("/").filter(Boolean);
  if(parts[0]==="products")return parts[1]&&V[parts[1]]?parts[1]:"products";
  if(parts[0]==="services")return parts[1]&&V[parts[1]]?parts[1]:"services";
  if(parts[0]==="projects"&&parts[1]){var projectIndex=WORK.findIndex(function(x,i){return projectSlug(i)===parts[1]});return projectIndex>=0?"project-"+projectIndex:"__notfound";}
  var key=parts[parts.length-1];
  return V[key]?key:"__notfound";
}
function navigateRoute(key){
  if(!V[key])key="__notfound";
  history.pushState({route:key},"",key==="__notfound"?"/404/":routePath(key));
  closeMenu(false);
  render(key);
}
function routeLink(key,label,cls){
  return '<a href="'+routePath(key)+'"'+(cls?' class="'+cls+'"':'')+'>'+label+'</a>';
}
function pageBanner(title,crumbs,summary){
  return '<section class="page-intro"><div class="wrap"><nav class="breadcrumbs" aria-label="Breadcrumb">'+
    routeLink("home","Home")+'<span aria-hidden="true">/</span><span aria-current="page">'+esc(title)+'</span></nav>'+
    '<span class="eyebrow">Powertech Electro Services</span><h1>'+esc(title)+'</h1>'+
    (summary?'<p>'+esc(summary)+'</p>':'')+'</div></section>';
}
function quoteCta(topic){
  return '<section class="quote-band"><div class="wrap quote-band-inner"><div><span class="eyebrow">Talk to our team</span>'+
    '<h2>Need help with '+esc(topic)+'?</h2><p>Share your requirement and we will help you identify the next step.</p></div>'+
    '<div class="row quote-actions">'+routeLink("contact","Request a quote","btn")+
    '<a class="btn btn-outline-light" href="'+waLink(topic)+'" target="_blank" rel="noopener noreferrer">WhatsApp enquiry</a></div></div></section>';
}
function cardGrid(items,isService){
  return '<div class="card-grid">'+items.map(function(x){
    var img=isService&&SERVICE_CONTENT[x[0]]?SERVICE_CONTENT[x[0]].photo:(PHOTOS[x[0]]||"images/image-placeholder.svg");
    var kind=isService?"Service":"Product";
    return '<a class="catalog-card '+(isService?'service-card':'product-card')+'" href="'+routePath(x[0])+'" data-search="'+esc((x[1]+" "+x[2]).toLowerCase())+'">'+
      '<div class="catalog-image"><img src="'+esc(img)+'" alt="'+esc(x[1])+'" loading="lazy" decoding="async"></div>'+
      '<div class="catalog-content"><span class="card-kicker">'+kind+'</span><h3>'+esc(x[1])+'</h3><p>'+esc(x[2])+'</p>'+
      '<span class="card-link">Explore details <span aria-hidden="true">→</span></span></div></a>';
  }).join("")+'</div>';
}
function listingTools(label,placeholder){
  return '<div class="listing-tools"><label for="catalog-search">'+esc(label)+'</label><input id="catalog-search" type="search" placeholder="'+esc(placeholder)+'" autocomplete="off" aria-controls="catalog-grid"><p id="catalog-count" class="muted" aria-live="polite"></p></div>';
}
function productChecklist(key){
  var items={
    "acb":["Rated current and voltage","Breaking capacity and number of poles","Trip unit and protection settings","Fixed or draw-out arrangement","Manufacturer, series and exact model"],
    "vcb":["Rated voltage and current","Short-circuit breaking rating","Operating mechanism and control voltage","Panel dimensions and interface","Manufacturer, series and exact model"],
    "mccb-mcb":["Rated current and voltage","Number of poles","Breaking capacity","Trip curve or adjustable settings","Mounting type and exact model"],
    "contactors-relays":["Coil/control voltage","Utilization category and load rating","Auxiliary contact requirements","Overload relay pairing","Manufacturer and exact model"],
    "accessories":["Existing breaker or relay make/model","Part number and equipment serial","Coil or auxiliary voltage","Terminal and mounting type","Quantity and application"],
    "other-switchgear":["Equipment category and application","Existing make/model and nameplate details","Electrical ratings and interfaces","Panel dimensions and installation constraints","Quantity and delivery location"]
  };
  return items[key]||items["other-switchgear"];
}
function servicePage(x){
  var content=SERVICE_CONTENT[x[0]], activities=SERVICE_ACTIVITIES[x[0]]||[];
  var activityPhoto=({
    "supply":"images/work/WhatsApp Image 2026-11-22 at 11.48.45 PM (2).jpeg",
    "installation-testing":"images/work/WhatsApp Image 2026-11-22 at 11.48.45 PM.jpeg",
    "commissioning":"images/work/WhatsApp Image 2026-11-22 at 11.48.44 PM.jpeg",
    "panel-maintenance":"images/work/WhatsApp Image 2026-11-22 at 11.48.45 PM (1).jpeg",
    "substation":"images/work/WhatsApp Image 2026-11-22 at 11.48.44 PM (1).jpeg"
  })[x[0]];
  return '<div class="detail-hero"><img class="detail-hero-image" src="'+esc(content.photo)+'" alt="'+esc(x[1])+'" fetchpriority="high"><div class="detail-hero-shade"></div>'+
    '<div class="wrap detail-hero-content"><nav class="breadcrumbs breadcrumbs-light" aria-label="Breadcrumb">'+routeLink("home","Home")+'<span>/</span>'+routeLink("services","Services")+'<span>/</span><span aria-current="page">'+esc(x[1])+'</span></nav>'+
    '<span class="eyebrow eyebrow-light">Electrical services</span><h1>'+esc(x[1])+'</h1><p>Practical support for your electrical equipment, site and operating requirements.</p>'+
    '<div class="row">'+routeLink("contact","Discuss this service","btn")+'<a class="btn btn-outline-light" href="'+waLink(x[1])+'" target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a></div></div></div>'+
    '<section class="content-section"><div class="wrap detail-copy"><div class="section-heading"><span class="eyebrow">Service overview</span><h2>Support shaped around your site</h2></div>'+
    '<div class="prose">'+content.paragraphs.map(function(p){return '<p>'+p+'</p>'}).join("")+'</div></div></section>'+
    '<section class="activities-section" style="--activity-image:url(&quot;'+esc(activityPhoto)+'&quot;)"><div class="wrap activities-layout"><div><span class="eyebrow eyebrow-light">Typical scope</span><h2>Activities undertaken</h2><p>Work is planned around the equipment, site conditions and scope agreed with your team.</p></div>'+
    '<ul class="activity-list">'+activities.map(function(a){return '<li>'+esc(a)+'</li>'}).join("")+'</ul></div></section>'+
    '<section class="process-section"><div class="wrap"><div class="section-heading"><span class="eyebrow">How we work</span><h2>A clear process from enquiry to execution</h2></div><div class="process-grid"><article><b>01</b><h3>Share the requirement</h3><p>Provide equipment details, site context and the work needed.</p></article><article><b>02</b><h3>Review the scope</h3><p>Discuss the application, compatibility, access and practical constraints.</p></article><article><b>03</b><h3>Agree next steps</h3><p>Confirm the scope, quotation, schedule and any required handover information.</p></article></div></div></section>'+
    '<section class="content-section related-section"><div class="wrap"><div class="section-heading"><span class="eyebrow">Keep exploring</span><h2>Related services</h2></div>'+
    cardGrid(S.filter(function(s){return s[0]!==x[0]}).slice(0,3),true)+'</div></section>'+quoteCta(x[1]);
}
function productPage(x){
  var content=PRODUCT_CONTENT[x[0]], checklist=productChecklist(x[0]);
  return '<div class="detail-hero product-detail-hero"><img class="detail-hero-image" src="'+esc(content.photo)+'" alt="'+esc(x[1])+'" fetchpriority="high"><div class="detail-hero-shade"></div>'+
    '<div class="wrap detail-hero-content"><nav class="breadcrumbs breadcrumbs-light" aria-label="Breadcrumb">'+routeLink("home","Home")+'<span>/</span>'+routeLink("products","Products")+'<span>/</span><span aria-current="page">'+esc(x[1])+'</span></nav>'+
    '<span class="eyebrow eyebrow-light">Switchgear and protection</span><h1>'+esc(x[1])+'</h1><p>'+esc(x[2])+'</p><div class="row">'+routeLink("contact","Request product quote","btn")+
    '<a class="btn btn-outline-light" href="'+waLink(x[1])+'" target="_blank" rel="noopener noreferrer">WhatsApp enquiry</a></div></div></div>'+
    '<section class="content-section"><div class="wrap product-detail-grid"><div><span class="eyebrow">Product overview</span><h2>Choose the right equipment for your application</h2>'+
    '<p class="lead-copy">'+esc(x[2])+'</p><ul class="check-list">'+x[3].map(function(v){return '<li>'+esc(v)+'</li>'}).join("")+'</ul></div>'+
    '<aside class="spec-panel"><span class="eyebrow">Before requesting a quote</span><h2>Details to share</h2><p>These details help the team identify a suitable option. Confirm final selection against the manufacturer datasheet and equipment nameplate. Model selection and availability are confirmed against the exact requirement.</p><ul>'+checklist.map(function(v){return '<li>'+esc(v)+'</li>'}).join("")+'</ul>'+
    '<a class="btn" href="'+routePath("contact")+'">Send product requirement</a></aside></div></section>'+
    '<section class="soft-section related-section"><div class="wrap"><div class="section-heading"><span class="eyebrow">Explore our range</span><h2>Related products</h2></div>'+
    cardGrid(P.filter(function(p){return p[0]!==x[0]}).slice(0,3),false)+'</div></section>'+quoteCta(x[1]);
}
S.forEach(function(item){V[item[0]]=function(){return servicePage(item)}});
P.forEach(function(item){V[item[0]]=function(){return productPage(item)}});
function projectCategory(x){
  var title=x[1].toLowerCase();
  if(title.indexOf("installation")!==-1||title.indexOf("inspection")!==-1)return "installation";
  if(title.indexOf("repair")!==-1||title.indexOf("assembly")!==-1)return "maintenance";
  return "components";
}
function projectCard(x,i){
  return '<article class="project-card" data-project-category="'+projectCategory(x)+'" data-project-search="'+esc((x[1]+" "+x[2]).toLowerCase())+'"><button class="project-image-button" type="button" data-gallery-index="'+i+'" aria-label="View larger image: '+esc(x[1])+'"><img src="'+esc(x[0])+'" alt="'+esc(x[1])+'" loading="lazy" decoding="async"><span class="image-expand" aria-hidden="true">View photo ↗</span></button>'+
    '<div class="project-card-body"><span class="card-kicker">Powertech project</span><h3>'+routeLink("project-"+i,esc(x[1]),"project-title-link")+'</h3><p>'+esc(x[2])+'</p></div></article>';
}
function initGallery(){
  var dialog=document.getElementById("gallery-dialog");if(!dialog)return;
  var img=dialog.querySelector("img"),caption=dialog.querySelector(".gallery-caption");
  document.querySelectorAll("[data-gallery-index]").forEach(function(btn){btn.addEventListener("click",function(){
    var item=WORK[Number(btn.getAttribute("data-gallery-index"))];if(!item)return;
    img.src=item[0];img.alt=item[1];caption.textContent=item[1];
    if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","");
  })});
  dialog.querySelector(".gallery-close").addEventListener("click",function(){dialog.close()});
  dialog.addEventListener("click",function(e){if(e.target===dialog)dialog.close()});
}
V.home=function(){
  var featured=WORK.slice(0,3);
  return '<section class="home-hero"><div class="wrap home-hero-grid"><div class="home-hero-copy"><span class="eyebrow">Powertech Electro Services</span>'+
    '<h1>Switchgear expertise. Reliable support for your site.</h1><p>Electrical equipment supply, installation, testing, commissioning and maintenance—coordinated around your operational needs.</p>'+
    '<div class="row">'+routeLink("contact","Request a quote","btn")+'<a class="btn btn-outline" href="'+routePath("services")+'">Explore services</a></div>'+
    '<div class="hero-proof"><span><b>Supply</b> equipment selection</span><span><b>Service</b> on-site support</span><span><b>Support</b> ongoing care</span></div></div>'+
    '<div class="home-hero-media"><img src="images/work/installation &amp; retrofitting.webp" alt="Electrical switchgear installation work" fetchpriority="high"><div class="media-caption"><strong>From selection to service</strong><span>Practical electrical support for your site</span></div></div></div></section>'+
    '<section class="brand-strip" aria-label="Brands supplied and supported"><div class="wrap brand-strip-inner"><span>Brands we supply / work with</span><div class="brand-window"><div class="brand-track"><div class="brand-group">'+
    '<span class="brand-logo brand-abb"><img src="images/work/abb-logo-image.webp" alt="ABB" width="140" height="54"></span>'+
    '<span class="brand-logo brand-schneider"><img src="images/work/schneider-company-logo-image.webp" alt="Schneider Electric" width="150" height="54"></span>'+
    '<span class="brand-logo brand-siemens">SIEMENS</span>'+
    '<span class="brand-logo brand-lt"><img src="images/work/l%20%26%20t%20company%20logo.avif" alt="L&amp;T" width="132" height="48"></span>'+
    '<span class="brand-logo brand-ge"><img src="images/work/ge%20logo.webp" alt="GE" width="54" height="54"></span>'+
    '<span class="brand-logo brand-ge-vernova"><img src="images/WhatsApp%20Image%202026-11-28%20at%2011.07.22%20PM.jpeg" alt="GE Vernova" width="54" height="54"></span>'+
    '</div><div class="brand-group" aria-hidden="true">'+
    '<span class="brand-logo brand-abb"><img src="images/work/abb-logo-image.webp" alt="" width="140" height="54"></span>'+
    '<span class="brand-logo brand-schneider"><img src="images/work/schneider-company-logo-image.webp" alt="" width="150" height="54"></span>'+
    '<span class="brand-logo brand-siemens">SIEMENS</span>'+
    '<span class="brand-logo brand-lt"><img src="images/work/l%20%26%20t%20company%20logo.avif" alt="" width="132" height="48"></span>'+
    '<span class="brand-logo brand-ge"><img src="images/work/ge%20logo.webp" alt="" width="54" height="54"></span>'+
    '<span class="brand-logo brand-ge-vernova"><img src="images/WhatsApp%20Image%202026-11-28%20at%2011.07.22%20PM.jpeg" alt="" width="54" height="54"></span>'+
    '</div></div></div></div></section>'+
    '<section class="content-section"><div class="wrap"><div class="section-heading section-heading-split"><div><span class="eyebrow">Start with what you need</span><h2>How can we support your site?</h2><p>Choose a product category or the service your equipment needs.</p></div><a class="text-link" href="'+routePath("contact")+'">Talk to our team →</a></div>'+
    '<div class="path-cards"><a href="'+routePath("products")+'" class="path-card"><span class="path-number">01</span><div><h3>Find equipment</h3><p>Breakers, switchgear, protection devices and accessories.</p><span>Explore products →</span></div></a>'+
    '<a href="'+routePath("services")+'" class="path-card"><span class="path-number">02</span><div><h3>Arrange a service</h3><p>Installation, retrofitting, testing, commissioning and maintenance.</p><span>Explore services →</span></div></a>'+
    '<a href="'+routePath("contact")+'" class="path-card"><span class="path-number">03</span><div><h3>Request a quotation</h3><p>Share your requirement and the team can help with next steps.</p><span>Send an enquiry →</span></div></a></div></div></section>'+
    '<section class="soft-section content-section"><div class="wrap"><div class="section-heading section-heading-split"><div><span class="eyebrow">Our capabilities</span><h2>Services that support the full equipment lifecycle</h2><p>From sourcing switchgear to supporting installation and ongoing care.</p></div><a class="text-link" href="'+routePath("services")+'">All services →</a></div>'+
    cardGrid(S.slice(0,3),true)+'</div></section>'+
    '<section class="content-section"><div class="wrap"><div class="section-heading section-heading-split"><div><span class="eyebrow">Switchgear and protection</span><h2>Products for electrical systems</h2><p>Share the equipment make, model and ratings to help identify the right option.</p></div><a class="text-link" href="'+routePath("products")+'">All products →</a></div>'+
    cardGrid(P.slice(0,4),false)+'</div></section>'+
    '<section class="portfolio-preview soft-section content-section"><div class="wrap"><div class="section-heading section-heading-split"><div><span class="eyebrow">Selected work</span><h2>Practical work on real equipment</h2><p>A look at installation, inspection and switchgear components handled by the team.</p></div><a class="text-link" href="'+routePath("projects")+'">View all work →</a></div>'+
    '<div class="project-grid">'+featured.map(projectCard).join("")+'</div></div></section>'+
    '<section class="content-section"><div class="wrap why-grid"><div><span class="eyebrow">Why Powertech</span><h2>One point of contact for equipment and on-site support</h2><p class="lead-copy">We help customers coordinate product selection, installation and service with practical technical guidance and clear communication.</p></div>'+
    '<ul class="check-list"><li>Product and application discussions</li><li>Supply coordination and equipment details</li><li>Installation, testing and commissioning support</li><li>Maintenance and technical assistance</li></ul></div></section>'+
    quoteCta("switchgear, electrical equipment or site services")+'<dialog id="gallery-dialog" class="gallery-dialog" aria-label="Project photo viewer"><button class="gallery-close" type="button" aria-label="Close photo viewer">×</button><img src="images/pes-logo-optimized.webp" alt=""><p class="gallery-caption"></p></dialog>';
};
V.products=function(){
  return pageBanner("Products",[],"Explore switchgear, circuit breakers, protection devices and electrical accessories. Share the equipment nameplate or model for a more accurate quotation.")+
    '<section class="content-section"><div class="wrap">'+listingTools("Find a product","Search by product name or equipment type")+
    '<div id="catalog-grid">'+cardGrid(P,false)+'</div><p class="catalog-empty" hidden>No products match that search. Try another term or contact the team.</p></div></section>'+quoteCta("electrical products");
};
V.services=function(){
  return pageBanner("Services",[],"On-site support for electrical assets, from switchgear selection and installation to testing, commissioning and maintenance.")+
    '<section class="content-section"><div class="wrap">'+listingTools("Find a service","Search installation, testing, maintenance…")+
    '<div id="catalog-grid">'+cardGrid(S,true)+'</div><p class="catalog-empty" hidden>No services match that search. Contact the team to discuss your requirement.</p></div></section>'+
    '<section class="process-section"><div class="wrap"><div class="section-heading"><span class="eyebrow">Working together</span><h2>Three clear steps</h2></div><div class="process-grid"><article><b>01</b><h3>Tell us what you need</h3><p>Share equipment details, site conditions and the service required.</p></article><article><b>02</b><h3>Review the requirement</h3><p>Discuss scope, compatibility, access and the practical next steps.</p></article><article><b>03</b><h3>Confirm the plan</h3><p>Agree the quotation, timing and work scope before proceeding.</p></article></div></div></section>'+quoteCta("electrical services");
};
V.industries=function(){
  return pageBanner("Industries we serve",[],"Electrical switchgear and service support for industrial, commercial and infrastructure environments.")+
    '<section class="content-section"><div class="wrap industry-grid">'+IND.map(function(x,i){return '<article class="industry-card"><span class="path-number">'+String(i+1).padStart(2,"0")+'</span><h2>'+esc(x[0])+'</h2><p>'+esc(x[1])+'</p></article>'}).join("")+'</div></section>'+quoteCta("your industry or project");
};
V.about=function(){
  return pageBanner("About Powertech",[],"Electrical switchgear supply and service support for sites that depend on reliable power distribution.")+
    '<section class="content-section"><div class="wrap about-intro"><div><span class="eyebrow">Who we are</span><h2>Practical electrical support, from equipment selection to ongoing care</h2></div><div class="prose"><p>Powertech Electro Services supplies and services switchgear for manufacturers, power plants, commercial buildings, infrastructure projects and electrical contractors.</p><p>The team supports customers with equipment selection, supply coordination, installation, testing, commissioning and maintenance.</p><p>Our aim is to provide a clear point of contact for discussing electrical equipment and site-service requirements.</p></div></div></section>'+
    '<section class="soft-section content-section"><div class="wrap values-grid"><article class="value-card"><span class="eyebrow">Our vision</span><h2>Dependable electrical support</h2><p>To be a trusted provider of electrical solutions, known for safe, timely work and dependable quality.</p></article><article class="value-card"><span class="eyebrow">Our mission</span><h2>Practical solutions for customers</h2><p>To deliver prompt service and reliable equipment so customers can plan and maintain their electrical operations.</p></article></div></section>'+
    '<section class="content-section"><div class="wrap"><div class="section-heading"><span class="eyebrow">What we support</span><h2>Capabilities across the equipment lifecycle</h2></div><div class="capability-grid"><div>Switchgear supply</div><div>Installation and retrofitting</div><div>Testing and commissioning</div><div>Panel maintenance</div><div>Substation reorganisation</div></div></div></section>'+quoteCta("electrical equipment or service");
};
V.projects=function(){
  return pageBanner("Our work",[],"A selection of installation, inspection, maintenance and switchgear component photographs. Project details are limited to information available for each image.")+
    '<section class="content-section"><div class="wrap"><div class="project-filter-bar"><label>Filter projects<select id="project-filter"><option value="all">All work</option><option value="installation">Installation &amp; inspection</option><option value="maintenance">Maintenance &amp; repair</option><option value="components">Components</option></select></label><label>Search projects<input id="project-search" type="search" placeholder="Search project titles or details"></label><p id="project-count" class="muted" aria-live="polite"></p></div><div class="project-grid project-grid-all">'+WORK.map(projectCard).join("")+'</div><p class="project-empty" hidden>No projects match these filters.</p>'+
    '<p class="gallery-note">Project locations, dates and customer names are not displayed unless confirmed and approved for publication. Before-and-after comparisons are not shown because the supplied gallery does not contain verified matched photo pairs.</p></div></section>'+quoteCta("a project similar to this work")+
    '<dialog id="gallery-dialog" class="gallery-dialog" aria-label="Project photo viewer"><button class="gallery-close" type="button" aria-label="Close photo viewer">×</button><img src="images/pes-logo-optimized.webp" alt=""><p class="gallery-caption"></p></dialog>';
};
WORK.forEach(function(item,index){
  V["project-"+index]=function(){
    return '<div class="detail-hero project-detail-hero"><img class="detail-hero-image" src="'+esc(item[0])+'" alt="'+esc(item[1])+'" fetchpriority="high"><div class="detail-hero-shade"></div><div class="wrap detail-hero-content"><nav class="breadcrumbs breadcrumbs-light" aria-label="Breadcrumb">'+routeLink("home","Home")+'<span>/</span>'+routeLink("projects","Our work")+'<span>/</span><span aria-current="page">'+esc(item[1])+'</span></nav><span class="eyebrow eyebrow-light">Project gallery</span><h1>'+esc(item[1])+'</h1><p>'+esc(item[2])+'</p><div class="row">'+routeLink("contact","Discuss a similar requirement","btn")+routeLink("projects","Back to all work","btn btn-outline-light")+'</div></div></div><section class="content-section"><div class="wrap project-detail-content"><img src="'+esc(item[0])+'" alt="'+esc(item[1])+'" loading="lazy"><div><span class="eyebrow">Project information</span><h2>Work overview</h2><p>'+esc(item[2])+'</p><p class="gallery-note">The source project information does not include a verified project date, customer name or location, so these details are not displayed.</p></div></div></section>'+quoteCta("a similar installation or service");
  };
});
function contactIcon(kind){
  var paths={
    phone:'<path d="M6 3h3l2 5-2 2a13 13 0 0 0 5 5l2-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/>',
    email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    whatsapp:'<path d="M20 11.5a8.5 8.5 0 0 1-12.5 7.4L4 20l1.2-3.4A8.5 8.5 0 1 1 20 11.5z"/><path d="M9 8.5c.4 2.1 2.4 4.1 4.5 4.5l1-1 2 1c-.2 1.4-1.2 2-2.4 1.8-3.2-.6-6.3-3.7-6.9-6.9C7 6.7 7.6 5.7 9 5.5l1 2z"/>',
    location:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0z"/><circle cx="12" cy="10" r="2.3"/>'
  };
  return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+paths[kind]+'</svg>';
}
V.contact=function(){
  return pageBanner("Contact us",[],"Tell us about your equipment, project or service requirement. Choose the contact method that works best for you.")+
    '<section class="content-section"><div class="wrap contact-layout"><div class="contact-details"><span class="eyebrow">Get in touch</span><h2>Talk to the Powertech team</h2><p class="lead-copy">For product selection, quotations or site-service enquiries, share a few details and the team can follow up.</p>'+
    '<a class="contact-method" href="tel:'+PHONE.replace(/[^+\d]/g,"")+'"><span class="contact-icon">'+contactIcon("phone")+'</span><span><small>Phone</small><strong>'+esc(PHONE)+'</strong><em>Call to discuss your requirement</em></span></a>'+
    '<a class="contact-method" href="mailto:'+EMAIL+'"><span class="contact-icon">'+contactIcon("email")+'</span><span><small>Email</small><strong>'+esc(EMAIL)+'</strong><em>Send documents or detailed requirements</em></span></a>'+
    '<a class="contact-method" href="'+waLink("your products and services")+'" target="_blank" rel="noopener noreferrer"><span class="contact-icon">'+contactIcon("whatsapp")+'</span><span><small>WhatsApp</small><strong>Message our team</strong><em>Share details and photos directly in WhatsApp</em></span></a>'+
    '<a class="contact-method" href="'+MAP_URL+'" target="_blank" rel="noopener noreferrer"><span class="contact-icon">'+contactIcon("location")+'</span><span><small>Office and shop</small><strong>'+esc(ADDRESS)+'</strong><em>Get directions in Google Maps</em></span></a>'+
    '<div class="business-facts"><span><small>GSTIN</small><strong>'+esc(GSTIN)+'</strong></span><span><small>Business category</small><strong>'+esc(CATEGORY)+'</strong></span></div>'+
    '<div class="map-preview"><a href="'+MAP_URL+'" target="_blank" rel="noopener noreferrer"><strong>Open the verified Google Maps location ↗</strong><span>View the exact Powertech location shared by the business.</span></a></div></div>'+
    '<form id="f" class="enquiry-form" name="pes-enquiry" method="POST" enctype="multipart/form-data" novalidate>'+
    '<label class="honeypot" aria-hidden="true">Leave this field empty<input type="text" name="company_website" tabindex="-1" autocomplete="off"></label>'+
    '<div class="form-heading"><span class="eyebrow">Send an enquiry</span><h2>What do you need help with?</h2><p>Fields marked * are required. We will use these details to respond to your enquiry.</p></div>'+
    '<div class="form-row"><label>Full name *<input name="name" autocomplete="name" minlength="2" maxlength="100" required placeholder="Your name"></label>'+
    '<label>Phone number *<input name="phone" type="tel" autocomplete="tel" inputmode="tel" minlength="10" maxlength="20" required placeholder="+91 98765 43210"></label></div>'+
    '<div class="form-row"><label>Business email<input name="email" type="email" autocomplete="email" maxlength="150" placeholder="name@company.com"></label>'+
    '<label>Enquiry type<select name="topic" required>'+P.concat(S).map(function(x){return '<option value="'+esc(x[1])+'">'+esc(x[1])+'</option>'}).join("")+'</select></label></div>'+
    '<label>Requirement details *<textarea name="details" minlength="10" maxlength="3000" required placeholder="Equipment make/model, ratings, quantity, site location or service requirement"></textarea></label>'+
    '<fieldset class="file-fieldset"><legend>Attach photos or documents (optional)</legend><label class="file-field">File 1<input type="file" name="attachment-1" accept="image/jpeg,image/png,image/webp,image/gif,.pdf"><small>JPEG, PNG, WebP, GIF or PDF</small></label><label class="file-field">File 2<input type="file" name="attachment-2" accept="image/jpeg,image/png,image/webp,image/gif,.pdf"></label><label class="file-field">File 3<input type="file" name="attachment-3" accept="image/jpeg,image/png,image/webp,image/gif,.pdf"></label><small>Up to 3 files; keep the combined request below 7.5 MB.</small></fieldset>'+
    '<p class="privacy-note">Your details and attachments are used to respond to this enquiry. Please do not include passwords, payment-card details or other sensitive personal information. Contact the business if you need details about record retention.</p>'+
    '<div id="turnstile-widget"></div>'+
    '<div class="form-actions"><button class="btn" type="submit" id="submit-enquiry">Submit enquiry</button><button class="btn btn-outline" type="button" id="gmailB">Prepare in Gmail</button><button class="btn btn-whatsapp" type="button" id="waB">Continue in WhatsApp</button></div>'+
    '<p id="msg" class="form-message" role="status" aria-live="polite"></p></form></div></section>';
};
V.__notfound=function(){
  return '<section class="not-found"><div class="wrap"><span class="eyebrow">Page not found</span><h1>We couldn’t find that page.</h1><p>The link may have changed or the page may no longer be available.</p><div class="row">'+routeLink("home","Go to homepage","btn")+routeLink("contact","Contact us","btn btn-outline")+'</div></div></section>';
};
function buildDesktopNav(){
  var links=[["home","Home"],["products","Products"],["services","Services"],["projects","Our work"],["about","About us"],["contact","Contact"]];
  document.getElementById("topnav").innerHTML=links.map(function(n){return routeLink(n[0],n[1],"top-link")}).join("");
}
function buildMobileNav(){
  var side=document.getElementById("side");
  side.innerHTML='<div class="mobile-menu-head"><span>Explore Powertech</span><button type="button" class="menu-close" aria-label="Close menu">×</button></div>'+
    routeLink("home","Home","mobile-nav-link")+
    '<details class="mobile-nav-group"><summary>Products</summary>'+P.map(function(x){return routeLink(x[0],esc(x[1]),"mobile-sub-link")}).join("")+routeLink("products","View all products","mobile-sub-link mobile-all")+'</details>'+
    '<details class="mobile-nav-group"><summary>Services</summary>'+S.map(function(x){return routeLink(x[0],esc(x[1]),"mobile-sub-link")}).join("")+routeLink("services","View all services","mobile-sub-link mobile-all")+'</details>'+
    routeLink("industries","Industries","mobile-nav-link")+routeLink("projects","Our work","mobile-nav-link")+routeLink("about","About us","mobile-nav-link")+routeLink("contact","Contact us","mobile-nav-link mobile-contact")+
    '<a class="mobile-whatsapp" href="'+waLink("your products and services")+'" target="_blank" rel="noopener noreferrer">WhatsApp the team</a>';
}
function closeMenu(returnFocus){
  var side=document.getElementById("side"),button=document.getElementById("mb");
  document.body.classList.remove("open");button.setAttribute("aria-expanded","false");button.setAttribute("aria-label","Open menu");
  side.setAttribute("aria-hidden","true");side.setAttribute("inert","");
  if(returnFocus)button.focus();
}
function initListingFilter(){
  var input=document.getElementById("catalog-search");if(!input)return;
  var cards=Array.from(document.querySelectorAll("#catalog-grid [data-search]")),empty=document.querySelector(".catalog-empty"),count=document.getElementById("catalog-count");
  function apply(){
    var q=input.value.trim().toLowerCase(),visible=0;
    cards.forEach(function(card){var show=!q||card.getAttribute("data-search").indexOf(q)!==-1;card.hidden=!show;if(show)visible++});
    if(empty)empty.hidden=visible!==0;
    if(count)count.textContent=visible+" "+(visible===1?"result":"results");
  }
  input.addEventListener("input",apply);apply();
}
function initProjectFilter(){
  var select=document.getElementById("project-filter"),search=document.getElementById("project-search");
  if(!select||!search)return;
  var cards=Array.from(document.querySelectorAll(".project-grid-all .project-card")),empty=document.querySelector(".project-empty"),count=document.getElementById("project-count");
  function apply(){
    var category=select.value,q=search.value.trim().toLowerCase(),visible=0;
    cards.forEach(function(card){
      var categoryMatch=category==="all"||card.getAttribute("data-project-category")===category;
      var searchMatch=!q||card.getAttribute("data-project-search").indexOf(q)!==-1;
      card.hidden=!(categoryMatch&&searchMatch);if(!card.hidden)visible++;
    });
    if(empty)empty.hidden=visible!==0;if(count)count.textContent=visible+" "+(visible===1?"project":"projects");
  }
  select.addEventListener("change",apply);search.addEventListener("input",apply);apply();
}
function setMessage(message,type){
  var msg=document.getElementById("msg");if(!msg)return;
  msg.className="form-message "+(type||"");msg.textContent=message;
}
function formContent(form){
  var d=new FormData(form);
  var attachments=["attachment-1","attachment-2","attachment-3"].map(function(name){var field=form.elements[name];return field&&field.files&&field.files[0]?field.files[0].name:null}).filter(Boolean);
  return "Name: "+d.get("name")+"\nPhone: "+d.get("phone")+"\nEmail: "+(d.get("email")||"Not provided")+"\nNeed: "+d.get("topic")+"\nRequirement: "+d.get("details")+"\nAttachments: "+(attachments.length?attachments.join(", ")+" (please attach manually)":"None");
}
function initContactForm(){
  var form=document.getElementById("f");if(!form)return;
  var submit=form.querySelector("#submit-enquiry"),submitting=false;
  var turnstileWidget=null;
  if(TURNSTILE_SITE_KEY&&window.turnstile){
    turnstileWidget=window.turnstile.render("#turnstile-widget",{sitekey:TURNSTILE_SITE_KEY});
  }
  function validate(requireVerification){
    var name=form.elements.name.value.trim(),phone=form.elements.phone.value.trim(),digits=phone.replace(/\D/g,""),email=form.elements.email.value.trim(),details=form.elements.details.value.trim();
    if(name.length<2){setMessage("Please enter your full name (at least 2 characters).","error");form.elements.name.focus();return false}
    if(digits.length<10||digits.length>15||!/^[+0-9()\s.-]+$/.test(phone)){setMessage("Enter a valid phone number containing 10–15 digits.","error");form.elements.phone.focus();return false}
    if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setMessage("Enter a valid email address or leave it blank.","error");form.elements.email.focus();return false}
    if(details.length<10){setMessage("Please describe your requirement in at least 10 characters.","error");form.elements.details.focus();return false}
    var files=[form.elements["attachment-1"].files[0],form.elements["attachment-2"].files[0],form.elements["attachment-3"].files[0]].filter(Boolean),total=0;for(var i=0;i<files.length;i++){total+=files[i].size;if(["image/jpeg","image/png","image/webp","image/gif","application/pdf"].indexOf(files[i].type)===-1){setMessage("Please attach JPEG, PNG, WebP, GIF or PDF files only.","error");return false}}
    if(total>7.5*1024*1024){setMessage("Please keep all attachments together below 7.5 MB.","error");return false}
    if(requireVerification&&(!window.turnstile||!TURNSTILE_SITE_KEY||!form.querySelector('[name="cf-turnstile-response"]')||!form.querySelector('[name="cf-turnstile-response"]').value)){setMessage("Complete the spam check before submitting the enquiry.","error");return false}
    return true;
  }
  form.addEventListener("submit",async function(e){
    e.preventDefault();
    var localPreview=location.protocol==="file:"||location.hostname==="localhost"||location.hostname==="127.0.0.1";
    if(submitting||!validate(!localPreview))return;
    if(localPreview){
      setMessage("Local preview only: online form delivery works after the Cloudflare Pages project is deployed and configured. Use Gmail or WhatsApp below for a live enquiry.","info");return;
    }
    submitting=true;submit.disabled=true;submit.textContent="Submitting…";setMessage("Sending your enquiry securely…","info");
    try{
      var data=new FormData(form);
      var response=await fetch("/api/enquiry",{method:"POST",body:data,headers:{"Accept":"application/json"}});
      var result;
      try{result=await response.json()}catch(err){throw new Error("The server response could not be read. Please use the email or WhatsApp options instead.")}
      if(!response.ok||!result.ok)throw new Error(result.error||"We couldn’t submit your enquiry. Please try again.");
      form.reset();setMessage("Thank you. Your enquiry has been submitted. The team can now follow up using the details provided.","success");
    }catch(err){
      setMessage(err instanceof Error?err.message:"We couldn’t submit the form. Please use Prepare in Gmail or Continue in WhatsApp instead.","error");
    }finally{
      submitting=false;submit.disabled=false;submit.textContent="Submit enquiry";
      if(turnstileWidget!==null&&window.turnstile)window.turnstile.reset(turnstileWidget);
    }
  });
  var gmail=document.getElementById("gmailB");
  gmail.addEventListener("click",function(){
    if(!validate())return;
    var subject="Website enquiry: "+form.elements.topic.value,body=formContent(form);
    var isMobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
    var url=isMobile
      ?"mailto:"+EMAIL+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body)
      :"https://mail.google.com/mail/?view=cm&fs=1&to="+encodeURIComponent(EMAIL)+"&su="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
    var link=document.createElement("a");
    link.href=url;
    if(!isMobile){link.target="_blank";link.rel="noopener noreferrer"}
    document.body.appendChild(link);
    link.click();
    link.remove();
    setMessage(isMobile
      ?"Your email app should open with the enquiry prepared. If prompted, choose Gmail. Review it and press Send; your enquiry is not sent until then."
      :"Gmail compose opened. Review the details and press Send. Your enquiry is not sent until you send that email.","info");
  });
  document.getElementById("waB").addEventListener("click",function(){
    if(!validate())return;
    var link=document.createElement("a");
    link.href=wa+encodeURIComponent("Hello Powertech Electro Services\\n"+formContent(form)+"\\n\\nI will attach any relevant photos separately.");
    link.target="_blank";
    link.rel="noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setMessage("WhatsApp opened. Review the message, press Send, and attach any photos separately.","info");
  });
}
function render(key){
  key=V[key]?key:"__notfound";
  var projectMatch=/^project-(\d+)$/.exec(key),projectItem=projectMatch?WORK[Number(projectMatch[1])]:null;
  var routeItem=P.concat(S).find(function(x){return x[0]===key});
  var pageName=key==="__notfound"?"Page not found":key==="home"?"Powertech Electro Services":projectItem?projectItem[1]:routeItem?routeItem[1]:key.charAt(0).toUpperCase()+key.slice(1);
  document.title=pageName+" | Powertech Electro Services";
  var descriptions={
    home:"Powertech Electro Services supports switchgear supply, installation, testing, commissioning and maintenance for electrical systems.",
    products:"Explore ACB, VCB, MCCB, MCB, contactors, relays and electrical switchgear products from Powertech Electro Services.",
    services:"Switchgear supply, installation, retrofitting, testing, commissioning, panel maintenance and substation support.",
    industries:"Electrical switchgear and service support for manufacturing, power plants, commercial buildings and infrastructure.",
    about:"Learn about Powertech Electro Services and its switchgear supply, installation, testing and maintenance capabilities.",
    contact:"Contact Powertech Electro Services by phone, email, WhatsApp or online enquiry.",
    projects:"View selected installation, inspection and switchgear maintenance work from Powertech Electro Services."
  };
  var entry=P.concat(S).find(function(x){return x[0]===key});
  var description=projectItem?projectItem[2]:entry?entry[2]:(descriptions[key]||"Powertech Electro Services – electrical switchgear supply and service support.");
  var meta=document.querySelector('meta[name="description"]');if(meta)meta.setAttribute("content",description);
  var ogTitle=document.querySelector('meta[property="og:title"]');if(ogTitle)ogTitle.setAttribute("content",document.title);
  var ogDescription=document.querySelector('meta[property="og:description"]');if(ogDescription)ogDescription.setAttribute("content",description);
  var twitterTitle=document.querySelector('meta[name="twitter:title"]');if(twitterTitle)twitterTitle.setAttribute("content",document.title);
  var twitterDescription=document.querySelector('meta[name="twitter:description"]');if(twitterDescription)twitterDescription.setAttribute("content",description);
  var canonical=document.querySelector('link[rel="canonical"]');if(canonical)canonical.href=location.origin+routePath(key);
  var ogUrl=document.querySelector('meta[property="og:url"]');if(ogUrl)ogUrl.setAttribute("content",location.origin+routePath(key));
  document.getElementById("main").innerHTML=V[key]();
  document.querySelectorAll("#topnav a,#side a").forEach(function(link){
    var href=link.getAttribute("href"),active=href===routePath(key);
    link.classList.toggle("on",active);if(active)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current");
  });
  document.querySelectorAll("#side .mobile-nav-group").forEach(function(group){
    if(group.querySelector('a[href="'+routePath(key)+'"]'))group.open=true;
  });
  if(key==="projects"||key==="home")initGallery();
  initListingFilter();initProjectFilter();initContactForm();
  window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
}
buildDesktopNav();buildMobileNav();
document.getElementById("side").setAttribute("aria-hidden","true");document.getElementById("side").setAttribute("inert","");
document.getElementById("yr").textContent=new Date().getFullYear();
document.getElementById("mb").addEventListener("click",function(){
  var open=!document.body.classList.contains("open"),side=document.getElementById("side"),button=document.getElementById("mb");
  document.body.classList.toggle("open",open);button.setAttribute("aria-expanded",String(open));button.setAttribute("aria-label",open?"Close menu":"Open menu");
  if(open){side.removeAttribute("aria-hidden");side.removeAttribute("inert");var first=side.querySelector(".menu-close");if(first)first.focus();}
  else closeMenu(true);
});
document.querySelector("#side .menu-close").addEventListener("click",function(){closeMenu(true)});
document.getElementById("side").addEventListener("click",function(e){
  var link=e.target.closest("a");if(link){closeMenu(false);document.getElementById("main").focus();}
});
document.addEventListener("click",function(e){
  var side=document.getElementById("side"),button=document.getElementById("mb");
  if(document.body.classList.contains("open")&&!side.contains(e.target)&&!button.contains(e.target))closeMenu(false);
});
document.addEventListener("keydown",function(e){
  if(!document.body.classList.contains("open"))return;
  if(e.key==="Escape"){e.preventDefault();closeMenu(true);return}
  if(e.key==="Tab"){
    var focusables=Array.from(document.querySelectorAll("#side a[href],#side button:not([disabled]),#side summary")).filter(function(el){return el.offsetParent!==null});
    if(!focusables.length)return;
    var first=focusables[0],last=focusables[focusables.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
});
document.addEventListener("error",function(e){
  var target=e.target;
  if(target&&target.tagName==="IMG"&&!target.dataset.fallback){
    target.dataset.fallback="1";target.src="/images/image-placeholder.svg";
    if(!target.alt)target.alt="Image unavailable";
  }
},true);
document.addEventListener("click",function(e){
  var link=e.target.closest("a[href]");
  if(!link||e.defaultPrevented||link.target==="_blank"||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var href=link.getAttribute("href");
  if(href&&href.charAt(0)==="#"&&href.length>1){
    var key=href.slice(1);if(V[key]){e.preventDefault();navigateRoute(key);return}
  }
  if(href&&href.charAt(0)==="/"&&!href.startsWith("//")){
    var path=href.replace(/\/+$/,"").split("/").filter(Boolean),key=path.length?(path[0]==="products"||path[0]==="services"?path[1]||path[0]:path[0]==="projects"&&path[1]?"project-"+WORK.findIndex(function(x,i){return projectSlug(i)===path[1]}):path[0]):"home";
    if(V[key]){e.preventDefault();navigateRoute(key)}
  }
});
window.addEventListener("popstate",function(){render(routeKeyFromLocation())});
window.addEventListener("load",function(){document.body.classList.add("loaded")});
var initial=routeKeyFromLocation();
if(location.pathname==="/"&&location.hash&&V[location.hash.replace(/^#/,"")])history.replaceState({route:initial},"",routePath(initial));
render(initial);
