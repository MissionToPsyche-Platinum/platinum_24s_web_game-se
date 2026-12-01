import test from "node:test";
import assert from "node:assert/strict";

// import {
//     populateMatchingPuzzle,
//     shuffleArray,
//     clickTile,
//     rehideNumber
// } from "./matchingPuzzle.js"

function containsNumbersZeroToSevenTwice(arr){
    if (arr.length !== 16) return false;

    const counts = new Array(8).fill(0)

    for (const num of arr) {
        if (!Number.isInteger(num) || num < 0 || num > 7) {
            return false;
        }
        counts[num]++;
    }
    return counts.every(count => count === 2)
}

test("generate matching puzzle array", () => {
    let numberArray = []
    const NUM_TILES = 16
    for (let i = 0; i < NUM_TILES; i++) {
        numberArray[i] = i % Math.ceil((NUM_TILES/2));
    }

    assert.strictEqual(containsNumbersZeroToSevenTwice(numberArray), true)
})

