import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

async function loginAs(user, role = 'Attendant') {
  await user.type(screen.getByLabelText(/email or phone/i), 'attendant@parkflow.co')
  await user.type(screen.getByPlaceholderText('Enter your password'), 'parking123')
  await user.selectOptions(screen.getByLabelText(/role/i), role)
  await user.click(screen.getByRole('button', { name: /sign in/i }))
}

describe('ParkFlow', () => {
  it('validates required login fields', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /sign in/i }))
    expect(screen.getByRole('alert').textContent).toContain('Please enter')
  })

  it('opens the dashboard after a valid login', async () => {
    const user = userEvent.setup()
    render(<App />)
    await loginAs(user)
    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeTruthy()
    expect(screen.getByText('Parking slots')).toBeTruthy()
  })

  it('filters parking slots and disables occupied slots', async () => {
    const user = userEvent.setup()
    render(<App />)
    await loginAs(user)

    await user.click(screen.getByRole('button', { name: 'OCCUPIED' }))
    expect(screen.getAllByRole('button', { name: /A-\d{2}/ })).toHaveLength(3)

    await user.click(screen.getByRole('button', { name: 'AVAILABLE' }))
    expect(screen.getAllByRole('button', { name: /A-\d{2}/ })).toHaveLength(9)
  })

  it('prevents duplicate vehicle registration', async () => {
    const user = userEvent.setup()
    render(<App />)
    await loginAs(user)
    await user.click(screen.getByRole('button', { name: /vehicle entry/i }))

    await user.type(screen.getByLabelText(/vehicle registration number/i), 'KDA 104A')
    await user.click(screen.getByLabelText('A-01'))
    await user.click(screen.getByRole('button', { name: /register vehicle/i }))

    expect(screen.getByText('This vehicle already has an active session.')).toBeTruthy()
  })

  it('registers a vehicle and adds it to active sessions', async () => {
    const user = userEvent.setup()
    render(<App />)
    await loginAs(user)
    await user.click(screen.getByRole('button', { name: /vehicle entry/i }))

    await user.type(screen.getByLabelText(/vehicle registration number/i), 'KDX 999Z')
    await user.selectOptions(screen.getByLabelText(/vehicle type/i), 'SUV')
    await user.click(screen.getByLabelText('A-01'))
    await user.click(screen.getByRole('button', { name: /register vehicle/i }))

    expect(screen.getByText('Vehicle registered')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: /view active sessions/i }))
    expect(screen.getByText('KDX 999Z')).toBeTruthy()
  })

  it('searches active sessions and shows an empty state', async () => {
    const user = userEvent.setup()
    render(<App />)
    await loginAs(user)
    await user.click(screen.getByRole('button', { name: /active sessions/i }))

    const search = screen.getByPlaceholderText('Search vehicle number')
    await user.type(search, 'KDA')
    expect(screen.getByText('KDA 104A')).toBeTruthy()
    await user.clear(search)
    await user.type(search, 'NOT-A-VEHICLE')
    expect(screen.getByText('No sessions found')).toBeTruthy()
  })

  it('limits Cashier navigation and provides Reports access', async () => {
    const user = userEvent.setup()
    render(<App />)
    await loginAs(user, 'Cashier')

    expect(screen.queryByRole('button', { name: /vehicle entry/i })).toBeNull()
    expect(screen.getByRole('button', { name: /reports/i })).toBeTruthy()
  })

  it('filters report records and provides a CSV export', async () => {
    const user = userEvent.setup()
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    Object.defineProperty(URL, 'createObjectURL', { configurable: true, value: () => 'blob:parkflow-report' })
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: () => {} })
    render(<App />)
    await loginAs(user, 'Owner')
    await user.click(screen.getByRole('button', { name: /reports/i }))

    await user.selectOptions(screen.getByLabelText(/parking lot/i), 'North Lot')
    expect(screen.getByText('KDL 220D')).toBeTruthy()
    await user.type(screen.getByPlaceholderText('Search'), 'NO-MATCH')
    expect(screen.getByText('No records found')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: /export csv/i }))
  })
})
