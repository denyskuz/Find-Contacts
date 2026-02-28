import Image from 'next/image'
import type { Contact } from '@/types/contact'

interface Props {
  contacts: Contact[]
}

export default function ContactList({ contacts }: Props) {
  if (contacts.length === 0) {
    return (
      <div className="rounded-t-2xl bg-white py-8 text-center text-gray-500">
        No contacts match
      </div>
    )
  }

  return (
    <ul
      className="flex max-h-[45vh] flex-col overflow-y-auto rounded-t-2xl bg-white"
      role="list"
    >
      {contacts.map((contact) => (
        <li
          key={`${contact.firstName}-${contact.phoneNumber}`}
          className="flex items-center gap-4 border-b border-gray-100 px-4 py-3 last:border-b-0"
        >
          <Image
            src={contact.image}
            alt={contact.firstName}
            width={48}
            height={48}
            className="h-12 w-12 shrink-0 rounded-full object-cover"
          />
          <span className="min-w-0 flex-1 font-medium text-gray-900">
            {contact.firstName}
          </span>
          <span className="shrink-0 text-sm text-gray-500 tabular-nums">
            {contact.phoneNumber}
          </span>
        </li>
      ))}
    </ul>
  )
}
