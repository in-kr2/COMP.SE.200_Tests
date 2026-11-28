import { expect } from 'chai';
import capitalize from '../src/capitalize.js ';

// Capitalize when the word is fully capitalized
describe('capitalize', ()=> {
    it("should handle all uppercase words", ()=> {
        const result = capitalize("STRING");
        expect(result).to.equal("String");
    });
});

// Capitalize word with upper and lowercase letters
describe('capitalize', ()=> {
    it("should handle upper and lowercases mixed", ()=> {
        const result = capitalize("sTriNG");
        expect(result).to.equal("String");
    });
});
