import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

afterEach(cleanup)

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
    await user.type(screen.getByLabelText(/email or phone/i), 'attendant@parkflow.co')
    await user.type(screen.getByLabelText(/password/i), 'parking123')
    await user.click(screen.getByRole('button', { name: /sign in/i }))
    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeTruthy()
    expect(screen.getByText('Parking slots')).toBeTruthy()
  })
})
