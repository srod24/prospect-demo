/* SALES-DEMO helper for a Personalized Pest Control (Naples, FL) prospect demo, built by PerformCore.
   Rule-based retrieval over a small knowledge base. Every fact below comes from the public site
   https://personalizedpestcontrolnaples.com (home, rodent, termite, mosquito, bed bug, about pages; read 2026-12-05).
   Anything the site does not say (hours, address, license #, pet safety, same-day, brands...) is NOT answered:
   the bot says it doesn't have it and offers a callback. No LLM, no network calls, nothing is sent anywhere. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.PCBot = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var PHONE = "(239) 455-8444";
  var SITE = "personalizedpestcontrolnaples.com";

  var KB = {
    greet: "Hi! I'm a demo of a quick-answer helper for **Personalized Pest Control** in Naples. Ask me about plans and prices, the guarantee, rodents, termites, mosquitoes or where they work. Tap a question below or type your own.",
    price: "Here are the **published plans** (estimates for homes under 3,000 sq ft):\n• Bi-monthly service: **$75-110**\n• Monthly service: **$75-110**\n• Quarterly service: **$110-150**\n• One-time treatments: usually **$175-300**\nActual cost varies by home size, pest type and severity, and the first visit can differ from maintenance visits. New customers get **$25 off the initial service** with a signed annual service agreement. Termite, bed bug and wildlife work are separate programs and not in these plans.",
    plans: "Ongoing plans are bi-monthly, monthly or quarterly. Each typically includes an exterior barrier spray around the foundation, treatment of entry points (windows, thresholds, doors), treatment around pool equipment, interior service on request (kitchens, baths, utility areas) and treatment of the pool cage or lanai. Pests commonly handled: ants, spiders, palmetto bugs, earwigs and silverfish. Plans are set after a professional evaluation of your property.",
    addons: "Add-ons (additional charges may apply): enhanced pool cage / lanai treatment (dewebbing of spider webs and/or fogging) and mosquito fogging of the pool cage, home perimeter and nearby shrubs. Homes with pool cages may need an extra charge for ongoing spiders and webbing inside the enclosure.",
    onetime: "One-time treatments are usually **$175-300** depending on severity and pest type. They're designed for temporary control and **don't carry a guarantee against future infestations**. The team may recommend an ongoing plan to keep pests from coming back.",
    guarantee: "On their ongoing service plans, the site promises **guaranteed re-treatment at no additional cost** for the pest issues listed in the Customer Service Agreement. So if covered pests come back between visits, they re-treat at no extra charge.\nTwo limits to know: one-time treatments carry no guarantee against future infestations, and termites, bed bugs and wildlife are separate programs. The exact fine print is in the agreement, and the team can walk you through it.",
    inspect: "Yes. Their site offers a **free inspection** and **$25 off your first service** for new service (not valid with other discounts, excludes termite services; the plan offer needs a signed annual service agreement). They also advertise a free, no-hassle quote.",
    rodent: "Rats and mice are common here, and the roof rat is the most common rodent in Southwest Florida. Their rodent proofing program has 4 steps:\n1. Assess the home for entry sites\n2. Trap in active areas\n3. Permanently seal entry points\n4. Install perimeter bait boxes after trapping, monitored regularly\nThe site lists **$50 off full rodent service** (exclusion, trapping and maintenance). Rodent control is a separate program from the pest plans, so the team quotes it after looking at your home.",
    termite: "Yes, termite control is one of their core services. Treatment options are **prevention and elimination** (full-home treatment inside and outside) or **prevention and monitoring** (monitoring stations/systems). They treat both subterranean and drywood termites and offer pre-construction treatments. Signs to watch for: mud tubes, damaged wood, swarmers and discarded wings. Termite work is priced separately after an inspection, and I don't want to guess a number.",
    mosquito: "Yes. They inspect your property for spawning areas and likely hiding spots (standing water, shrubbery), then treat with professional-grade foggers and EPA-approved products that target airborne mosquitoes. The site recommends **monthly treatments** to keep control year-round and advertises guaranteed results and free estimates.",
    bedbug: "Yes. Bed bugs are a specialized treatment: a technician inspects the home first, then discusses a treatment plan based on how bad the infestation is. The earlier you call, the simpler (and less costly) it usually is. Bed bug service is its own program, so the team quotes it after the inspection.",
    ant: "Ants are the #1 household nuisance pest, and their technicians treat ants inside the home and throughout outdoor areas. Ongoing plans cover ants, spiders, palmetto bugs, earwigs and silverfish.",
    roach: "Cockroaches live year-round in Southwest Florida, and one sighting usually means a bigger issue. They inspect the home and property and treat problem areas. Ongoing plans cover common roaches, and specialized plans exist for German and Asian roaches that need more intensive service.",
    spider: "Yes. Spiders are covered in the ongoing plans, and the pool cage or lanai is treated too. If webs keep coming back inside a pool cage, enhanced treatment (dewebbing and/or fogging) is available as an add-on.",
    flea: "Fleas and ticks take two steps: treating your pets (with your vet) and treating the premises. They build a custom treatment plan for the home or business.",
    bee: "Bees and wasps are a listed service on their site. I don't have pricing or method details, so the team can tell you how they handle it.",
    bird: "Bird removal and deterrents are a listed service on their site. I don't have pricing or method details, so the team can tell you more.",
    lawn: "They offer lawn and shrub pest control with season-long treatments (and have pages on shrub/tree pests and white fly in zoysia grass). The team can tell you what your yard needs and the price.",
    household: "They handle common household pests: ants, roaches, spiders, palmetto bugs, earwigs, silverfish, millipedes, fleas and ticks. Millipedes tend to show up in the wet summer months, and prevention starts with an outdoor treatment.",
    area: "The site says they serve **all of Naples**, and lists **Marco Island and Bonita Springs** as service areas.",
    about: "Personalized Pest Control is a **family-owned** Naples company. Fred and Lisa Bachota opened it in **1991**, and it's now a multigenerational family business. The owner and certified operator has been in pest control since 1984.",
    freq: "Their ongoing programs run **bi-monthly, monthly or quarterly**. Mosquito control is recommended monthly. The right schedule depends on your pest issue, and they set it after evaluating your property.",
    cage: "Treatment of the pool cage or lanai is part of the ongoing plans. Enhanced treatment (dewebbing and/or fogging) is an add-on with additional charges.",
    commercial: "Their site says they offer pest control for your home **or business**. I don't have business pricing, so the team would quote it."
  };

  // Things the site does not say. Never guess these.
  var DEFER = {
    hours: "their office hours",
    sameday: "same-day or emergency availability",
    license: "license or insurance details",
    pets: "pet and child safety details for the products",
    products: "which products they use",
    payment: "payment methods or billing terms",
    address: "an office address",
    contract: "contract length or cancellation terms",
    timing: "how long a treatment takes or how fast pests disappear"
  };

  function norm(s) { return " " + String(s || "").toLowerCase().replace(/\?/g, " ? ").replace(/[^a-z0-9$%\s'?]/g, " ").replace(/\s+/g, " ").trim() + " "; }

  var COLLIER = ["naples", "marco island", "marco", "bonita springs", "bonita", "north naples", "east naples", "old naples", "olde naples", "pelican bay", "park shore", "collier county", "collier"];
  var OTHER = ["estero", "cape coral", "fort myers", "ft myers", "ave maria", "golden gate", "immokalee", "lehigh", "sanibel", "fort myers beach", "punta gorda", "port charlotte", "sarasota", "miami", "tampa", "orlando", "everglades city", "isles of capri", "vineyards", "lely", "lee county"];
  function findPlace(t) {
    var i;
    for (i = 0; i < OTHER.length; i++) if (t.indexOf(" " + OTHER[i] + " ") >= 0 || t.indexOf(" " + OTHER[i] + "?") >= 0) return { kind: "other", name: OTHER[i] };
    for (i = 0; i < COLLIER.length; i++) if (t.indexOf(" " + COLLIER[i] + " ") >= 0 || t.indexOf(" " + COLLIER[i] + "?") >= 0) return { kind: "listed", name: COLLIER[i] };
    return null;
  }
  function cap(s) { return s.replace(/\b[a-z]/g, function (c) { return c.toUpperCase(); }).replace(/\bFt\b\.?/, "Fort"); }

  function areaAnswer(t) {
    var p = findPlace(t), listed = [];
    ["naples", "marco island|marco", "bonita springs|bonita"].forEach(function (g) {
      g.split("|").some(function (n) { if (t.indexOf(" " + n + " ") >= 0 || t.indexOf(" " + n + "?") >= 0) { listed.push(cap(g.split("|")[0])); return true; } return false; });
    });
    var other = null;
    OTHER.forEach(function (n) { if (!other && (t.indexOf(" " + n + " ") >= 0 || t.indexOf(" " + n + "?") >= 0)) other = n; });
    if (listed.length && !other) return "Yes, **" + listed.join(" and ") + (listed.length > 1 ? " are" : " is") + "** on their list. " + KB.area;
    if (other) return "I don't see **" + cap(other) + "** listed on their site, so I can't promise it. " + KB.area + " The team can confirm whether they come to " + cap(other) + (listed.length ? ", and " + listed.join(" and ") + (listed.length > 1 ? " are" : " is") + " listed." : ".");
    return KB.area;
  }

  var INTENTS = [
    { id: "greet", w: [[/ (hi|hello|hey|howdy|good (morning|afternoon|evening)) /, 5]] },
    { id: "thanks", w: [[/ (thanks|thank you|thx|appreciate) /, 5]] },
    { id: "no", w: [[/^ (no|nope|nah|not now|no thanks|not yet|maybe later|later) /, 8]] },
    { id: "yes", w: [[/^ (yes|yeah|yep|yup|sure|ok|okay|please|sounds good|do it|go ahead|yes please|let's do it|lets do it) /, 8], [/ (get|give) (me )?(my |a |an )?(exact |free )?quote /, 6], [/ (call me|have (someone|them) call) /, 6]] },
    { id: "quote", w: [[/ (quote|estimate|sign me up|schedule|book|appointment|set up|come out|come by|send (someone|a tech)|get started|sign up) /, 6]] },
    { id: "price", w: [[/ (how much|price|prices|pricing|cost|costs|rates?|plans?|monthly|per month|quarterly|bi monthly|bimonthly|afford|cheap|expensive|\$)/, 6], [/ (what do you charge|what.s it cost|charge) /, 6]] },
    { id: "addons", w: [[/ (add on|add ons|addons|extra|extras|fogging|dewebb\w+) /, 6]] },
    { id: "onetime", w: [[/ (one time|one off|single|just once|only once|once) /, 5], [/ (one time|one off) (treatment|visit|service)/, 4]] },
    { id: "guarantee", w: [[/ (guarantee|guaranteed|warranty|re treat\w*|retreat\w*|come back|comes back|keep coming back|returns?|money back|satisfaction|promise) /, 7]] },
    { id: "inspect", w: [[/ (free inspection|inspection|inspect|coupon|discount|special|offer|deal|promo|\$25|25 off|first service) /, 6], [/ free /, 2]] },
    { id: "rodent", w: [[/ (rats?|mice|mouse|rodents?|roof rats?|attic noises|scratching|droppings) /, 8]] },
    { id: "termite", w: [[/ (termites?|swarmers?|mud tubes?|drywood|subterranean|wdo|wood destroying) /, 8]] },
    { id: "mosquito", w: [[/ (mosquitoes|mosquito|mosquitos|bites|zika) /, 8]] },
    { id: "bedbug", w: [[/ (bed bugs?|bedbugs?) /, 9]] },
    { id: "ant", w: [[/ (ants?|fire ants?) /, 8]] },
    { id: "roach", w: [[/ (roaches|roach|cockroach\w*|palmetto bugs?|palmettos?|german roach\w*|asian roach\w*) /, 8]] },
    { id: "spider", w: [[/ (spiders?|webs?|webbing|cobwebs?) /, 8]] },
    { id: "flea", w: [[/ (fleas?|ticks?) /, 8]] },
    { id: "bee", w: [[/ (bees?|wasps?|hornets?|yellow ?jackets?) /, 8]] },
    { id: "bird", w: [[/ (birds?|pigeons?) /, 8]] },
    { id: "lawn", w: [[/ (lawn|grass|zoysia|shrubs?|trees?|white ?fl(y|ies)|yard|landscap\w*) /, 7]] },
    { id: "household", w: [[/ (millipedes?|silverfish|earwigs?|household|general pest|bugs?|pests?) /, 3], [/ (millipedes?|silverfish|earwigs?) /, 6]] },
    { id: "cage", w: [[/ (pool cage|lanai|screen enclosure|screened|pool) /, 7]] },
    { id: "commercial", w: [[/ (business|commercial|restaurant|office|store|shop|apartment|condo) /, 6]] },
    { id: "freq", w: [[/ (how often|frequency|how many times|every (month|other month|quarter)) /, 7]] },
    { id: "about", w: [[/ (who are you|about (you|the company)|how long|years|family|owned|owner|since|history|local) /, 5]] },
    { id: "area", w: [[/ (service area|serve|servicing|come to|coverage|cover|do you go|near me|travel) /, 5], [/ (naples|marco|bonita|estero|cape coral|fort myers|ft myers|ave maria|golden gate|immokalee|lehigh|sanibel|collier|lee county) /, 5]] },
    { id: "d_hours", w: [[/ (hours|open|close|closed|weekend|saturday|sunday|what time) /, 6]] },
    { id: "d_sameday", w: [[/ (same day|today|tomorrow|emergency|urgent|asap|right away|how soon|how fast|availability|available) /, 6]] },
    { id: "d_license", w: [[/ (licen[cs]e\w*|insured|insurance|certified|bonded|certification) /, 7]] },
    { id: "d_pets", w: [[/ (pet|pets|dog|dogs|cat|cats|kids|child|children|baby|safe|safety|toxic|chemicals?|organic|green|eco) /, 6]] },
    { id: "d_products", w: [[/ (products?|brands?|spray|sprays|what do you use|ingredients?) /, 5]] },
    { id: "d_payment", w: [[/ (pay|payment|credit card|invoice|billing|cash|check|venmo|zelle) /, 5]] },
    { id: "d_address", w: [[/ (address|office|location|where are you|where are you located|directions) /, 6]] },
    { id: "d_contract", w: [[/ (contract|cancel|cancellation|commit|commitment|annual agreement|lock in) /, 6]] },
    { id: "d_timing", w: [[/ (how long (does|will|do)|take (long|how long)|results? (in|within)|when will) /, 6]] }
  ];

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
    var ctx = { topics: [], lead: null, offered: false, leadsSaved: 0, pest: null };

    function touch(topic) { if (ctx.topics.indexOf(topic) < 0) ctx.topics.push(topic); }
    function interest() { return (ctx.pest ? ctx.pest + " " : "Pest control ") + "quote request"; }

    function startLead() {
      ctx.lead = { step: "name" }; ctx.offered = false;
      return { text: "Happy to. What's your name?", quick: [] };
    }
    function offerLead(text, quick) {
      ctx.offered = true;
      return { text: text + "\n\nWant me to take your name and phone number so the team can give you an exact quote?", quick: quick || ["Yes, get my quote"] };
    }
    function defer(label) {
      return offerLead("I don't have " + label + " in front of me, and I'd rather not guess. The team can tell you exactly.", ["Yes, get my quote"]);
    }
    function leadResult(lead) {
      return {
        text: "Thanks, " + lead.name + "! Demo only: I saved **" + lead.phone + "** to the demo list and nothing was sent to anyone. On a live site, the team would call you with an exact quote.\nAnything else I can answer?",
        quick: ["Do you guarantee your work?", "How much does pest control cost?"],
        lead: { name: lead.name, phone: lead.phone, interest: interest(), topics: ctx.topics.slice(-6).join(", ") }
      };
    }

    var PESTQ = { rodent: "Rodent", termite: "Termite", mosquito: "Mosquito", bedbug: "Bed bug", ant: "Ant", roach: "Roach", spider: "Spider", flea: "Flea/tick", bee: "Bee/wasp", bird: "Bird", lawn: "Lawn & shrub", household: "General pest" };

    function answer(id, t) {
      touch(id);
      if (PESTQ[id]) ctx.pest = PESTQ[id];
      switch (id) {
        case "price": return offerLead(KB.price, ["Do you guarantee your work?", "Yes, get my quote"]);
        case "addons": return offerLead(KB.addons);
        case "onetime": return offerLead(KB.onetime);
        case "guarantee": return offerLead(KB.guarantee);
        case "inspect": return offerLead(KB.inspect);
        case "rodent": return offerLead(KB.rodent);
        case "termite": return offerLead(KB.termite);
        case "mosquito": return offerLead(KB.mosquito);
        case "bedbug": return offerLead(KB.bedbug);
        case "ant": return offerLead(KB.ant);
        case "roach": return offerLead(KB.roach);
        case "spider": return offerLead(KB.spider);
        case "flea": return offerLead(KB.flea);
        case "bee": return offerLead(KB.bee);
        case "bird": return offerLead(KB.bird);
        case "lawn": return offerLead(KB.lawn);
        case "household": return offerLead(KB.household);
        case "cage": return offerLead(KB.cage);
        case "commercial": return offerLead(KB.commercial);
        case "freq": return offerLead(KB.freq);
        case "about": return { text: KB.about, quick: ["How much does pest control cost?", "Do you guarantee your work?"] };
        case "area": return offerLead(areaAnswer(t));
        case "d_hours": return defer(DEFER.hours);
        case "d_sameday": return defer(DEFER.sameday);
        case "d_license": return defer(DEFER.license);
        case "d_pets": return defer(DEFER.pets);
        case "d_products": return defer(DEFER.products);
        case "d_payment": return defer(DEFER.payment);
        case "d_address": return { text: "I don't have an office address; the site says they serve all of Naples. You can reach them at **" + PHONE + "**.", quick: ["Yes, get my quote"] };
        case "d_contract": return defer(DEFER.contract);
        case "d_timing": return defer(DEFER.timing);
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
          if (!question && !(top && top.s >= 6)) return { text: "I need a 10-digit phone number so the team can reach you, like (239) 555-0123. What's the best number?", quick: [] };
        }
      }

      if (!top) {
        return offerLead("I'm not sure I have that on their site, and I'd rather not guess. Try asking about plans and prices, the guarantee, rodents, termites, mosquitoes or where they work, or I can take your number so the team can answer directly.", ["Yes, get my quote", "How much does pest control cost?"]);
      }
      if (top.id === "greet") return { text: "Hi there! What can I help you with? Pests, prices, the guarantee, or where they work?", quick: PCBot_DEMO.slice() };
      if (top.id === "thanks") return { text: "You're welcome! Anything else you'd like to know?", quick: [] };
      if (top.id === "no") return { text: "No problem. Ask me anything else, or call " + PHONE + " when you're ready.", quick: [] };
      if (top.id === "yes" || top.id === "quote") {
        if (ctx.offered || top.id === "quote" || ctx.topics.length) return startLead();
        return { text: "What would you like to know? Try one of the questions below.", quick: PCBot_DEMO.slice() };
      }
      // area beats weak matches when a place is named
      if (findPlace(t) && top.id !== "area" && top.s < 8) top = { id: "area", s: 6 };
      if (PESTQ[top.id] && sc[1] && PESTQ[sc[1].id] && sc[1].s >= 8 && top.id !== sc[1].id) {
        var a = answer(top.id, t), b = answer(sc[1].id, t);
        var strip = function (x) { return x.text.replace(/\n\nWant me to take[\s\S]*$/, ""); };
        return offerLead(strip(a) + "\n\n" + strip(b), ["Yes, get my quote"]);
      }
      var r = answer(top.id, t);
      return r || offerLead("Let me get the team to answer that one.");
    }

    return {
      handle: function (x) { return handle(x); },
      greeting: function () { return { text: KB.greet, quick: PCBot_DEMO.slice() }; },
      state: ctx
    };
  }

  var PCBot_DEMO = [
    "How much does pest control cost?",
    "Do you guarantee your work?",
    "I think I have rats or mice. What do you do?",
    "Do you handle termites and mosquitoes?",
    "Do you service Marco Island and Bonita Springs?"
  ];

  return { create: create, DEMO_QUESTIONS: PCBot_DEMO, PHONE: PHONE, SITE: SITE, _norm: norm, _extractPhone: extractPhone, _extractName: extractName };
});
