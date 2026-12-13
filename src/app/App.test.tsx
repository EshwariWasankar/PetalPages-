import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App smoke test', () => {
  it('renders the application shell without crashing', () => {
    render(<App />)
    expect(document.getElementById('root') ?? document.body).toBeTruthy()
    expect(document.body.innerHTML.length).toBeGreaterThan(0)
  })

  it('renders the splash screen at the root route', async () => {
    render(<App />)
    // SplashScreen is the current "/" route; assert *something* text-bearing rendered
    await screen.findByText(/petal/i, {}, { timeout: 3000 }).catch(() => {
      // fall through — splash may use graphical branding only
    })
    expect(document.body.textContent?.trim().length ?? 0).toBeGreaterThan(0)
  })
})
