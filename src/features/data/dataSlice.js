
import { createAsyncThunk, createSlice, createSelector } from '@reduxjs/toolkit'

const initialState = {
  rows: [],
  status: 'idle',
  error: null,
  filters: {
    office: 'All',
    collected: 'All',
    search: '',
  },
}

export const loadData = createAsyncThunk('data/load', async () => {
  const res = await fetch('/sec65.json')
  if (!res.ok) throw new Error('Failed to load dataset')
  return res.json()
})

const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    setOffice(state, action) { state.filters.office = action.payload },
    setCollected(state, action) { state.filters.collected = action.payload },
    setSearch(state, action) { state.filters.search = action.payload },
    resetFilters(state) { state.filters = initialState.filters },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadData.pending, (state) => { state.status = 'loading' })
      .addCase(loadData.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.rows = action.payload
      })
      .addCase(loadData.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  }
})

export const { setOffice, setCollected, setSearch, resetFilters } = dataSlice.actions
export default dataSlice.reducer

export const selectRows = (state) => state.data.rows
export const selectFilters = (state) => state.data.filters

export const selectOffices = createSelector([selectRows], (rows) => {
  const set = new Set()
  rows.forEach(r => { if (r.ALLOTED_OFFICE) set.add(String(r.ALLOTED_OFFICE)) })
  return ['All', ...Array.from(set).sort()]
})

export const selectFilteredRows = createSelector([selectRows, selectFilters], (rows, f) => {
  return rows.filter(r => {
    const officeOk = f.office === 'All' || String(r.ALLOTED_OFFICE) === f.office
    const collOk = f.collected === 'All' || (r.EXPECTED_REVENUE_COLLECTED || 'None') === f.collected
    const q = f.search.trim().toLowerCase()
    const searchOk = !q || (
      String(r.GSTIN || '').toLowerCase().includes(q) ||
      String(r.TRADE_NAME || '').toLowerCase().includes(q)
    )
    return officeOk && collOk && searchOk
  })
})

export const selectKpis = createSelector([selectFilteredRows], (rows) => {
  const total = rows.length
  const yes = rows.filter(r => r.EXPECTED_REVENUE_COLLECTED === 'Yes').length
  const no = rows.filter(r => r.EXPECTED_REVENUE_COLLECTED === 'No').length
  const unknown = total - yes - no
  return { total, yes, no, unknown }
})

export const selectOfficeCounts = createSelector([selectFilteredRows], (rows) => {
  const counts = {}
  rows.forEach(r => {
    const o = String(r.ALLOTED_OFFICE || 'Unknown')
    counts[o] = (counts[o] || 0) + 1
  })
  return Object.entries(counts).map(([name, value]) => ({ name, value })).sort((a,b)=>b.value-a.value)
})

