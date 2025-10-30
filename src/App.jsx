
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loadData, selectOffices, selectFilters, setOffice, setCollected, setSearch, resetFilters, selectFilteredRows, selectKpis, selectOfficeCounts } from './features/data/dataSlice.js'
import KpiCards from './components/KpiCards.jsx'
import Filters from './components/Filters.jsx'
import Charts from './components/Charts.jsx'
import DataTable from './components/DataTable.jsx'

export default function App() {
  const dispatch = useDispatch()
  const status = useSelector(s => s.data.status)
  const error = useSelector(s => s.data.error)
  const offices = useSelector(selectOffices)
  const filters = useSelector(selectFilters)
  const rows = useSelector(selectFilteredRows)
  const kpis = useSelector(selectKpis)
  const officeCounts = useSelector(selectOfficeCounts)

  useEffect(() => { dispatch(loadData()) }, [dispatch])

  return (
    <div className="container py-6 space-y-4">
      <div className="h1">SEC-65 Dashboard</div>

      <Filters
        offices={offices}
        filters={filters}
        onOffice={(v)=>dispatch(setOffice(v))}
        onCollected={(v)=>dispatch(setCollected(v))}
        onSearch={(v)=>dispatch(setSearch(v))}
        onReset={()=>dispatch(resetFilters())}
      />

      {status === 'loading' && <div className="card card-pad">Loading...</div>}
      {status === 'failed' && <div className="card card-pad text-red-600">Error: {error}</div>}
      {status === 'succeeded' && (
        <>
          <KpiCards kpis={kpis} />
          <Charts officeCounts={officeCounts} kpis={kpis} />
          <DataTable rows={rows} />
        </>
      )}
    </div>
  )
}
