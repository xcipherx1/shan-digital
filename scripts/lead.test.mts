// Self-check for the lead schemas: node --experimental-strip-types scripts/lead.test.mts
import assert from "node:assert/strict";
import { leadSchema, leadEmail } from "../src/lib/validation.ts";

const ok = (x: object) => leadSchema.parse(x);
const bad = (x: object) => assert.equal(leadSchema.safeParse(x).success, false, JSON.stringify(x));
const check = { type: "check", trade: "Roofer", town: "Bath", score: 45, gaps: ["Slow on phones"] };

assert.equal(leadEmail(ok({ ...check, contact: "a@b.co" })), "a@b.co");
assert.equal(leadEmail(ok({ ...check, contact: "07700 900123" })), undefined);
ok({ ...check, contact: "+44 7700 900123", business: "" });
bad({ ...check, contact: "hello" });
bad({ ...check, contact: "a@b.co", score: 145 });
bad({ ...check, contact: "a@b.co", company: "bot" });
assert.equal(leadEmail(ok({ type: "callback", phone: "07700 900123", when: "Tomorrow morning", about: "Local SEO" })), undefined);
bad({ type: "callback", phone: "12", when: "Tomorrow morning" });
console.log("lead schemas ok");
