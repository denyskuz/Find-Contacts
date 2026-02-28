import type { Contact } from '@/types/contact'

const KEY_LETTERS: Record<string, string> = {
  '2': 'ABC',
  '3': 'DEF',
  '4': 'GHI',
  '5': 'JKL',
  '6': 'MNO',
  '7': 'PQRS',
  '8': 'TUV',
  '9': 'WXYZ',
}

function getAlphaName(firstName: string): string {
  return firstName.replace(/[^A-Za-z]/g, '').toUpperCase()
}

export function matchesByName(contact: Contact, digits: string[]): boolean {
  if (digits.length === 0) return true
  const alphaName = getAlphaName(contact.firstName)
  if (alphaName.length < digits.length) return false
  for (let i = 0; i < digits.length; i++) {
    const letters = KEY_LETTERS[digits[i]]
    if (!letters || !letters.includes(alphaName[i])) return false
  }
  return true
}

export function matchesByNumber(contact: Contact, digits: string[]): boolean {
  if (digits.length === 0) return true
  const digitsOnly = contact.phoneNumber.replace(/\D/g, '')
  return digitsOnly.includes(digits.join(''))
}

export { KEY_LETTERS }
