import Image from 'next/image'

interface Props {
  digits: string[]
  onDelete: () => void
}

export default function InputDisplay({ digits, onDelete }: Props) {
  const display = digits.length > 0 ? digits.join('') : ''

  return (
    <div className="flex items-center justify-center gap-3 py-2">
      <span className="min-h-[2.5rem] text-3xl font-semibold text-white tabular-nums">
        {display}
      </span>
      {digits.length > 0 && (
        <button
          type="button"
          onClick={onDelete}
          aria-label="Delete last digit"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#251285] text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-white/50"
        >
          <Image
            width={20}
            height={20}
            src="/assets/symbols/delete.svg"
            alt=""
            className="h-5 w-5 invert"
          />
        </button>
      )}
    </div>
  )
}
