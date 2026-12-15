export type QuoteRow = {
  supplier: string;
  item: string;
  quantity: number;
  unitPrice: number;
  taxPercent: number;
  freight: number;
  lineTotal: number;
};

export type SupplierSummary = {
  supplier: string;
  total: number;
  itemCount: number;
  missingItems: string[];
};

function parseCsvLine(line: string): string[] {
  const values: string[] = [];
  let value = "";
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"') {
      if (quoted && line[i + 1] === '"') {
        value += '"';
        i += 1;
      } else {
        quoted = !quoted;
      }
    } else if (char === "," && !quoted) {
      values.push(value.trim());
      value = "";
    } else {
      value += char;
    }
  }
  if (quoted) throw new Error("CSV contains an unclosed quoted field.");
  values.push(value.trim());
  return values;
}

export function parseQuotationCsv(source: string): QuoteRow[] {
  const lines = source.replace(/^\uFEFF/, "").split(/\r?\n/).filter((line) => line.trim());
  if (lines.length < 2) throw new Error("Add a CSV header and at least one quotation row.");
  const headers = parseCsvLine(lines[0]).map((header) => header.toLowerCase().replace(/[\s-]+/g, "_"));
  const required = ["supplier", "item", "quantity", "unit_price"];
  const missing = required.filter((header) => !headers.includes(header));
  if (missing.length) throw new Error(`Missing required columns: ${missing.join(", ")}.`);
  const index = (name: string) => headers.indexOf(name);
  const number = (cells: string[], name: string, fallback = 0) => {
    const column = index(name);
    if (column < 0 || !cells[column]) return fallback;
    const parsed = Number(cells[column].replace(/[₹$€£,\s]/g, "").replace(/%$/, ""));
    if (!Number.isFinite(parsed) || parsed < 0) throw new Error(`Invalid ${name} value on CSV row ${rowNumber}.`);
    return parsed;
  };
  const rows: QuoteRow[] = [];
  for (let rowNumber = 2; rowNumber <= lines.length; rowNumber += 1) {
    const cells = parseCsvLine(lines[rowNumber - 1]);
    const supplier = cells[index("supplier")]?.trim();
    const item = cells[index("item")]?.trim();
    if (!supplier || !item) throw new Error(`Supplier and item are required on CSV row ${rowNumber}.`);
    const quantity = number(cells, "quantity");
    const unitPrice = number(cells, "unit_price");
    const taxPercent = number(cells, "tax_percent");
    const freight = number(cells, "freight");
    if (quantity <= 0) throw new Error(`Quantity must be greater than zero on CSV row ${rowNumber}.`);
    const subtotal = quantity * unitPrice;
    rows.push({ supplier, item, quantity, unitPrice, taxPercent, freight, lineTotal: subtotal + subtotal * taxPercent / 100 + freight });
  }
  if (new Set(rows.map((row) => row.supplier)).size < 2) throw new Error("Add quotations from at least two different suppliers to compare.");
  return rows;
}

export function compareSupplierQuotes(rows: QuoteRow[]): SupplierSummary[] {
  const allItems = [...new Set(rows.map((row) => row.item.trim().toLowerCase()))];
  const suppliers = [...new Set(rows.map((row) => row.supplier))];
  return suppliers.map((supplier) => {
    const ownRows = rows.filter((row) => row.supplier === supplier);
    const ownItems = new Set(ownRows.map((row) => row.item.trim().toLowerCase()));
    return {
      supplier,
      total: ownRows.reduce((sum, row) => sum + row.lineTotal, 0),
      itemCount: ownRows.length,
      missingItems: allItems.filter((item) => !ownItems.has(item)),
    };
  }).sort((a, b) => a.total - b.total);
}
