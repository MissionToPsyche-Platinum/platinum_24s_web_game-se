import test from "node:test";
import assert from "node:assert/strict";


const NUM_TILES = 100;
const NUM_COLS = 10;
const NUM_ROWS = 10;
let location = [];
let index = 0;
const moveHistory = [];
let endTile = 0;

class mazeTile {
    constructor(top, bottom, left, right, text) {
        this.top = top;
        this.bottom = bottom;
        this.left = left;
        this.right = right;
        this.text = text;
    }
}

function generateMaze () {
    let furthestLength = 0;
    const hasBeen = new Array(NUM_TILES).fill(false);
    for (let i = 0; i < NUM_TILES; i++) {
        location[i] = new mazeTile(false, false, false, false, "");
    }

    const getIndex = (x, y) => (x < 0 || x >= NUM_COLS || y < 0 || y >= NUM_ROWS) ? -1 : y * NUM_COLS + x;

    index = 0;
    location[index].text = "1";
    hasBeen[index] = true;

    while (true) {
        const x = index % NUM_COLS;
        const y = Math.floor(index / NUM_COLS);

        const possibleMoves = [];

        const topIndex = getIndex(x, y - 1);
        if (topIndex !== -1 && !hasBeen[topIndex]) {
            possibleMoves.push({index: topIndex, direction: "top"});
        }

        const bottomIndex = getIndex(x, y + 1);
        if(bottomIndex !== -1 && !hasBeen[bottomIndex]) {
            possibleMoves.push({index: bottomIndex, direction: "bottom"});
        }

        const leftIndex = getIndex(x - 1, y);
        if (leftIndex !== -1 && !hasBeen[leftIndex]) {
            possibleMoves.push({index: leftIndex, direction: "left"})
        }

        const rightIndex = getIndex(x + 1, y);
        if (rightIndex !== -1 && !hasBeen[rightIndex]) {
            possibleMoves.push({index: rightIndex, direction: "right"})
        }

        if (possibleMoves.length > 0) {
            const nextTile = possibleMoves[Math.floor(Math.random() * possibleMoves.length)];
            const nextIndex = nextTile.index;

            if (nextTile.direction === "top") {
                location[index].top = true;
                location[nextIndex].bottom = true;
            }
            else if (nextTile.direction === "bottom") {
                location[index].bottom = true;
                location[nextIndex].top = true;
            }
            else if (nextTile.direction === "left") {
                location[index].left = true;
                location[nextIndex].right = true;
            }
            else if (nextTile.direction === "right") {
                location[index].right = true;
                location[nextIndex].left = true;
            }

            moveHistory.push(index);
            let depth = moveHistory.length;
            if (depth > furthestLength) {
                furthestLength = depth;
                endTile = nextIndex;
            }
            hasBeen[nextIndex] = true;
            index = nextIndex;
        }
        else if (moveHistory.length > 0) {
            index = moveHistory.pop();
        }
        else {
            break;
        }
    }
}
function moveUp () {

    if (location[index].top && location[index - NUM_COLS].bottom) {
        location[index].text = "";
        index  = index - NUM_COLS;
        // detectWin();
        const mazeItems = document.querySelectorAll(tileClass);
        mazeItems.forEach((item, i) => {
            if (i === endTile) {
                item.appendChild(end_maze_icon);
            }
            else if (i === index) {
                item.appendChild(icon_top);
            }
            else {
                item.textContent = location[i].text;
            }
        });
    }
}

test("test up movement in maze", () => {
    generateMaze()

    index = 0;
    moveUp()
    assert.strictEqual(0, index)
});