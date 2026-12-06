
import { expect } from 'chai'
import get from '../src/get.js'

describe('get', () => {
    it('retrieves object property', () => {
        expect(get({ item: 'apple' }, 'item')).to.equal('apple')
    })

    it('retrieves array element', () => {
        expect(get([3, 2, 1], '2')).to.equal(1)
    })

    it('retrieves nested property', () => {
        const obj = { apple: [{ type: 'gala' }, { type: 'honeycrisp' }] }
        expect(get(obj, 'apple[1].type')).to.equal('honeycrisp')
    })

    it('returns actual value instead of defaultValue', () => {
        expect(get({ item: 'apple' }, 'item', 'foodproduct')).to.equal('apple')
    })

    it('returns defaultValue when property does not exist', () => {
        expect(get({ item: 'apple' }, 'color', 'red')).to.equal('red')
    })

    it('returns undefined when property is missing and no defaultValue', () => {
        expect(get({ item: 'apple' }, 'color')).to.be.undefined
    })

    it('returns defaultValue for null object', () => {
        expect(get(null, 'item', 'unknown')).to.equal('unknown')
    })

    it('returns undefined for null object without defaultValue', () => {
        expect(get(null, 'item')).to.be.undefined
    })

    it('null value does not trigger defaultValue', () => {
        expect(get({ item: null }, 'item', 'unknown')).to.be.null
    })
})
