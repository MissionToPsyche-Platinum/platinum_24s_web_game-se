import test from "node:test";
import assert from "node:assert/strict";

// import {
//     populateMatchingPuzzle,
//     shuffleArray,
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

function shuffleArray(array) {
    const difficulty = 'normal'
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        if (i === 12 && difficulty === 'challenge') {

        }
        else {
            const j = Math.floor(Math.random() * (i + 1));
            if (j !== 12) {
                [arr[i], arr[j]] = [arr[j], arr[i]];
            }
        }
    }
    return arr;
}

test("generate matching puzzle array", () => {
    let numberArray = []
    const NUM_TILES = 16
    for (let i = 0; i < NUM_TILES; i++) {
        numberArray[i] = i % Math.ceil((NUM_TILES/2));
    }

    assert.strictEqual(containsNumbersZeroToSevenTwice(numberArray), true)
});

test("test shuffle array has less than 4 matches to original array", () => {
    let numberArray = []
    const NUM_TILES = 16
    for (let i = 0; i < NUM_TILES; i++) {
        numberArray[i] = i % Math.ceil((NUM_TILES/2));
    }

    const shuffledArray = shuffleArray(numberArray);
    const num = 4;
    const matchCount = numberArray.filter((value, index) => value === shuffledArray[index]).length;

    assert.ok(matchCount < 4, `Expected ${matchCount} to be less than 4`)
});

