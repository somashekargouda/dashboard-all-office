
import React from 'react'

export default function KpiCards({ kpis }) {
  const items = [
    { label: 'Total Records', value: kpis.total },
    { label: 'Collected: Yes', value: kpis.yes },
    { label: 'Collected: No', value: kpis.no },
    { label: 'Collected: Unknown', value: kpis.unknown },
  ]
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map((it) => (
        <div key={it.label} className="card card-pad">
          <div className="text-sm text-gray-500">{it.label}</div>
          <div className="mt-1 text-2xl font-semibold">{it.value}</div>
        </div>
      ))}
    </div>
  )
}
