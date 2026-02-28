import { matchesByName, matchesByNumber, KEY_LETTERS } from '../search'

describe('search utils', () => {
  describe('matchesByName', () => {
    const tobias = { firstName: 'Tobias', phoneNumber: '917-485-1938' }
    const toby = { firstName: 'Toby', phoneNumber: '293-294-2947' }
    const uncleMike = { firstName: 'Uncle Mike', phoneNumber: '212-395-4957' }
    const angie = { firstName: 'Angie', phoneNumber: '862-847-9392' }

    it('returns true when no digits entered', () => {
      expect(matchesByName(tobias, [])).toBe(true)
    })

    it('matches Tobias for 862 (T=8, O=6, B=2)', () => {
      expect(matchesByName(tobias, ['8', '6', '2'])).toBe(true)
    })

    it('matches Toby for 862', () => {
      expect(matchesByName(toby, ['8', '6', '2'])).toBe(true)
    })

    it('matches Uncle Mike for 862 (U=8, N=6, C=2, spaces skipped)', () => {
      expect(matchesByName(uncleMike, ['8', '6', '2'])).toBe(true)
    })

    it('does not match Angie for 862', () => {
      expect(matchesByName(angie, ['8', '6', '2'])).toBe(false)
    })

    it('returns false when name has fewer alpha chars than digits', () => {
      expect(matchesByName(toby, ['8', '6', '2', '9', '6'])).toBe(false)
    })

    it('returns false for digits 1, 0, *, # (no letter mapping)', () => {
      expect(matchesByName(tobias, ['1'])).toBe(false)
      expect(matchesByName(tobias, ['0'])).toBe(false)
      expect(matchesByName(tobias, ['*'])).toBe(false)
      expect(matchesByName(tobias, ['#'])).toBe(false)
    })

    it('matches single digit', () => {
      expect(matchesByName(angie, ['2'])).toBe(true) // A in ABC
      expect(matchesByName(angie, ['3'])).toBe(false) // A not in DEF
    })
  })

  describe('matchesByNumber', () => {
    const angie = { firstName: 'Angie', phoneNumber: '862-847-9392' }
    const candice = { firstName: 'Candice', phoneNumber: '862-485-3750' }

    it('returns true when no digits entered', () => {
      expect(matchesByNumber(angie, [])).toBe(true)
    })

    it('matches contacts whose phone contains the sequence', () => {
      expect(matchesByNumber(angie, ['8', '6', '2'])).toBe(true)
      expect(matchesByNumber(angie, ['8', '6', '2', '8', '4', '7'])).toBe(true)
    })

    it('does not match when sequence not in number', () => {
      expect(matchesByNumber(angie, ['9', '1', '7'])).toBe(false)
    })

    it('matches Candice for 862', () => {
      expect(matchesByNumber(candice, ['8', '6', '2'])).toBe(true)
    })
  })

  describe('KEY_LETTERS', () => {
    it('has correct mappings for 2-9', () => {
      expect(KEY_LETTERS['2']).toBe('ABC')
      expect(KEY_LETTERS['3']).toBe('DEF')
      expect(KEY_LETTERS['4']).toBe('GHI')
      expect(KEY_LETTERS['5']).toBe('JKL')
      expect(KEY_LETTERS['6']).toBe('MNO')
      expect(KEY_LETTERS['7']).toBe('PQRS')
      expect(KEY_LETTERS['8']).toBe('TUV')
      expect(KEY_LETTERS['9']).toBe('WXYZ')
    })
  })
})
