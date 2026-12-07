import { expect } from 'chai'
import toString from '../src/toString.js'
import get from '../src/get.js'

describe('toString', () => {
    it('returns a string unchanged', () => {
        expect(toString('apple')).to.equal('apple')
    })

    it('converts a number to a string', () => {
        expect(toString(123)).to.equal('123')
    })

    it('converts a boolean to a string', () => {
        expect(toString(true)).to.equal('true')
    })

    it('returns empty string for null', () => {
        expect(toString(null)).to.equal('')
    })

    it('returns empty string for undefined', () => {
        expect(toString(undefined)).to.equal('')
    })

    it('preserves the sign of -0', () => {
        expect(toString(-0)).to.equal('-0')
    })

    it('does not add a sign to 0', () => {
        expect(toString(0)).to.equal('0')
    })

    it('converts an array to a comma-separated string', () => {
        expect(toString([1, 2, 3])).to.equal('1,2,3')
    })

    it('converts a nested array recursively', () => {
        expect(toString([1, [2, 3]])).to.equal('1,2,3')
    })

    it('leaves null elements in an array empty', () => {
        expect(toString([1, null, 3])).to.equal('1,,3')
    })

    it('converts a symbol to a string', () => {
        expect(toString(Symbol('a'))).to.equal('Symbol(a)')
    })

    // Integration: relies on get
    it('converts a value retrieved with get', () => {
        expect(toString(get({ count: 5 }, 'count'))).to.equal('5')
    })
})
