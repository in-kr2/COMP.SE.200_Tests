import { expect } from 'chai';
import map from "../src/map.js";

// A couple of example functions to use in testing.
function square(n) {
    return n * n;
}

function double_num(n) {
    return n + n;
}

describe( "map", ()=> {
    it("Should handle valid array", ()=>{
        const result1 = map([1,2,3,6], square);
        expect(result1).to.eql([1,4,9,36]);
        const result2 = map([1,2,3,6], double_num);
        expect(result2).to.eql([2,4,6,12]);
        });
    });

describe( "map", ()=> {
    it("Should handle empty array", ()=>{
        const result1 = map([], square);
        expect(result1).to.eql([]);
        const result2 = map([], double_num);
        expect(result2).to.eql([]);
    });

    it("Should handle cases of calculations with non-numbers", ()=>{
        const result1 = map(['a', 'b'], square);
        expect(result1).to.eql([NaN, NaN]);
    });

    it("Should map negative values", ()=>{
        const result1 = map([-1,-2], square);
        expect(result1).to.eql([1, 4]);
        const result2 = map([-1,-2], double_num);
        expect(result2).to.eql([-2, -4]);
    });

    it("Should map array with letters", ()=>{
        const result1 = map(['a', 'b', 'c'], (x)=> x+'y');
        expect(result1).to.eql(["ay", "by", "cy"]);
        });
    });

    it("Should handle null array", ()=>{
        const result1 = map(null, square);
        expect(result1).to.eql([]);
    });
}):
