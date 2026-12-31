// 실행: node test.js
const assert = require("assert");
const { filterTerms, checkTerms } = require("./app.js");

const base = { definition: "정의", analogy: "비유" };
const sample = [
  { ...base, id: "fk", part: "DB 기초", term: "외래키", en: "Foreign Key" },
  { ...base, id: "rls", part: "Supabase", term: "RLS", en: "Row Level Security", related: ["fk"] },
  { ...base, id: "commit", part: "Git", term: "커밋", en: "Commit" },
];

assert.deepStrictEqual(filterTerms(sample, "Supabase", "").map(t => t.id), ["rls"]);
assert.deepStrictEqual(filterTerms(sample, "전체", " RLS ").map(t => t.id), ["rls"]);
assert.deepStrictEqual(filterTerms(sample, "전체", "foreign").map(t => t.id), ["fk"]);
assert.strictEqual(filterTerms(sample, "전체", "").length, 3);
assert.strictEqual(filterTerms(sample, "Git", "외래").length, 0);

assert.deepStrictEqual(checkTerms(sample), []);
const broken = [...sample, { ...base, id: "fk", part: "Git", term: "중복", related: ["없음"] }];
assert.strictEqual(checkTerms(broken).length, 2);
assert.strictEqual(checkTerms([{ id: "x", part: "Git", term: "빈칸" }]).length, 2); // definition, analogy 없음

// 실제 데이터 검사
global.window = {};
require("./terms.js");
assert.deepStrictEqual(checkTerms(window.TERMS), []);
console.log("통과: 용어", window.TERMS.length, "개");
