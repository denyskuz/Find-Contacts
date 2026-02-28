import Image from 'next/image'
import { KEY_LETTERS } from '@/utils/search'
import { KEY_LAYOUT } from '@/constants/keys'
import type { DialKey } from '@/types/contact'

interface Props {
  onKeyPress: (key: DialKey) => void
}

export default function DialPad({ onKeyPress }: Props) {
  return (
    <div className="grid grid-cols-3 gap-px rounded-xl bg-white/10 p-1">
      {KEY_LAYOUT.map((row) =>
        row.map((key) => {
          const letters = KEY_LETTERS[key]
          return (
            <button
              key={key}
              type="button"
              onClick={() => onKeyPress(key)}
              className="flex min-h-[56px] flex-col items-center justify-center rounded-lg bg-transparent py-2 text-white transition active:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/30"
            >
              {key === '*' ? (
                <Image
                  src="/assets/symbols/star.svg"
                  alt="star"
                  width={24}
                  height={24}
                  className="h-6 w-6 invert"
                />
              ) : key === '#' ? (
                <Image
                  src="/assets/symbols/pound.svg"
                  alt="pound"
                  width={24}
                  height={24}
                  className="h-6 w-6 invert"
                />
              ) : (
                <>
                  <span className="text-2xl font-semibold">{key}</span>
                  {letters && (
                    <span className="text-xs font-normal text-white/80">{letters}</span>
                  )}
                </>
              )}
            </button>
          )
        })
      )}
    </div>
  )
}
