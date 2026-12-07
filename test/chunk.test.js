import { expect } from 'chai'
import chunk from '../src/chunk.js'
import get from '../src/get.js'

describe('chunk', () => {
    it('splits an array into chunks of given size', () => {
        expect(chunk(['a', 'b', 'c', 'd'], 2)).to.deep.equal([['a', 'b'], ['c', 'd']])
    })

    it('puts remaining elements in the final chunk', () => {
        expect(chunk(['a', 'b', 'c', 'd'], 3)).to.deep.equal([['a', 'b', 'c'], ['d']])
    })

    it('uses size 1 by default', () => {
        expect(chunk([1, 2, 3])).to.deep.equal([[1], [2], [3]])
    })

    it('returns one chunk when size is larger than the array', () => {
        expect(chunk([1, 2], 5)).to.deep.equal([[1, 2]])
    })

    it('returns empty array for empty array', () => {
        expect(chunk([], 2)).to.deep.equal([])
    })

    it('returns empty array for null', () => {
        expect(chunk(null, 2)).to.deep.equal([])
    })

    it('returns empty array when size is 0', () => {
        expect(chunk([1, 2, 3], 0)).to.deep.equal([])
    })

    it('returns empty array when size is negative', () => {
        expect(chunk([1, 2, 3], -1)).to.deep.equal([])
    })

    it('does not modify the original array', () => {
        const arr = [1, 2, 3]
        chunk(arr, 2)
        expect(arr).to.deep.equal([1, 2, 3])
    })

    // Integration: relies on toInteger (and toNumber through it)
    it('converts a decimal size to an integer', () => {
        expect(chunk([1, 2, 3, 4], 2.9)).to.deep.equal([[1, 2], [3, 4]])
    })

    it('converts a numeric string size to an integer', () => {
        expect(chunk([1, 2, 3, 4], '2')).to.deep.equal([[1, 2], [3, 4]])
    })

    // Integration: relies on get
    it('chunks an array retrieved with get', () => {
        const obj = { list: [1, 2, 3] }
        expect(chunk(get(obj, 'list'), 2)).to.deep.equal([[1, 2], [3]])
    })
})
