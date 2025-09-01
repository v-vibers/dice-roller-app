import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import App from './App'

describe('Dice Roller App', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders the dice roller interface', () => {
    render(<App />)
    
    expect(screen.getByText('🎲 Dice Roller')).toBeInTheDocument()
    expect(screen.getByLabelText('Number of Dice:')).toBeInTheDocument()
    expect(screen.getByLabelText('Dice Type:')).toBeInTheDocument()
    expect(screen.getByText('🎲 Roll Dice')).toBeInTheDocument()
  })

  it('allows changing dice count and type', () => {
    render(<App />)
    
    const diceCountSelect = screen.getByLabelText('Number of Dice:')
    const diceTypeSelect = screen.getByLabelText('Dice Type:')
    
    fireEvent.change(diceCountSelect, { target: { value: '3' } })
    fireEvent.change(diceTypeSelect, { target: { value: '20' } })
    
    expect(diceCountSelect).toHaveValue('3')
    expect(diceTypeSelect).toHaveValue('20')
  })

  it('rolls dice when button is clicked', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    
    render(<App />)
    
    const rollButton = screen.getByText('🎲 Roll Dice')
    fireEvent.click(rollButton)
    
    expect(rollButton).toHaveTextContent('🎲 Rolling...')
    expect(rollButton).toBeDisabled()
    
    await waitFor(() => {
      expect(screen.getByText('Total:')).toBeInTheDocument()
    })
    
    expect(rollButton).toHaveTextContent('🎲 Roll Dice')
    expect(rollButton).not.toBeDisabled()
  })

  it('displays roll results', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    
    render(<App />)
    
    const rollButton = screen.getByText('🎲 Roll Dice')
    fireEvent.click(rollButton)
    
    await waitFor(() => {
      expect(screen.getByText('Total:')).toBeInTheDocument()
      expect(screen.getByTestId('total-value')).toHaveTextContent('4')
    })
  })

  it('maintains roll history', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    
    render(<App />)
    
    const rollButton = screen.getByText('🎲 Roll Dice')
    fireEvent.click(rollButton)
    
    await waitFor(() => {
      expect(screen.getByText('Roll History')).toBeInTheDocument()
    })
  })

  it('clears history when clear button is clicked', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    
    render(<App />)
    
    const rollButton = screen.getByText('🎲 Roll Dice')
    fireEvent.click(rollButton)
    
    await waitFor(() => {
      expect(screen.getByText('Roll History')).toBeInTheDocument()
    })
    
    const clearButton = screen.getByText('Clear History')
    fireEvent.click(clearButton)
    
    expect(screen.queryByText('Roll History')).not.toBeInTheDocument()
  })

  it('generates random dice values', async () => {
    render(<App />)
    
    const rollButton = screen.getByText('🎲 Roll Dice')
    fireEvent.click(rollButton)
    
    await waitFor(() => {
      expect(screen.getByText('Total:')).toBeInTheDocument()
    })
    
    const totalElement = screen.getByTestId('total-value')
    const total = parseInt(totalElement.textContent || '0')
    expect(total).toBeGreaterThanOrEqual(1)
    expect(total).toBeLessThanOrEqual(6)
  })
})