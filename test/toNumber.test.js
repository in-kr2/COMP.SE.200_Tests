import { expect } from 'chai'
import toNumber from '../src/toNumber.js'
import toString from '../src/toString.js'
import get from '../src/get.js'

describe('toNumber', () => {
    it('returns a number unchanged', () => {
        expect(toNumber(3.2)).to.equal(3.2)
    })

    it('returns Infinity unchanged', () => {
        expect(toNumber(Infinity)).to.equal(Infinity)
    })

    it('preserves the sign of -0', () => {
        expect(Object.is(toNumber(-0), -0)).to.be.true
    })

    it('converts a numeric string', () => {
        expect(toNumber('3.2')).to.equal(3.2)
    })

    it('trims whitespace around a string', () => {
        expect(toNumber('  42  ')).to.equal(42)
    })

    it('converts an empty string to 0', () => {
        expect(toNumber('')).to.equal(0)
    })

    it('returns NaN for a non-numeric string', () => {
        expect(toNumber('abc')).to.be.NaN
    })

    it('converts a binary string', () => {
        expect(toNumber('0b101')).to.equal(5)
    })

    it('converts an octal string', () => {
        expect(toNumber('0o17')).to.equal(15)
    })

    it('converts a hexadecimal string', () => {
        expect(toNumber('0x1f')).to.equal(31)
    })

    it('converts true to 1', () => {
        expect(toNumber(true)).to.equal(1)
    })

    it('converts null to 0', () => {
        expect(toNumber(null)).to.equal(0)
    })

    it('returns NaN for undefined', () => {
        expect(toNumber(undefined)).to.be.NaN
    })


    it('converts a single-element array', () => {
        expect(toNumber([5])).to.equal(5)
    })

    // Integration: relies on get
    it('converts a numeric string retrieved with get', () => {
        expect(toNumber(get({ n: '5' }, 'n'))).to.equal(5)
    })

    // Integration: relies on toString
    it('converts the output of toString back to a number', () => {
        expect(toNumber(toString(12.5))).to.equal(12.5)
    })
})
