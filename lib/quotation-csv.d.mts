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
export function parseQuotationCsv(source: string): QuoteRow[];
export function compareSupplierQuotes(rows: QuoteRow[]): SupplierSummary[];
