export default function ErpDownloads({ construction = false }: { construction?: boolean }) {
  return (
    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 font-semibold text-violet underline underline-offset-4">
      <a href="/downloads/vaslix-erp-quote-comparison.xlsx" download>
        Compare two ERP quotes in Excel ↓
      </a>
      {construction && (
        <a href="/downloads/vaslix-construction-erp-demo-checklist.txt" download>
          Download the site demo checklist (TXT) ↓
        </a>
      )}
    </div>
  );
}
