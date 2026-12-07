/* SALES-DEMO helper for a Matt's Auto Detail SWFL (Naples, FL) prospect demo, built by PerformCore.
   Rule-based retrieval over a small knowledge base. Every fact below comes from the public site
   https://www.mattsautodetailswfl.com (home, ceramic coating, PPF, window tint, detailing, maintenance, vehicle pages; read 2026-12-06).
   Anything the site does not say (wrap prices, paint correction price, tint package price, payment, financing, license,
   live availability, ceramic/PPF brands...) is NOT answered: the bot says it doesn't have it and offers a callback.
   No LLM, no network calls, nothing is sent anywhere. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.PCBot = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var PHONE = "(239) 241-7055";
  var SITE = "mattsautodetailswfl.com";

  var KB = {
    greet: "Hi! I'm a demo of a quick-answer helper for **Matt's Auto Detail SWFL** in Naples. Ask me about ceramic coating, paint protection film (PPF), window tint, detailing, wraps, prices or hours. Tap a question below or type your own.",
    price: "Here are the **starting prices** published on their site:\n• Window tint: from **$225**\n• Auto detailing: from **$300**\n• Ceramic coating: from **$1,100** (3-year, coupe/sedan); 5-year starts at **$1,500**\n• Paint protection film (PPF): full front **$3,000**, full vehicle from **$6,000**\nFinal price depends on vehicle size and condition, the film or coating, and how much coverage you want, so the shop gives you an exact quote. Vinyl wraps and paint correction aren't priced on their site.",
    ceramic: "**Ceramic coating** is priced by vehicle size:\n• 5-year: Coupe/Sedan **$1,500**, Midsize SUV **$1,600**, Truck/Large SUV **$1,700**\n• 3-year: Coupe/Sedan **$1,100**, Midsize SUV **$1,200**, Truck/Large SUV **$1,300**\nThose are general prices and the site says to contact them for a more accurate quote. Before any coating they wash, clay and polish the paint, and they don't apply coatings without proper prep and correction. Expect about a day if your paint is in great shape, 2-3 days if it's heavily swirled (the site says 1 to 5 days depending on the work). A coating adds gloss and makes washing easier, but their site is upfront that it won't stop rock chips; that's what PPF is for.",
    ppf: "**Paint protection film (PPF)** pricing on their site:\n• **Full front coverage: $3,000** (light polish, full hood, front bumper, both front fenders, side mirrors, 3-year ceramic coating)\n• **Full vehicle: starting at $6,000**, varies by customer (light polish, all doors and fenders, front and rear bumpers, hood and roof, side mirrors, 3-year ceramic coating)\nThey say PPF overall can range from **$500 to $8,000+** depending on vehicle condition, film type and coverage. A hood alone takes a few hours; a full vehicle can take a week. It's an 8 mil, self-healing film that protects against rock chips, bird etching and minor scratches, and they cut each kit on a plotter.",
    ppfRemoval: "If you already have PPF, they can remove it. Removal is a separate fee, about **$500 to $3,500** depending on the work involved (they've spent up to 16 hours on very old film). Old, brittle film or existing rock chips raise the chance paint comes off with it, so they inspect the car first and give you an honest assessment.",
    vs: "Per their site: **ceramic coating** adds gloss and repels water and road grime, but it **won't stop rock chips or scratches**. **PPF** is the only option they say protects against rock chips and impacts, and light swirls in the film heal with heat. For the best of both they install PPF and put a ceramic coating on top. Ceramic coating starts at **$1,100**; PPF full front is **$3,000** (and includes a 3-year ceramic coating).",
    tint: "**Window tint** starts at **$225** per their site (the exact price depends on your vehicle and windows). Their most popular option is the **Heat Protection Package**: all windows including the windshield in ceramic film (price not published). They use **LLumar** film, which they say has a **lifetime warranty** against purpling, bubbling, peeling, cracking and delaminating. A full vehicle usually takes a full day; just the front two windows takes a few hours. Existing tint has to be removed first, which adds time.",
    tintWarranty: "Yes, on tint. Their site says the **LLumar** film they use has a **lifetime warranty**: it won't delaminate, crack, peel, bubble or change color (their words: it won't purple or bubble up). They also describe a 3-step install (prep the glass, cut/shrink/install, then inspect edges and post-heat the film).",
    guarantee: "What their site actually promises: window tint uses **LLumar** film with a **lifetime warranty** against bubbling, peeling, cracking, delaminating and color change. They also say every vehicle gets proper prep and decontamination, with no rushed jobs or shortcuts. I don't see a published warranty or 'redo it free' guarantee for ceramic coating, PPF or detailing, so the team can tell you exactly what's covered there. (They say a coating lasts 3 to 5 years with proper maintenance.)",
    detail: "**Auto detailing starts at $300.** Two packages are described:\n• **Interior & Exterior Detail**: foam pre-soak and hand wash, wheels/tires/fender cleaning, bug removal, hand dry, tire shine, door jambs, full interior vacuum, wipe-down and light stain spot treatment\n• **Protection Detail Package**: all of that plus a light clay bar and a high-quality wax (about 6-8 months)\nDetails take about 1 to 6 hours depending on the service, and they also mention smoke odor removal. Price depends on vehicle size and condition, so they quote it. Detailing won't remove scratches; that takes paint correction.",
    correction: "Detailing cleans the car; **paint correction** restores the paint. If you have swirl marks, light scratches, holograms or oxidation, that's paint correction, and they say they specialize in it. I don't see a paint-correction price on their site (it depends on the condition of your paint), so the team quotes it. It's also the prep step before ceramic coating and PPF. If your clear coat is failing (chipping or fading), they say the only fix is a repaint.",
    wrap: "**Vinyl / color-change wraps** are listed as a service on their site (\"you can pick almost any color\"). I don't see wrap prices, film brands or turnaround there, so the team would quote it. They also say a ceramic coating can be applied over a vinyl wrap.",
    maintenance: "They offer a **maintenance package** to keep a vehicle consistently clean without starting over, and their detailing page says it's the **one service they do mobile**. They recommend a maintenance detail every 2-4 weeks and a full detail every 3-6 months. I don't see a price for the maintenance package, so the team would quote it.",
    hours: "Hours on their site: **Mon-Fri 8am-6pm, Saturday closed, Sunday 8am-6pm.** The shop is at **1301 Rail Head Blvd STE 5, Naples, FL**.",
    location: "The shop is at **1301 Rail Head Blvd STE 5, Naples, FL**. Hours: **Mon-Fri 8am-6pm, Saturday closed, Sunday 8am-6pm.** Per their detailing page, only the **maintenance package** is mobile; every other service is done at their shop. You can call or text them at " + PHONE + ".",
    time: "Typical times from their site:\n• Window tint: a few hours for the front two windows, about a full day for all windows\n• Detailing: about 1-6 hours\n• Ceramic coating (with prep): about 1 day if paint is in great shape, 2-3 days if heavily swirled; 1 to 5 days overall\n• PPF: a few hours for a hood, up to a week for a full vehicle\nThe shop confirms the real timeline for your car when they quote it.",
    care: "Aftercare from their site:\n• **Tint:** wait at least 24 hours before rolling windows down (48-72 hours in winter)\n• **Ceramic coating:** keep the car dry for the first 48 hours and don't wash it for the first 2 weeks. After that, wash about monthly with quality mitts and towels, and skip tunnel washes (the bristles swirl the paint and the chemicals wear the coating down).",
    laws: "On their tint page they list Florida limits: front two windows no darker than **28%**, rear passenger windows and the rear window no darker than **15%**. For heat without extra darkness they often put 70% ceramic film on the windshield. Rules can change, so the shop can confirm what's legal for your vehicle.",
    vehicles: "They have dedicated pages for **Tesla** and **Porsche** owners (ceramic coating, PPF, window tint and paint correction) and say they work on daily drivers, luxury, exotic and performance cars, trucks and SUVs, naming Porsche, BMW, Mercedes and Tesla. Ceramic coating prices are by size: coupe/sedan, midsize SUV, truck/large SUV.",
    about: "Matt's Auto Detail SWFL is a **Naples** shop for detailing, ceramic coating, PPF, window tint and wraps. Their site says they've been detailing since **2022**, shows **100+ 5-star Google reviews**, and says the focus is long-term protection (\"we're not the cheapest, and that's intentional\").",
    infrared: "Their tint page says if you stop by the shop, they can show you a demo of how ceramic film works using an **infrared light box**, so you can feel the difference.",
    area: "Their detailing page lists **Naples, North Naples, Pelican Bay, Bonita Springs and Estero**. The work itself is done at their shop in Naples (only the maintenance package is mobile)."
  };

  var DEFER = {
    license: "license or insurance details",
    payment: "payment methods or financing",
    brand: "which ceramic coating or PPF brands they use",
    availability: "live availability or open appointment slots"
  };

  function norm(s) { return " " + String(s || "").toLowerCase().replace(/\?/g, " ? ").replace(/[^a-z0-9$%\s'?]/g, " ").replace(/\s+/g, " ").trim() + " "; }

  var LISTED = ["naples", "north naples", "pelican bay", "bonita springs", "bonita", "estero"];
  var OTHER = ["marco island", "marco", "fort myers", "ft myers", "cape coral", "golden gate", "ave maria", "immokalee", "lehigh", "sanibel", "fort myers beach", "punta gorda", "port charlotte", "sarasota", "miami", "tampa", "orlando", "everglades city", "isles of capri", "lely", "lee county", "collier county", "collier", "east naples", "old naples", "olde naples", "park shore", "vanderbilt"];
  function has(t, n) { return t.indexOf(" " + n + " ") >= 0 || t.indexOf(" " + n + "?") >= 0; }
  function findPlace(t) {
    var i;
    for (i = 0; i < OTHER.length; i++) if (has(t, OTHER[i])) return { kind: "other", name: OTHER[i] };
    for (i = 0; i < LISTED.length; i++) if (has(t, LISTED[i])) return { kind: "listed", name: LISTED[i] };
    return null;
  }
  function cap(s) { return s.replace(/\b[a-z]/g, function (c) { return c.toUpperCase(); }).replace(/\bFt\b\.?/, "Fort"); }

  function areaAnswer(t) {
    var other = null;
    OTHER.forEach(function (n) { if (!other && has(t, n)) other = n; });
    var listed = [];
    ["naples", "north naples", "pelican bay", "bonita springs|bonita", "estero"].forEach(function (g) {
      g.split("|").some(function (n) { if (has(t, n)) { listed.push(cap(g.split("|")[0])); return true; } return false; });
    });
    if (listed.length && !other) return "Yes, **" + listed.join(" and ") + (listed.length > 1 ? " are" : " is") + "** on their list. " + KB.area;
    if (other) return "I don't see **" + cap(other) + "** listed on their site, so I can't promise it. " + KB.area + " The team can tell you whether it makes sense for you to bring the car in from " + cap(other) + ".";
    return KB.area;
  }

  var INTENTS = [
    { id: "greet", w: [[/ (hi|hello|hey|howdy|good (morning|afternoon|evening)) /, 5]] },
    { id: "thanks", w: [[/ (thanks|thank you|thx|appreciate) /, 5]] },
    { id: "no", w: [[/^ (no|nope|nah|not now|no thanks|not yet|maybe later|later) /, 8]] },
    { id: "yes", w: [[/^ (yes|yeah|yep|yup|sure|ok|okay|please|sounds good|do it|go ahead|yes please|let's do it|lets do it) /, 8], [/ (get|give) (me )?(my |a |an )?(exact |free )?quote /, 6], [/ (call me|have (someone|them) call) /, 6]] },
    { id: "quote", w: [[/ (quote|estimate|sign me up|schedule|book|appointment|set up|get started|sign up) /, 6]] },
    { id: "price", w: [[/ (how much|price|prices|pricing|cost|costs|rates?|charge|afford|cheap|expensive|starting at|\$)/, 6]] },
    { id: "ppfRemoval", w: [[/ (ppf|paint protection( film)?|film) (removal|removed|off)/, 14], [/ (remove|removal|removing|take off|taking off|strip) .{0,30}(ppf|paint protection|clear bra)/, 14]] },
    { id: "ceramic", w: [[/ (coating|coatings|coated|graphene|sealant) /, 8], [/ ceramic (?!tint|film|window)/, 8]] },
    { id: "ppf", w: [[/ (ppf|paint protection|protection film|clear bra|clearbra|rock chips?|stone chips?|chips?|bird etch\w*) /, 8]] },
    { id: "tint", w: [[/ (tint|tints|tinted|tinting|window film|llumar|heat rejection|windshield) /, 8], [/ ceramic (tint|film|window)/, 6]] },
    { id: "guarantee", w: [[/ (guarantee|guaranteed|warranty|warranties|lifetime|purple|purpl\w*|bubbl\w*|peel\w*|money back|satisfaction|promise|redo|re do) /, 9]] },
    { id: "detail", w: [[/ (detail|detailing|detailed|interior|vacuum|clean|cleaning|odor|smoke|stain|stains|wax|wash) /, 8]] },
    { id: "correction", w: [[/ (paint correction|correct|correction|polish|polishing|swirls?|scratch\w*|holograms?|oxidation|buff\w*) /, 8]] },
    { id: "wrap", w: [[/ (wraps?|wrapped|wrapping|vinyl|color change|colour change|matte|satin) /, 8]] },
    { id: "maintenance", w: [[/ (maintenance|maintain|recurring|membership|regular (clean|detail)\w*) /, 7]] },
    { id: "care", w: [[/ (after|once) .{0,25}(coating|coated|tint|tinted|install\w*|ppf) /, 10], [/ (roll down|rolling down|cure|curing|aftercare|after care|tunnel|car wash|carwash|automatic wash|how soon can i) /, 8]] },
    { id: "laws", w: [[/ (law|laws|legal|illegal|darkest|how dark|vlt|ticket|percent) /, 12]] },
    { id: "infrared", w: [[/ (infrared|light box|heat demo|see the difference|feel the difference) /, 8]] },
    { id: "vehicles", w: [[/ (teslas?|porsches?|bmws?|mercedes|lamborghinis?|ferraris?|corvettes?|exotics?|luxury|supercars?|trucks?|suvs?|sedans?|coupes?) /, 5]] },
    { id: "time", w: [[/ (how long|how many days|how many hours|turnaround|take (long|how long)|days|same day|how fast|quick|ready) /, 7]] },
    { id: "about", w: [[/ (who are you|about (you|the company|your)|how long have|since|experience|reviews?|reputation|trust|local|years) /, 5]] },
    { id: "area", w: [[/ (service area|serve|servicing|coverage|travel|near me) /, 5], [/ (naples|north naples|pelican bay|bonita|estero|marco|fort myers|ft myers|cape coral|ave maria|golden gate|immokalee|lehigh|sanibel|collier|lee county) /, 5]] },
    { id: "hours", w: [[/ (hours|open|close|closed|weekend|saturday|sunday|monday|weekday|what time) /, 6]] },
    { id: "location", w: [[/ (address|where are you|where is the shop|located|location|directions|drop off|dropoff|come to me|come to my|come out to|mobile|my house|my home|my driveway|pick up|pickup|shop) /, 7]] },
    { id: "d_license", w: [[/ (licen[cs]e\w*|insured|insurance|certified|bonded|certification) /, 7]] },
    { id: "d_payment", w: [[/ (pay|payment|credit cards?|invoice|billing|cash|check|venmo|zelle|financing|finance|deposit) /, 6]] },
    { id: "d_brand", w: [[/ (brands?|xpel|suntek|stek|ceramic pro|gtechniq|what (film|coating|product|products)) /, 9]] },
    { id: "d_avail", w: [[/ (book online|walk in|walk ins|drop in|availability|available|openings?|how soon|next week|this week|today|tomorrow|asap|emergency|urgent|right away) /, 6]] }
  ];
  var COMBO = { ceramic: 1, ppf: 1, tint: 1, detail: 1, correction: 1, wrap: 1 };
  var SERV = { ceramic: "Ceramic coating", ppf: "PPF", ppfRemoval: "PPF removal", tint: "Window tint", detail: "Detailing", correction: "Paint correction", wrap: "Vinyl wrap", maintenance: "Maintenance detail" };

  function scores(t) {
    var out = [];
    INTENTS.forEach(function (it) {
      var s = 0;
      it.w.forEach(function (p) { if (p[0].test(t)) s += p[1]; });
      if (s) out.push({ id: it.id, s: s });
    });
    out.sort(function (a, b) { return b.s - a.s; });
    return out;
  }
  function isVs(t) {
    return /( ceramic| coating)/.test(t) && /( ppf| paint protection| clear bra| film)/.test(t) &&
      /( difference| different| vs | versus| compare| compared| better| which| instead| than | or )/.test(t);
  }

  function extractPhone(raw) {
    var digits = String(raw || "").replace(/\D/g, "");
    if (digits.length === 11 && digits[0] === "1") digits = digits.slice(1);
    if (digits.length !== 10) return null;
    return "(" + digits.slice(0, 3) + ") " + digits.slice(3, 6) + "-" + digits.slice(6);
  }
  function extractName(raw) {
    var s = String(raw || "").replace(/[\d()+\-.]{7,}/g, " ").replace(/\s+/g, " ").trim();
    s = s.replace(/^(hi|hello|hey)[, ]+/i, "").replace(/^(my name is|my name's|name is|name's|i am|i'm|im|it's|its|this is|call me|you can call me|the name is)\s+/i, "");
    s = s.replace(/[,.!?]+$/g, "").replace(/\b(and|my (number|phone) is|phone|number)\b.*$/i, "").trim();
    if (!s || s.length > 40 || /\?/.test(s)) return null;
    if (s.split(" ").length > 4) return null;
    if (!/^[A-Za-z][A-Za-z.'\- ]*$/.test(s)) return null;
    return s.replace(/\b[a-z]/g, function (c) { return c.toUpperCase(); });
  }

  function create() {
    var ctx = { topics: [], lead: null, offered: false, leadsSaved: 0, svc: null };

    function touch(topic) { if (ctx.topics.indexOf(topic) < 0) ctx.topics.push(topic); }
    function interest() { return (ctx.svc ? ctx.svc + " " : "") + "quote request"; }

    function startLead() {
      ctx.lead = { step: "name" }; ctx.offered = false;
      return { text: "Happy to. What's your name?", quick: [] };
    }
    function offerLead(text, quick) {
      ctx.offered = true;
      return { text: text + "\n\nWant me to take your name and phone number so the shop can give you an exact quote?", quick: quick || ["Yes, get my quote"] };
    }
    function defer(label) {
      return offerLead("I don't have " + label + " in front of me, and I'd rather not guess. The team can tell you exactly.", ["Yes, get my quote"]);
    }
    function leadResult(lead) {
      return {
        text: "Thanks, " + lead.name + "! Demo only: I saved **" + lead.phone + "** to the demo list and nothing was sent to anyone. On a live site, the shop would call or text you with an exact quote.\nAnything else I can answer?",
        quick: ["How much does ceramic coating cost?", "Do you guarantee your window tint?"],
        lead: { name: lead.name, phone: lead.phone, interest: interest(), topics: ctx.topics.slice(-6).join(", ") }
      };
    }

    function answer(id, t) {
      touch(id);
      if (SERV[id]) ctx.svc = SERV[id];
      switch (id) {
        case "price": return offerLead(KB.price, ["Do you guarantee your window tint?", "Yes, get my quote"]);
        case "ceramic": return offerLead(KB.ceramic, ["What's the difference between ceramic coating and PPF?", "Yes, get my quote"]);
        case "ppf": return offerLead(KB.ppf);
        case "ppfRemoval": return offerLead(KB.ppfRemoval);
        case "vs": return offerLead(KB.vs);
        case "tint": return offerLead(KB.tint);
        case "guarantee":
          if (/( tint| tinted| tinting| window| llumar| purple| bubbl)/.test(t)) { ctx.svc = "Window tint"; return offerLead(KB.tintWarranty); }
          return offerLead(KB.guarantee);
        case "detail": return offerLead(KB.detail);
        case "correction": return offerLead(KB.correction);
        case "wrap": return offerLead(KB.wrap);
        case "maintenance": return offerLead(KB.maintenance);
        case "care": return offerLead(KB.care);
        case "laws": return offerLead(KB.laws);
        case "infrared": return offerLead(KB.infrared);
        case "vehicles": return offerLead(KB.vehicles);
        case "time": return offerLead(KB.time);
        case "about": return { text: KB.about, quick: ["How much does ceramic coating cost?", "Do you guarantee your window tint?"] };
        case "area": return offerLead(areaAnswer(t));
        case "hours": return offerLead(KB.hours);
        case "location": return offerLead(KB.location);
        case "d_license": return defer(DEFER.license);
        case "d_payment": return defer(DEFER.payment);
        case "d_brand": return offerLead("For **window tint** their site names **LLumar**. I don't see the brands of ceramic coating or PPF they use, and I'd rather not guess. The team can tell you exactly.");
        case "d_avail": return offerLead("I can't see their live calendar or open slots. Their site has a **Book Online** button and a quote form, and you can call or text " + PHONE + ".");
      }
      return null;
    }

    function handle(raw) {
      var t = norm(raw), text = String(raw || "").trim();
      if (!text) return { text: "Type a question, or tap one of the suggestions below.", quick: [] };
      var sc = scores(t), top = sc[0];

      if (ctx.lead) {
        var ph = extractPhone(text);
        if (top && top.id === "no" && !ph) { ctx.lead = null; return { text: "No problem, no pressure. Ask me anything else, or call " + PHONE + " whenever you're ready.", quick: [] }; }
        var question = /\?/.test(text) || /^(how|what|do|does|can|could|is|are|will|why|when|where|which)\b/i.test(text);
        if (ctx.lead.step === "name") {
          if (ph) ctx.lead.phone = ph;
          var nm = extractName(text);
          if (nm && !question && !(top && top.s >= 6)) {
            ctx.lead.name = nm;
            if (ctx.lead.phone) { var L = ctx.lead; ctx.lead = null; ctx.leadsSaved++; return leadResult(L); }
            ctx.lead.step = "phone";
            return { text: "Nice to meet you, " + nm + ". What's the best phone number to reach you?", quick: [] };
          }
          if (!question && !(top && top.s >= 6)) return { text: "Sorry, I didn't catch a name. What should we call you?", quick: [] };
        } else if (ctx.lead.step === "phone") {
          if (ph) { ctx.lead.phone = ph; var L2 = ctx.lead; ctx.lead = null; ctx.leadsSaved++; return leadResult(L2); }
          if (!question && !(top && top.s >= 6)) return { text: "I need a 10-digit phone number so the shop can reach you, like (239) 555-0123. What's the best number?", quick: [] };
        }
      }

      if (isVs(t)) return answer("vs", t);
      if (!top) {
        return offerLead("I'm not sure I have that on their site, and I'd rather not guess. Try asking about ceramic coating, PPF, window tint, detailing, prices, hours or where the shop is, or I can take your number so the team can answer directly.", ["Yes, get my quote", "How much does ceramic coating cost?"]);
      }
      if (top.id === "greet") return { text: "Hi there! What can I help you with? Ceramic coating, PPF, tint, detailing, prices, or the shop's hours?", quick: PCBot_DEMO.slice() };
      if (top.id === "thanks") return { text: "You're welcome! Anything else you'd like to know?", quick: [] };
      if (top.id === "no") return { text: "No problem. Ask me anything else, or call " + PHONE + " when you're ready.", quick: [] };
      if (top.id === "yes" || top.id === "quote") {
        if (ctx.offered || top.id === "quote" || ctx.topics.length) return startLead();
        return { text: "What would you like to know? Try one of the questions below.", quick: PCBot_DEMO.slice() };
      }
      if (findPlace(t) && top.id !== "area" && top.s < 8) top = { id: "area", s: 6 };
      if (COMBO[top.id] && sc[1] && COMBO[sc[1].id] && sc[1].s >= 8 && top.id !== sc[1].id) {
        var a = answer(top.id, t), b = answer(sc[1].id, t);
        var strip = function (x) { return x.text.replace(/\n\nWant me to take[\s\S]*$/, ""); };
        return offerLead(strip(a) + "\n\n" + strip(b), ["Yes, get my quote"]);
      }
      var r = answer(top.id, t);
      return r || offerLead("Let me get the shop to answer that one.");
    }

    return {
      handle: function (x) { return handle(x); },
      greeting: function () { return { text: KB.greet, quick: PCBot_DEMO.slice() }; },
      state: ctx
    };
  }

  var PCBot_DEMO = [
    "How much does ceramic coating cost?",
    "How much does PPF cost?",
    "Do you guarantee your window tint?",
    "What's the difference between ceramic coating and PPF?",
    "Where are you, and do you come to me?"
  ];

  return { create: create, DEMO_QUESTIONS: PCBot_DEMO, PHONE: PHONE, SITE: SITE, _norm: norm, _extractPhone: extractPhone, _extractName: extractName };
});
