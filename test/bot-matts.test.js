const B = require("../public/matts-auto-detail-swfl/bot.js");
let fail = 0;
function run(msgs) { const b = B.create(); const out = []; msgs.forEach(m => out.push(b.handle(m))); return out; }
function expect(name, msgs, fn) {
  const o = run(msgs); const texts = o.map(x => x.text);
  fn(texts, o.map(x => x.lead)).forEach(([n, ok]) => { if (!ok) { fail++; console.log("FAIL", name, n, "\n   ", texts.join("\n    ---\n    ").slice(0, 700)); } });
  console.log("ok  ", name);
}
const Q = B.DEMO_QUESTIONS;
expect("Q1 ceramic price", [Q[0]], t => [["1500", /\$1,500/.test(t[0])], ["1100", /\$1,100/.test(t[0])], ["1700", /\$1,700/.test(t[0])], ["1300", /\$1,300/.test(t[0])], ["won't stop chips", /won't stop rock chips/.test(t[0])]]);
expect("Q2 ppf price", [Q[1]], t => [["3000", /\$3,000/.test(t[0])], ["6000", /\$6,000/.test(t[0])], ["500-8000", /\$500 to \$8,000/.test(t[0])]]);
expect("Q3 tint warranty", [Q[2]], t => [["llumar", /LLumar/.test(t[0])], ["lifetime", /lifetime warranty/.test(t[0])]]);
expect("Q4 ceramic vs ppf", [Q[3]], t => [["vs", /only option they say protects against rock chips/.test(t[0])], ["not combined", !/pricing on their site/.test(t[0])]]);
expect("Q5 location", [Q[4]], t => [["addr", /1301 Rail Head Blvd STE 5/.test(t[0])], ["mobile", /only the \*\*maintenance package\*\* is mobile/.test(t[0])], ["hours", /Saturday closed/.test(t[0])]]);
expect("tint price", ["how much is window tint?"], t => [["225", /\$225/.test(t[0])], ["pkg price not published", /price not published/.test(t[0])]]);
expect("general price", ["what are your prices?"], t => [["225", /\$225/.test(t[0])], ["300", /\$300/.test(t[0])], ["1100", /\$1,100/.test(t[0])], ["3000", /\$3,000/.test(t[0])]]);
expect("wrap honest", ["do you do vinyl wraps?"], t => [["listed", /listed as a service/.test(t[0])], ["no price", /don't see wrap prices/.test(t[0])]]);
expect("hours", ["what are your hours?"], t => [["hours", /Mon-Fri 8am-6pm/.test(t[0])]]);
expect("Marco not listed", ["do you come to Marco Island?"], t => [["not listed", /don't see \*\*Marco Island\*\* listed/.test(t[0])]]);
expect("Bonita listed", ["do you serve Bonita Springs?"], t => [["yes", /^Yes/.test(t[0])]]);
expect("payment defer", ["do you take credit cards?"], t => [["defer", /payment methods or financing/.test(t[0])]]);
expect("license defer", ["are you licensed and insured?"], t => [["defer", /license or insurance/.test(t[0])]]);
expect("brand defer", ["what brand of PPF do you use?"], t => [["defer", /don't see the brands of ceramic coating or PPF/.test(t[0])]]);
expect("avail defer", ["can you take my car today?"], t => [["defer", /live calendar/.test(t[0])]]);
expect("ppf removal", ["can you remove my old ppf?"], t => [["range", /\$500 to \$3,500/.test(t[0])]]);
expect("laws", ["what are the tint laws in florida?"], t => [["28", /28%/.test(t[0])]]);
expect("lead flow", [Q[0], "yes", "Maria", "239-555-0123"], (t, l) => [["lead", !!l[3]], ["name", l[3] && l[3].name === "Maria"], ["phone", l[3] && l[3].phone === "(239) 555-0123"], ["interest", l[3] && /Ceramic/.test(l[3].interest)], ["demo only", /nothing was sent to anyone/.test(t[3])]]);
expect("lead one msg", [Q[2], "yes get my quote", "my name is Joe and my number is 2395550199"], (t, l) => [["lead", !!l[2]]]);
expect("lead decline", [Q[0], "yes", "no thanks"], t => [["declined", /no pressure/i.test(t[2])]]);
expect("unknown", ["asdf qwerty"], t => [["fallback", /rather not guess/.test(t[0])]]);
expect("no invented claims", Q, t => [["no or-its-free", !/or it's free|or we redo|free redo/i.test(t.join(" "))], ["no 24/7", !/24\/7/.test(t.join(" "))], ["no xpel/ceramic pro", !/xpel|ceramic pro|suntek/i.test(t.join(" "))]]);
console.log(fail ? fail + " FAILED" : "ALL PASSED"); process.exit(fail ? 1 : 0);
