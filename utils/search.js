const KEY_LETTERS = {
  '2': 'ABC',
  '3': 'DEF',
  '4': 'GHI',
  '5': 'JKL',
  '6': 'MNO',
  '7': 'PQRS',
  '8': 'TUV',
  '9': 'WXYZ',
}

function getAlphaName(firstName) {
  return firstName.replace(/[^A-Za-z]/g, '').toUpperCase()
}

export function matchesByName(contact, digits) {
  if (!digits.length) return true
  const alphaName = getAlphaName(contact.firstName)
  if (alphaName.length < digits.length) return false
  for (let i = 0; i < digits.length; i++) {
    const key = digits[i]
    const letters = KEY_LETTERS[key]
    if (!letters) return false
    const nameChar = alphaName[i]
    if (!letters.includes(nameChar)) return false
  }
  return true
}

export function matchesByNumber(contact, digits) {
  if (!digits.length) return true
  const digitsOnly = contact.phoneNumber.replace(/\D/g, '')
  const query = digits.join('')
  return digitsOnly.includes(query)
}

export { KEY_LETTERS }
