import { useMemo, useState } from 'react'
import './App.css'

const parkingLots = ['Central Parking', 'North Lot', 'Airport Parking']

const initialSlots = Array.from({ length: 12 }, (_, index) => ({
  id: `A-${String(index + 1).padStart(2, '0')}`,
  status: [2, 5, 8].includes(index) ? 'OCCUPIED' : 'AVAILABLE',
}))

const initialSessions = [
  { ticket: 'PF-2026-1042', plate: 'KDA 104A', type: 'SUV', slot: 'A-03', entry: '16 Dec 2026, 08:42', status: 'ACTIVE', lot: 'Central Parking' },
  { ticket: 'PF-2026-1041', plate: 'KCB 821B', type: 'Sedan', slot: 'A-06', entry: '16 Dec 2026, 08:18', status: 'ACTIVE', lot: 'Central Parking' },
  { ticket: 'PF-2026-1039', plate: 'KDG 553C', type: 'Motorcycle', slot: 'A-09', entry: '16 Dec 2026, 07:55', status: 'ACTIVE', lot: 'Central Parking' },
]

const reportSeed = [
  { ticket: 'PF-2026-1042', plate: 'KDA 104A', type: 'SUV', lot: 'Central Parking', entry: '2026-12-16', status: 'Active' },
  { ticket: 'PF-2026-1041', plate: 'KCB 821B', type: 'Sedan', lot: 'Central Parking', entry: '2026-12-16', status: 'Active' },
  { ticket: 'PF-2026-1039', plate: 'KDG 553C', type: 'Motorcycle', lot: 'Central Parking', entry: '2026-12-16', status: 'Active' },
  { ticket: 'PF-2026-1035', plate: 'KDL 220D', type: 'Van', lot: 'North Lot', entry: '2026-12-15', status: 'Completed' },
  { ticket: 'PF-2026-1031', plate: 'KAZ 991E', type: 'Sedan', lot: 'Airport Parking', entry: '2026-12-14', status: 'Completed' },
]

function Icon({ name, size = 20 }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    car: <><path d="M5 17h14l-1.5-6.5A2 2 0 0 0 15.5 9H8.5a2 2 0 0 0-2 1.5L5 17Z"/><path d="M7 17v2M17 17v2M3 17h18"/><circle cx="8" cy="17" r="1.5"/><circle cx="16" cy="17" r="1.5"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>,
    logout: <><path d="M10 5H5v14h5M14 8l4 4-4 4M8 12h10"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    camera: <><path d="M4 7h3l2-3h6l2 3h3v12H4Z"/><circle cx="12" cy="13" r="3"/></>,
    download: <><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function Login({ onLogin }) {
  const [identity, setIdentity] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('Attendant')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    if (!identity.trim() || !password) {
      setError('Please enter your email or phone number and password.')
      return
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phonePattern = /^\+?[0-9\s()-]{7,20}$/
    if (!emailPattern.test(identity.trim()) && !phonePattern.test(identity.trim())) {
      setError('Enter a valid email address or phone number.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    onLogin({ name: role === 'Owner' ? 'David Mwangi' : role === 'Manager' ? 'Sarah Kimani' : role === 'Cashier' ? 'James Otieno' : 'Grace Njeri', role })
  }

  return (
    <main className="login-page">
      <section className="login-brand">
        <div className="brand-lockup"><div className="brand-mark"><Icon name="car" size={25}/></div><strong>Park<span>Flow</span></strong></div>
        <div className="brand-copy"><span className="eyebrow">SMART PARKING SYSTEM</span><h1>Parking operations,<br/>made simple.</h1><p>Manage vehicles, sessions and parking performance from one place.</p></div>
        <div className="login-decor" aria-hidden="true"><div/><div/><div/></div>
      </section>
      <section className="login-panel">
        <form className="login-card" onSubmit={submit} noValidate>
          <div className="login-heading"><span className="mobile-brand">ParkFlow</span><h2>Welcome back</h2><p>Sign in to continue to your workspace</p></div>
          {error && <div className="form-error" role="alert">{error}</div>}
          <label>Email or phone number<input type="text" autoComplete="username" value={identity} onChange={e => setIdentity(e.target.value)} placeholder="attendant@parkflow.co" /></label>
          <label>Password
            <div className="password-field"><input type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" /><button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(v => !v)}>{showPassword ? 'Hide' : 'Show'}</button></div>
          </label>
          <label>Role
            <select value={role} onChange={e => setRole(e.target.value)}><option>Owner</option><option>Manager</option><option>Attendant</option><option>Cashier</option></select>
          </label>
          <button className="primary-button login-button" type="submit">Sign in <span>→</span></button>
        </form>
      </section>
    </main>
  )
}

function Sidebar({ page, setPage, user, onLogout }) {
  const items = [
    ['dashboard', 'grid', 'Dashboard'],
    ['entry', 'plus', 'Vehicle Entry'],
    ['sessions', 'clock', 'Active Sessions'],
    ['reports', 'chart', 'Reports'],
  ]
  const allowed = user.role === 'Owner' || user.role === 'Manager'
    ? items
    : user.role === 'Attendant'
      ? items.filter(item => item[0] !== 'reports')
      : items.filter(item => item[0] !== 'entry')
  return (
    <aside className="sidebar">
      <div className="brand-lockup sidebar-brand"><div className="brand-mark"><Icon name="car" size={22}/></div><strong>Park<span>Flow</span></strong></div>
      <nav aria-label="Main navigation">{allowed.map(([key, icon, label]) => <button key={key} className={page === key ? 'active' : ''} onClick={() => setPage(key)}><Icon name={icon}/><span>{label}</span></button>)}</nav>
      <button className="logout-button" onClick={onLogout}><Icon name="logout"/><span>Log out</span></button>
    </aside>
  )
}

function Header({ title, user, onLogout }) {
  return <header className="topbar"><div><p className="breadcrumb">Central Parking <span>/</span> {title}</p><h1>{title}</h1></div><div className="profile"><div className="avatar">{user.name.split(' ').map(n => n[0]).join('')}</div><div><strong>{user.name}</strong><span>{user.role}</span></div><button className="mobile-logout" type="button" onClick={onLogout} aria-label="Log out"><Icon name="logout" size={18}/></button></div></header>
}

function Dashboard({ slots, setPage, sessions, onSelectSlot }) {
  const [filter, setFilter] = useState('ALL')
  const filteredSlots = slots.filter(slot => filter === 'ALL' || slot.status === filter)
  const occupied = slots.filter(slot => slot.status === 'OCCUPIED').length
  return (
    <div className="page-content">
      <section className="stats-grid">
        <article className="stat-card"><div className="stat-icon blue"><Icon name="grid"/></div><div><span>Total spaces</span><strong>{slots.length}</strong></div></article>
        <article className="stat-card"><div className="stat-icon green"><Icon name="car"/></div><div><span>Available</span><strong>{slots.length - occupied}</strong></div></article>
        <article className="stat-card"><div className="stat-icon amber"><Icon name="clock"/></div><div><span>Occupied</span><strong>{occupied}</strong></div></article>
        <article className="stat-card"><div className="stat-icon violet"><Icon name="chart"/></div><div><span>Active sessions</span><strong>{sessions.length}</strong></div></article>
      </section>
      <section className="panel slots-panel">
        <div className="panel-heading"><div><h2>Parking slots</h2><p>Central Parking</p></div><div className="filter-tabs">{['ALL','AVAILABLE','OCCUPIED'].map(value => <button key={value} className={filter === value ? 'active' : ''} onClick={() => setFilter(value)}>{value}</button>)}</div></div>
        <div className="slot-grid">{filteredSlots.map(slot => <button key={slot.id} className={`parking-slot ${slot.status.toLowerCase()}`} disabled={slot.status === 'OCCUPIED'} onClick={() => { onSelectSlot(slot.id); setPage('entry') }}><span className="slot-label">{slot.id}</span><div className="slot-illustration"><Icon name="car" size={29}/></div><span className="slot-status">{slot.status}</span></button>)}</div>
        {filteredSlots.length === 0 && <div className="empty-state">No parking slots match this filter.</div>}
      </section>
    </div>
  )
}

function Entry({ slots, sessions, setSessions, setSlots, setPage, selectedSlot }) {
  const [form, setForm] = useState({ plate: '', type: 'Sedan', phone: '', slot: selectedSlot || '' })
  const [photo, setPhoto] = useState(null)
  const [errors, setErrors] = useState({})
  const [ticket, setTicket] = useState(null)
  const available = slots.filter(slot => slot.status === 'AVAILABLE')

  function update(field, value) { setForm(current => ({ ...current, [field]: value })) }
  function handlePhoto(event) {
    const file = event.target.files?.[0]
    if (file) setPhoto({ name: file.name, url: URL.createObjectURL(file) })
  }
  function submit(event) {
    event.preventDefault()
    const nextErrors = {}
    const normalizedPlate = form.plate.trim().toUpperCase()
    if (!normalizedPlate) nextErrors.plate = 'Vehicle registration number is required.'
    else if (sessions.some(session => session.plate.replace(/[^A-Z0-9]/gi, '') === normalizedPlate.replace(/[^A-Z0-9]/gi, ''))) nextErrors.plate = 'This vehicle already has an active session.'
    if (form.phone.trim() && !/^\+?[0-9\s()-]{7,20}$/.test(form.phone.trim())) nextErrors.phone = 'Enter a valid phone number.'
    if (!form.slot) nextErrors.slot = 'Please select an available parking slot.'
    else if (!slots.some(slot => slot.id === form.slot && slot.status === 'AVAILABLE')) nextErrors.slot = 'This parking slot is no longer available.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    const now = new Date()
    const generated = `PF-${now.getFullYear()}-${String(1043 + sessions.length - 3).padStart(4, '0')}`
    const entry = now.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    setSessions(current => [...current, { ticket: generated, plate: normalizedPlate, type: form.type, slot: form.slot, entry, status: 'ACTIVE', lot: 'Central Parking', phone: form.phone }])
    setSlots(current => current.map(slot => slot.id === form.slot ? { ...slot, status: 'OCCUPIED' } : slot))
    setTicket({ ticket: generated, plate: normalizedPlate, slot: form.slot })
  }
  return (
    <div className="page-content entry-layout">
      <form className="panel entry-form" onSubmit={submit} noValidate>
        <div className="panel-heading"><div><h2>Register vehicle</h2><p>Enter the vehicle and parking details</p></div></div>
        <div className="form-grid">
          <label className="field">Vehicle registration number<input className={errors.plate ? 'invalid' : ''} value={form.plate} onChange={e => update('plate', e.target.value)} placeholder="e.g. KDA 234A"/>{errors.plate && <span className="field-error">{errors.plate}</span>}</label>
          <label className="field">Vehicle type<select value={form.type} onChange={e => update('type', e.target.value)}><option>Sedan</option><option>SUV</option><option>Van</option><option>Motorcycle</option><option>Truck</option></select></label>
          <label className="field">Customer phone <small>(optional)</small><input value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+254 700 000 000"/>{errors.phone && <span className="field-error">{errors.phone}</span>}</label>
        </div>
        <fieldset className="slot-picker"><legend>Available parking slot</legend>{available.map(slot => <label key={slot.id} className={form.slot === slot.id ? 'selected' : ''}><input type="radio" name="slot" value={slot.id} checked={form.slot === slot.id} onChange={e => update('slot', e.target.value)} /><span>{slot.id}</span></label>)}{errors.slot && <span className="field-error">{errors.slot}</span>}</fieldset>
        <div className="photo-section"><label className="photo-upload"><input type="file" accept="image/*" capture="environment" onChange={handlePhoto}/><Icon name="camera" size={22}/><span>{photo ? 'Change vehicle photo' : 'Add vehicle photo'}</span><small>JPEG or PNG</small></label>{photo && <div className="photo-preview"><img src={photo.url} alt="Vehicle preview"/><button type="button" onClick={() => setPhoto(null)}>Remove</button></div>}</div>
        <div className="form-actions"><button type="button" className="secondary-button" onClick={() => setPage('dashboard')}>Cancel</button><button type="submit" className="primary-button">Register vehicle</button></div>
      </form>
      {ticket && <aside className="ticket-card"><div className="ticket-success"><span>✓</span><h3>Vehicle registered</h3><p>The entry ticket was created successfully.</p></div><div className="ticket-details"><span>Ticket reference</span><strong>{ticket.ticket}</strong><span>Vehicle</span><strong>{ticket.plate}</strong><span>Parking slot</span><strong>{ticket.slot}</strong></div><button className="primary-button" onClick={() => setPage('sessions')}>View active sessions</button></aside>}
    </div>
  )
}

function Sessions({ sessions }) {
  const [search, setSearch] = useState('')
  const filtered = sessions.filter(session => session.plate.toLowerCase().includes(search.trim().toLowerCase()) || session.ticket.toLowerCase().includes(search.trim().toLowerCase()))
  return (
    <div className="page-content">
      <section className="panel sessions-panel">
        <div className="panel-heading"><div><h2>Active parking sessions</h2><p>{sessions.length} vehicles currently parked</p></div><div className="search-box"><Icon name="search" size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search vehicle number"/></div></div>
        <div className="table-wrap"><table><thead><tr><th>Ticket / Session</th><th>Vehicle</th><th>Slot</th><th>Entry date & time</th><th>Status</th></tr></thead><tbody>{filtered.map(session => <tr key={session.ticket}><td><strong>{session.ticket}</strong></td><td><div className="vehicle-cell"><span className="vehicle-icon"><Icon name="car" size={18}/></span><div><strong>{session.plate}</strong><small>{session.type}</small></div></div></td><td><span className="slot-code">{session.slot}</span></td><td>{session.entry}</td><td><span className="status-pill"><i/>Active</span></td></tr>)}</tbody></table></div>
        {filtered.length === 0 && <div className="empty-state"><Icon name="clock" size={28}/><h3>No sessions found</h3><p>{search ? 'Try a different vehicle number or ticket reference.' : 'No vehicles are currently parked.'}</p></div>}
      </section>
    </div>
  )
}

function Reports({ sessions, slots }) {
  const [lot, setLot] = useState('All parking lots')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [search, setSearch] = useState('')
  const records = useMemo(() => {
    const combined = [...reportSeed]
    sessions.forEach(session => {
      if (!combined.some(record => record.ticket === session.ticket)) combined.unshift({ ticket: session.ticket, plate: session.plate, type: session.type, lot: session.lot, entry: new Date().toISOString().slice(0, 10), status: 'Active' })
    })
    return combined
  }, [sessions])
  const filtered = records.filter(record => (lot === 'All parking lots' || record.lot === lot) && (!from || record.entry >= from) && (!to || record.entry <= to) && (!search || `${record.ticket} ${record.plate}`.toLowerCase().includes(search.toLowerCase())))
  const occupied = slots.filter(slot => slot.status === 'OCCUPIED').length
  const active = sessions.length
  function exportCsv() {
    const header = ['Ticket','Vehicle','Type','Parking lot','Entry date','Status']
    const rows = filtered.map(r => [r.ticket,r.plate,r.type,r.lot,r.entry,r.status])
    const csv = [header,...rows].map(row => row.map(value => `"${String(value).replaceAll('"','""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'parkflow-report.csv'
    link.click()
    URL.revokeObjectURL(url)
  }
  return (
    <div className="page-content">
      <section className="report-filters"><label>From<input type="date" value={from} onChange={e => setFrom(e.target.value)}/></label><label>To<input type="date" value={to} onChange={e => setTo(e.target.value)}/></label><label>Parking lot<select value={lot} onChange={e => setLot(e.target.value)}><option>All parking lots</option>{parkingLots.map(item => <option key={item}>{item}</option>)}</select></label></section>
      <section className="stats-grid reports-stats">
        <article className="stat-card"><div><span>Total sessions</span><strong>{records.length}</strong></div></article>
        <article className="stat-card"><div><span>Active sessions</span><strong>{active}</strong></div></article>
        <article className="stat-card"><div><span>Available spaces</span><strong>{slots.length - occupied}</strong></div></article>
        <article className="stat-card"><div><span>Occupied spaces</span><strong>{occupied}</strong></div></article>
        <article className="stat-card"><div><span>Occupancy</span><strong>{Math.round(occupied / slots.length * 100)}%</strong></div></article>
      </section>
      <section className="panel report-table"><div className="panel-heading"><div><h2>Session report</h2><p>{filtered.length} records found</p></div><div className="report-actions"><div className="search-box"><Icon name="search" size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search"/></div><button className="secondary-button export-button" onClick={exportCsv}><Icon name="download" size={18}/> Export CSV</button></div></div>
        <div className="table-wrap"><table><thead><tr><th>Ticket</th><th>Vehicle</th><th>Type</th><th>Parking lot</th><th>Entry date</th><th>Status</th></tr></thead><tbody>{filtered.map(record => <tr key={record.ticket}><td><strong>{record.ticket}</strong></td><td>{record.plate}</td><td>{record.type}</td><td>{record.lot}</td><td>{record.entry}</td><td><span className={`status-pill ${record.status.toLowerCase() === 'completed' ? 'completed' : ''}`}><i/>{record.status}</span></td></tr>)}</tbody></table></div>
        {filtered.length === 0 && <div className="empty-state"><h3>No records found</h3><p>No report records match the selected filters.</p></div>}
      </section>
    </div>
  )
}

export default function App() {
  const [user, setUser] = useState(null)
  const [page, setPage] = useState('dashboard')
  const [slots, setSlots] = useState(initialSlots)
  const [sessions, setSessions] = useState(initialSessions)
  const [selectedSlot, setSelectedSlot] = useState('')
  function navigateTo(nextPage) {
    if (nextPage !== 'entry') setSelectedSlot('')
    setPage(nextPage)
  }
  function logout() {
    setSelectedSlot('')
    setPage('dashboard')
    setUser(null)
  }
  if (!user) return <Login onLogin={setUser}/>
  const titles = { dashboard: 'Dashboard', entry: 'Vehicle Entry', sessions: 'Active Sessions', reports: 'Reports' }
  return (
    <div className="app-shell">
      <Sidebar page={page} setPage={navigateTo} user={user} onLogout={logout}/>
      <main className="main-area"><Header title={titles[page]} user={user} onLogout={logout}/>{page === 'dashboard' && <Dashboard slots={slots} setPage={navigateTo} sessions={sessions} onSelectSlot={setSelectedSlot}/>} {page === 'entry' && <Entry slots={slots} sessions={sessions} setSessions={setSessions} setSlots={setSlots} setPage={navigateTo} selectedSlot={selectedSlot}/>} {page === 'sessions' && <Sessions sessions={sessions}/>} {page === 'reports' && <Reports sessions={sessions} slots={slots}/>}</main>
    </div>
  )
}
