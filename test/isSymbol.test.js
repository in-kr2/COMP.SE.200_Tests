import { expect } from "chai";
import isSymbol from "../src/isSymbol.js"

describe("isSymbol", ()=> {
    it("iterator should be symbol", ()=> {
        const result = isSymbol(Symbol.iterator);
        expect(result).to.eql(true);
    });
});

describe("isSymbol", ()=> {
    it("a number should not be symbol", ()=> {
        const result = isSymbol(3);
        expect(result).to.eql(false);
    });
});

describe("isSymbol", ()=> {
    it("string should not be symbol", ()=> {
        const result = isSymbol("OK");
        expect(result).to.eql(false);
    });
});

describe("isSymbol", ()=> {
    it("Symbol should be symbol", ()=> {
        const result = isSymbol(Symbol("OK"));
        expect(result).to.eql(true);
    });
});

describe("isSymbol", ()=> {
    it("Object should not be symbol", ()=> {
        const result = isSymbol(Object("OK"));
        expect(result).to.eql(false);
    });
});


