import type { ReactNode } from 'react'

export interface Contact {
  firstName: string
  phoneNumber: string
  image: string
}

export type SearchMode = 'name' | 'number'

export type DialKey = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '*' | '#'

export interface RootLayoutProps {
  children: ReactNode
}
