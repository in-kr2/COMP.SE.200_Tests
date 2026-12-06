import { expect } from 'chai';
import capitalize from '../src/capitalize.js ';

describe('capitalize', ()=> {
    it("should handle all uppercase words", ()=> {
        const result = capitalize("STRING");
        expect(result).to.equal("String");
    });
});

describe('capitalize', ()=> {
    it("should handle upper and lowercases mixed", ()=> {
        const result = capitalize("sTriNG");
        expect(result).to.equal("String");
    });
});

describe('capitalize', ()=> {
    it("should handle already capitalized", ()=> {
        const result = capitalize("String");
        expect(result).to.equal("String");
    });
});

describe('capitalize', ()=> {
    it("should handle single lowercase letter", ()=> {
        const result = capitalize("s");
        expect(result).to.equal("S");
    });
});

describe('capitalize', ()=> {
    it("should handle single uppercase letter", ()=> {
        const result = capitalize("S");
        expect(result).to.equal("S");
    });
});

describe('capitalize', ()=> {
    it("should handle undefined value", ()=> {
        const result = capitalize(undefined);
        expect(result).to.equal(undefined);
    });
});

describe('capitalize', ()=> {
    it("should return an empty string", ()=> {
        const result = capitalize("");
        expect(result).to.equal("");
    });
});

describe('capitalize', ()=> {
    it("should return capitalized word despite numbers", ()=> {
        const result = capitalize("1string");
        expect(result).to.equal("1String");
    });
});

describe('capitalize', ()=> {
    it("should handle special characters", ()=> {
        const result = capitalize("..,,?");
        expect(result).to.equal("..,,?");
    });
});

