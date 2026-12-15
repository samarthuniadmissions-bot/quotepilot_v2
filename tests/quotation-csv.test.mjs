import test from "node:test";
import assert from "node:assert/strict";
import { parseQuotationCsv, compareSupplierQuotes } from "../lib/quotation-csv.mjs";

test("parses quoted item names and calculates tax and freight", () => {
  const rows = parseQuotationCsv([
    "supplier,item,quantity,unit_price,tax_percent,freight",
    'Alpha,"Cable, copper",2,100,18,20',
    "Beta,Cable,2,110,18,0",
  ].join("\n"));
  assert.equal(rows[0].lineTotal, 256);
  assert.equal(rows[1].lineTotal, 259.6);
});

test("ranks supplier totals and identifies missing items", () => {
  const rows = parseQuotationCsv([
    "supplier,item,quantity,unit_price",
    "Alpha,Cable,2,100",
    "Alpha,Switch,1,50",
    "Beta,Cable,2,90",
  ].join("\n"));
  const result = compareSupplierQuotes(rows);
  assert.equal(result[0].supplier, "Beta");
  assert.deepEqual(result[0].missingItems, ["switch"]);
});

test("rejects missing columns, invalid quantities and a single supplier", () => {
  assert.throws(() => parseQuotationCsv("supplier,item\nA,Cable"), /Missing required columns/);
  assert.throws(() => parseQuotationCsv("supplier,item,quantity,unit_price\nA,Cable,0,5\nB,Cable,1,5"), /greater than zero/);
  assert.throws(() => parseQuotationCsv("supplier,item,quantity,unit_price\nA,Cable,1,5"), /at least two/);
});
