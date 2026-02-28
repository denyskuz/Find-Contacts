import { render, screen, fireEvent } from '@testing-library/react'
import InputDisplay from '../InputDisplay'

describe('InputDisplay', () => {
  it('hides delete button when no digits', () => {
    render(<InputDisplay digits={[]} onDelete={() => {}} />)
    expect(screen.queryByRole('button', { name: /delete/i })).not.toBeInTheDocument()
  })

  it('shows joined digits', () => {
    render(<InputDisplay digits={['8', '6', '2']} onDelete={() => {}} />)
    expect(screen.getByText('862')).toBeInTheDocument()
  })

  it('shows delete button when digits present', () => {
    render(<InputDisplay digits={['8']} onDelete={() => {}} />)
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument()
  })

  it('calls onDelete when delete button clicked', () => {
    const onDelete = jest.fn()
    render(<InputDisplay digits={['8', '6']} onDelete={onDelete} />)
    fireEvent.click(screen.getByRole('button', { name: /delete/i }))
    expect(onDelete).toHaveBeenCalledTimes(1)
  })
})
