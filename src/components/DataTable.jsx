
import React, { useMemo, useState } from 'react'

export default function DataTable({ rows }) {
  const [page, setPage] = useState(1)
  const pageSize = 20

  const pages = Math.max(1, Math.ceil(rows.length / pageSize))
  const pageRows = useMemo(() => {
    const start = (page - 1) * pageSize
    return rows.slice(start, start + pageSize)
  }, [rows, page])

  return (
    <div className="card card-pad">
      <div className="h2 mb-2">Records ({rows.length})</div>
      <div className="overflow-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 sticky top-0">
            <tr>
              <th className="text-left p-2">GSTIN</th>
              <th className="text-left p-2">Trade Name</th>
              <th className="text-left p-2">Office</th>
              <th className="text-left p-2">Collected?</th>
              <th className="text-left p-2">Sheet</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((r, i) => (
              <tr key={r.GSTIN + i} className="odd:bg-white even:bg-gray-50">
                <td className="p-2 font-mono">{r.GSTIN}</td>
                <td className="p-2">{r.TRADE_NAME}</td>
                <td className="p-2">{r.ALLOTED_OFFICE}</td>
                <td className="p-2">{r.EXPECTED_REVENUE_COLLECTED || 'None'}</td>
                <td className="p-2">{r.SHEET_NAME}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-4">
        <button onClick={()=>setPage(p => Math.max(1, p-1))}
                className="px-3 py-1 rounded-lg border border-gray-300">
          Prev
        </button>
        <div className="text-sm">Page {page} / {pages}</div>
        <button onClick={()=>setPage(p => Math.min(pages, p+1))}
                className="px-3 py-1 rounded-lg border border-gray-300">
          Next
        </button>
      </div>
    </div>
  )
}
