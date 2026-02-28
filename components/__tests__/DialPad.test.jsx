import { render, screen, fireEvent } from '@testing-library/react'
import DialPad from '../DialPad'

describe('DialPad', () => {
  it('renders all digit keys 0-9', () => {
    render(<DialPad onKeyPress={() => {}} />)
    for (let i = 0; i <= 9; i++) {
      expect(screen.getByText(String(i))).toBeInTheDocument()
    }
  })

  it('calls onKeyPress with key when button clicked', () => {
    const onKeyPress = jest.fn()
    render(<DialPad onKeyPress={onKeyPress} />)
    fireEvent.click(screen.getByText('5'))
    expect(onKeyPress).toHaveBeenCalledWith('5')
  })

  it('renders star and pound icons', () => {
    render(<DialPad onKeyPress={() => {}} />)
    expect(screen.getByAltText('star')).toBeInTheDocument()
    expect(screen.getByAltText('pound')).toBeInTheDocument()
  })

  it('calls onKeyPress for star and pound', () => {
    const onKeyPress = jest.fn()
    render(<DialPad onKeyPress={onKeyPress} />)
    fireEvent.click(screen.getByAltText('star'))
    expect(onKeyPress).toHaveBeenCalledWith('*')
    fireEvent.click(screen.getByAltText('pound'))
    expect(onKeyPress).toHaveBeenCalledWith('#')
  })
})
