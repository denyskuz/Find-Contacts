import { render, screen } from '@testing-library/react'
import ContactList from '../ContactList'

const mockContacts = [
  { firstName: 'Angie', phoneNumber: '862-847-9392', image: '/img1.jpg' },
  { firstName: 'Dave', phoneNumber: '862-124-0412', image: '/img2.jpg' },
]

describe('ContactList', () => {
  it('renders contacts with name and phone', () => {
    render(<ContactList contacts={mockContacts} />)
    expect(screen.getByText('Angie')).toBeInTheDocument()
    expect(screen.getByText('862-847-9392')).toBeInTheDocument()
    expect(screen.getByText('Dave')).toBeInTheDocument()
    expect(screen.getByText('862-124-0412')).toBeInTheDocument()
  })

  it('shows "No contacts match" when empty', () => {
    render(<ContactList contacts={[]} />)
    expect(screen.getByText('No contacts match')).toBeInTheDocument()
  })

  it('renders avatars with correct src and alt', () => {
    render(<ContactList contacts={mockContacts} />)
    const imgs = screen.getAllByRole('img')
    expect(imgs).toHaveLength(2)
    expect(imgs[0].getAttribute('src')).toContain('img1.jpg')
    expect(imgs[0]).toHaveAttribute('alt', 'Angie')
    expect(imgs[1].getAttribute('src')).toContain('img2.jpg')
    expect(imgs[1]).toHaveAttribute('alt', 'Dave')
  })
})
