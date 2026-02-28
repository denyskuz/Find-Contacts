import type { DialKey } from '@/types/contact'

export const DIAL_KEYS: readonly DialKey[] = [
  '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '*', '#',
]

export const KEY_LAYOUT: readonly (readonly DialKey[])[] = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['*', '0', '#'],
]

function isDialKey(key: string): key is DialKey {
  return DIAL_KEYS.includes(key as DialKey)
}

export function parseDialKey(key: string): DialKey | null {
  return isDialKey(key) ? key : null
}
