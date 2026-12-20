import QuotePilot from "../../../quote-pilot";

export function generateStaticParams() {
  return [{ id: "demo" }];
}

export default function AnalysisPage() {
  return <QuotePilot />;
}
