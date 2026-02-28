'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import SearchToggle from '@/components/SearchToggle'
import InputDisplay from '@/components/InputDisplay'
import DialPad from '@/components/DialPad'
import ContactList from '@/components/ContactList'
import { matchesByName, matchesByNumber } from '@/utils/search'
import { parseDialKey } from '@/constants/keys'
import type { Contact, SearchMode } from '@/types/contact'

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [searchMode, setSearchMode] = useState<SearchMode>('name')
  const [digits, setDigits] = useState<string[]>([])

  useEffect(() => {
    fetch('/contacts.json')
      .then((res) => res.json())
      .then((data: Contact[]) => setContacts(data))
      .catch(() => setContacts([]))
  }, [])

  const filteredContacts = useMemo(
    () =>
      contacts.filter((contact) =>
        searchMode === 'number'
          ? matchesByNumber(contact, digits)
          : matchesByName(contact, digits)
      ),
    [contacts, digits, searchMode]
  )

  const handleKeyPress = useCallback((key: string) => {
    setDigits((prev) => [...prev, key])
  }, [])

  const handleDelete = useCallback(() => {
    setDigits((prev) => (prev.length > 0 ? prev.slice(0, -1) : prev))
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Backspace') {
        e.preventDefault()
        handleDelete()
        return
      }
      const dialKey = parseDialKey(e.key)
      if (dialKey) {
        e.preventDefault()
        handleKeyPress(dialKey)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleKeyPress, handleDelete])

  return (
    <div
      className="flex min-h-screen w-full items-center justify-center"
      style={{
        background: 'linear-gradient(180deg, var(--gradient-start) 0%, var(--gradient-mid) 50%, var(--gradient-end) 100%)',
      }}
    >
      <div className="mx-auto flex min-h-screen w-full max-w-[375px] flex-col shadow-xl">
        <header className="shrink-0 px-4 pt-8 pb-4 text-center">
          <h1 className="text-2xl font-semibold text-white">Find Contacts</h1>
          <div className="mt-4">
            <SearchToggle
              searchByNumber={searchMode === 'number'}
              onToggle={() => setSearchMode((m) => (m === 'name' ? 'number' : 'name'))}
            />
          </div>
          <InputDisplay digits={digits} onDelete={handleDelete} />
        </header>
        <main className="flex flex-1 flex-col gap-4 px-4 pb-4">
          <DialPad onKeyPress={handleKeyPress} />
          <ContactList contacts={filteredContacts} />
        </main>
      </div>
    </div>
  )
}
