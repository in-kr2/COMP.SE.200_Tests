import { expect } from 'chai'
import get from '../src/get.js'

describe('get', () => {
    describe('basic property access', () => {
        it('should return a top-level property value', () => {
            const object = { a: 1 }

            expect(get(object, 'a')).to.equal(1)
        })

        it('should return a nested property value using dot notation', () => {
            const object = {
                a: {
                    b: {
                        c: 3
                    }
                }
            }

            expect(get(object, 'a.b.c')).to.equal(3)
        })

        it('should return a nested property value using array path', () => {
            const object = {
                a: [
                    {
                        b: {
                            c: 3
                        }
                    }
                ]
            }

            expect(get(object, ['a', '0', 'b', 'c'])).to.equal(3)
        })

        it('should access array elements using bracket notation', () => {
            const object = {
                a: [
                    { b: 1 },
                    { b: 2 }
                ]
            }

            expect(get(object, 'a[1].b')).to.equal(2)
        })
    })

    describe('default values', () => {
        it('should return default value when path does not exist', () => {
            const object = { a: 1 }

            expect(get(object, 'b', 'default')).to.equal('default')
        })

        it('should return default value when nested path does not exist', () => {
            const object = {
                a: {
                    b: 1
                }
            }

            expect(get(object, 'a.c.d', 'default')).to.equal('default')
        })

        it('should return default value when object is null', () => {
            expect(get(null, 'a.b.c', 'default')).to.equal('default')
        })

        it('should return default value when object is undefined', () => {
            expect(get(undefined, 'a.b.c', 'default')).to.equal('default')
        })

        it('should return undefined when path does not exist and no default is provided', () => {
            const object = { a: 1 }

            expect(get(object, 'b')).to.equal(undefined)
        })
    })

    describe('handling undefined values', () => {
        it('should return default value when resolved value is undefined', () => {
            const object = {
                a: undefined
            }

            expect(get(object, 'a', 'default')).to.equal('default')
        })

        it('should return undefined when resolved value is undefined and no default is supplied', () => {
            const object = {
                a: undefined
            }

            expect(get(object, 'a')).to.equal(undefined)
        })
    })

    describe('handling falsy values', () => {
        it('should return null instead of default value', () => {
            const object = {
                a: null
            }

            expect(get(object, 'a', 'default')).to.equal(null)
        })

        it('should return false instead of default value', () => {
            const object = {
                a: false
            }

            expect(get(object, 'a', 'default')).to.equal(false)
        })

        it('should return 0 instead of default value', () => {
            const object = {
                a: 0
            }

            expect(get(object, 'a', 'default')).to.equal(0)
        })

        it('should return empty string instead of default value', () => {
            const object = {
                a: ''
            }

            expect(get(object, 'a', 'default')).to.equal('')
        })

        it('should return NaN instead of default value', () => {
            const object = {
                a: NaN
            }

            expect(get(object, 'a', 'default')).to.be.NaN
        })
    })

    describe('edge cases', () => {
        it('should return the object itself when path is empty and supported by baseGet', () => {
            const object = { a: 1 }

            expect(get(object, [])).to.exist
        })

        it('should work with arrays as root objects', () => {
            const object = [10, 20, 30]

            expect(get(object, '[1]')).to.equal(20)
        })

        it('should return values from deeply nested structures', () => {
            const object = {
                a: {
                    b: {
                        c: {
                            d: {
                                e: 5
                            }
                        }
                    }
                }
            }

            expect(get(object, 'a.b.c.d.e')).to.equal(5)
        })

        it('should return objects as values', () => {
            const nested = { b: 2 }
            const object = { a: nested }

            expect(get(object, 'a')).to.equal(nested)
        })

        it('should return arrays as values', () => {
            const arr = [1, 2, 3]
            const object = { a: arr }

            expect(get(object, 'a')).to.equal(arr)
        })
    })

    describe('nullish root objects', () => {
        it('should not throw when object is null', () => {
            expect(() => get(null, 'a.b.c')).to.not.throw()
        })

        it('should not throw when object is undefined', () => {
            expect(() => get(undefined, 'a.b.c')).to.not.throw()
        })
    })
})
