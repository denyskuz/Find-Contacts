import { render, screen, fireEvent } from '@testing-library/react'
import SearchToggle from '../SearchToggle'

describe('SearchToggle', () => {
  it('renders By name and By number labels', () => {
    render(<SearchToggle searchByNumber={false} onToggle={() => {}} />)
    expect(screen.getByText('By name')).toBeInTheDocument()
    expect(screen.getByText('By number')).toBeInTheDocument()
  })

  it('calls onToggle when clicked', () => {
    const onToggle = jest.fn()
    render(<SearchToggle searchByNumber={false} onToggle={onToggle} />)
    const button = screen.getByRole('switch', { name: /toggle search/i })
    fireEvent.click(button)
    expect(onToggle).toHaveBeenCalledTimes(1)
  })

  it('has aria-checked reflecting searchByNumber', () => {
    const { rerender } = render(<SearchToggle searchByNumber={false} onToggle={() => {}} />)
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'false')

    rerender(<SearchToggle searchByNumber={true} onToggle={() => {}} />)
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true')
  })
})
