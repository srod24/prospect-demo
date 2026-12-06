const B = require("../public/personalized-pest-control/bot.js");
let fail = 0;
function run(msgs) { const b = B.create(); const out = []; msgs.forEach(m => out.push(b.handle(m))); return out; }
function expect(name, msgs, fn) {
  const o = run(msgs); const texts = o.map(x => x.text);
  const checks = fn(texts, o.map(x => x.lead));
  checks.forEach(([n, ok]) => { if (!ok) { fail++; console.log("FAIL", name, n, "\n   ", texts.join("\n    ---\n    ").slice(0, 700)); } });
  console.log("ok  ", name);
}
const Q = B.DEMO_QUESTIONS;
expect("Q1 price", [Q[0]], t => [["75-110", /\$75-110/.test(t[0])], ["110-150", /\$110-150/.test(t[0])], ["175-300", /\$175-300/.test(t[0])], ["25 off", /\$25 off/.test(t[0])], ["estimate", /under 3,000/.test(t[0])]]);
expect("Q2 guarantee", [Q[1]], t => [["retreat", /re-treatment at no additional cost/.test(t[0])], ["limit", /one-time treatments carry no guarantee/.test(t[0])]]);
expect("Q3 rodent", [Q[2]], t => [["4 steps", /4 steps/.test(t[0])], ["50", /\$50 off/.test(t[0])]]);
expect("Q4 term+mosq", [Q[3]], t => [["termite", /termite control is one of their core/.test(t[0])], ["mosquito", /EPA-approved/.test(t[0])]]);
expect("Q5 area", [Q[4]], t => [["marco", /Marco Island/.test(t[0])], ["bonita", /Bonita Springs/.test(t[0])], ["yes", /^Yes/.test(t[0])]]);
expect("Estero not listed", ["do you come to Estero?"], t => [["not listed", /don't see \*\*Estero\*\* listed/.test(t[0])]]);
expect("hours defer", ["what are your hours?"], t => [["defer", /don't have their office hours/.test(t[0])]]);
expect("pets defer", ["is it safe for my dog?"], t => [["defer", /pet and child safety/.test(t[0])]]);
expect("license defer", ["are you licensed and insured?"], t => [["defer", /license or insurance/.test(t[0])]]);
expect("sameday defer", ["can you come today?"], t => [["defer", /same-day/.test(t[0])]]);
expect("lead flow", [Q[0], "yes", "Maria", "239-555-0123"], (t, l) => [["lead", !!l[3]], ["name", l[3] && l[3].name === "Maria"], ["phone", l[3] && l[3].phone === "(239) 555-0123"], ["demo only", /nothing was sent to anyone/.test(t[3])]]);
expect("lead one msg", [Q[1], "yes get my quote", "my name is Joe and my number is 2395550199"], (t, l) => [["lead", !!l[2]]]);
expect("lead decline", [Q[0], "yes", "no thanks"], t => [["declined", /no pressure/i.test(t[2])]]);
expect("lead question mid-flow", [Q[0], "yes", "how much is termite?"], t => [["answers", /termite/i.test(t[2])]]);
expect("unknown", ["asdf qwerty"], t => [["fallback", /rather not guess/.test(t[0])]]);
expect("bed bugs", ["I have bed bugs"], t => [["bb", /Bed bugs are a specialized/.test(t[0])]]);
expect("no invented claims", [Q[0], Q[1], Q[2], Q[3], Q[4]], t => [["no lifetime", !/lifetime/i.test(t.join(" "))], ["no 24/7", !/24\/7/.test(t.join(" "))], ["no pet safe", !/pet.?safe|child.?safe/i.test(t.join(" "))]]);
console.log(fail ? fail + " FAILED" : "ALL PASSED"); process.exit(fail ? 1 : 0);
