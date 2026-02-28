interface Props {
  searchByNumber: boolean
  onToggle: () => void
}

export default function SearchToggle({ searchByNumber, onToggle }: Props) {
  return (
    <div className="flex items-center justify-center gap-3">
      <span
        className={`text-sm font-medium transition-opacity ${
          !searchByNumber ? 'text-white opacity-100' : 'text-white/70'
        }`}
      >
        By name
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={searchByNumber}
        aria-label="Toggle search by name or number"
        onClick={onToggle}
        className="relative h-8 w-14 rounded-full bg-[#251285] transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
      >
        <span
          className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-transform ${
            searchByNumber ? 'left-7' : 'left-1'
          }`}
        />
      </button>
      <span
        className={`text-sm font-medium transition-opacity ${
          searchByNumber ? 'text-white opacity-100' : 'text-white/70'
        }`}
      >
        By number
      </span>
    </div>
  )
}
