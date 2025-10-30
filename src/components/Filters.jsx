
import React from 'react'

export default function Filters({ offices, filters, onOffice, onCollected, onSearch, onReset }) {
  return (
    <div className="card card-pad flex flex-col md:flex-row gap-3 items-stretch md:items-end">
      <div className="flex-1">
        <label className="block text-sm text-gray-600 mb-1">Search (GSTIN / Trade Name)</label>
        <input value={filters.search} onChange={e=>onSearch(e.target.value)}
               placeholder="e.g. 29ABCDE1234F1Z5 or ZUNO"
               className="w-full rounded-xl border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"/>
      </div>
      <div>
        <label className="block text-sm text-gray-600 mb-1">Office</label>
        <select value={filters.office} onChange={e=>onOffice(e.target.value)}
                className="rounded-xl border border-gray-300 px-3 py-2">
          {offices.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm text-gray-600 mb-1">Collected</label>
        <select value={filters.collected} onChange={e=>onCollected(e.target.value)}
                className="rounded-xl border border-gray-300 px-3 py-2">
          {['All','Yes','No','None'].map(v => <option key={v} value={v}>{v}</option>)}
        </select>
      </div>
      <button onClick={onReset}
              className="rounded-xl px-4 py-2 bg-gray-900 text-white hover:opacity-90">
        Reset
      </button>
    </div>
  )
}
