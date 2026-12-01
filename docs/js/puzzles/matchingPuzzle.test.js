import test from "node:test";
import assert from "node:assert/strict";

import {
    populateMatchingPuzzle,
    shuffleArray,
    clickTile,
    rehideNumber
} from "./matchingPuzzle.js"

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

