import { expect } from "chai";
import slice from "../src/slice.js";

describe("slice", ()=>{
    it("Shouldn't slice out of bounds", ()=>{
        const result = slice([1,2,3], 6, 7);
        expect(result).to.eql([]);
    });

    it("Should handle slicing the entire array", ()=>{
        const result = slice([1,2,3], 0, 3);
        expect(result).to.eql([1,2,3]);
    });

    it("Should slice with one negative index", ()=>{
        const result = slice([1,2,3,4,5,6], 0, -3);
        expect(result).to.eql([1,2,3]);
    });

    it("Shouldn't slice with negative numbers when end is smaller than beginning", ()=>{
        const result = slice([1,2,3,4,5,6], -2, -3);
        expect(result).to.eql([]);
    });

    it("Slicing with only the beginning given", ()=>{
        const result = slice([1,2,3], 2);
        expect(result).to.eql([3]);
    });

    it("Slicing four elements from array", ()=>{
        const result = slice([1,4,6,9,10,5], 2, 6);
        expect(result).to.eql([6,9,10,5]);
    });
 
    it("Slicing only the first element", ()=>{
        const result = slice([1,4,6,9,10,5], 0, 1);
        expect(result).to.eql([1]);
    });

    it("Slicing only the last element", ()=>{
        const result = slice([1,4,6,9,10,5], 5, 6);
        expect(result).to.eql([5]);
    });

    it("Slicing empty array", ()=>{
        const result = slice([], 0, 1 );
        expect(result).to.eql([]);
    });

    it("Should handle null array", ()=>{
        const result = slice(null, 0, 1 );
        expect(result).to.eql([]);
    });

    it("Should handle null start value", ()=>{
        const result = slice([1,2,3,4], null, 2 );
        expect(result).to.eql([1,2]);
    });
    
    it("Should handle a negative start value out of bounds", ()=>{
        const result = slice([1,2,3], -8, 2 );
        expect(result).to.eql([1,2]);
    });

});
