import { expect } from 'chai'
import clamp from '../src/clamp.js'
import toNumber from '../src/toNumber.js'
import get from '../src/get.js'

describe('clamp', () => {
    it('returns the number when it is within the bounds', () => {
        expect(clamp(3, -5, 5)).to.equal(3)
    })

    it('returns lower when the number is below it', () => {
        expect(clamp(-10, -5, 5)).to.equal(-5)
    })

    it('returns upper when the number is above it', () => {
        expect(clamp(10, -5, 5)).to.equal(5)
    })

    it('returns the number when it equals lower', () => {
        expect(clamp(-5, -5, 5)).to.equal(-5)
    })

    it('returns the number when it equals upper', () => {
        expect(clamp(5, -5, 5)).to.equal(5)
    })

    it('works with a range of negative numbers', () => {
        expect(clamp(-7, -10, -5)).to.equal(-7)
    })

    it('returns NaN when the number is NaN', () => {
        expect(clamp(NaN, -5, 5)).to.be.NaN
    })

    it('converts a numeric string to a number', () => {
        expect(clamp('3', -5, 5)).to.equal(3)
    })

    // Integration: relies on toNumber
    it('clamps the result of toNumber', () => {
        expect(clamp(toNumber('10'), -5, 5)).to.equal(5)
    })

    // Integration: relies on get
    it('clamps a value retrieved with get', () => {
        expect(clamp(get({ n: 3 }, 'n'), -5, 5)).to.equal(3)
    })
})
