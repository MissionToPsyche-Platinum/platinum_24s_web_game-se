import { solvePuzzle } from "../gameController.js";
import { isTangramSolved } from "./winConditions.js";
import { calculateCenter , checkPosition} from "./tangramPuzzleModel.js";
import { playTone } from "../uiSounds.js";
import { puzzleCombos } from "./tangramPuzzleCombos.js";

export function startTangramPuzzle({ containerID }) {
    const settings = typeof window !== "undefined" ? window.getPyscheSettings?.() : undefined;
    const difficulty = settings?.difficulty === "challenge" ? "challenge" : "normal";

    containerID.innerHTML = `
        <div class="tangram-container">
            <h2 class="puzzle-title">Tangram Puzzle</h2>
            <svg id="tangram-svg" viewBox="0 0 1000 650"></svg>
        </div>
    `;

    const svg = document.getElementById("tangram-svg");

    
    //Force state change of puzzle so when restarting a game you cannot get a pre-solved puzzle
    const randomConfig = structuredClone(puzzleCombos[Math.floor(Math.random() * puzzleCombos.length)]);
    

    if (difficulty === "challenge") {
        randomConfig.pieces.forEach(piece => {
            if (piece.type === "square") {
                return;
            }
            piece.rotation = Math.floor(Math.random() * 4) * 90;
        });
    }

    renderTangram(svg, randomConfig);
    enableDragAndDrop(svg, randomConfig.pieces, randomConfig.solution, difficulty);
}

function playCorrectPos() {
    playTone({ freq: 620, duration: 0.09, peak: 0.1, type: "sine" });
}

function playPuzzleWin() {
    playTone({ freq: 523, duration: 0.1, peak: 0.12, type: "sine" });
    playTone({ freq: 659, duration: 0.11, peak: 0.12, type: "sine", delay: 0.09 });
    playTone({ freq: 784, duration: 0.16, peak: 0.13, type: "sine", delay: 0.18 });
}

function checkWin(pieces) {
    if(isTangramSolved(pieces)) {
        playPuzzleWin();
        solvePuzzle();
    }
}

function constrainPosition(svg, piece, x, y) {
    const viewBox = svg.viewBox.baseVal;
    const { cx, cy } = calculateCenter(piece.points);
    const angle = piece.rotation * Math.PI / 180;
    
    const points = piece.points.split(" ").map(point => {
        const [pointX, pointY] = point.split(",").map(Number);
        const rotatedX = cx + (pointX - cx) * Math.cos(angle) - (pointY - cy) * Math.sin(angle);
        const rotatedY = cy + (pointX - cx) * Math.sin(angle) + (pointY - cy) * Math.cos(angle);
        return { x: rotatedX, y: rotatedY };
    });


    const minX = Math.min(...points.map(point => point.x));
    const maxX = Math.max(...points.map(point => point.x));
    const minY = Math.min(...points.map(point => point.y));
    const maxY = Math.max(...points.map(point => point.y));

    return {
        x: Math.min(Math.max(x, -minX), viewBox.width - maxX),
        y: Math.min(Math.max(y, -minY), viewBox.height - maxY)
    };
}



function renderTangram(svg, puzzle) {

    svg.innerHTML = `
        <polygon id="outline" points="${puzzle.outline}" fill="#302144" stroke="#000000" stroke-width="2"/>
    `;

    puzzle.pieces.forEach(piece => {
        const position = constrainPosition(svg, piece, piece.x, piece.y);
        piece.x = position.x;
        piece.y = position.y;
        const polygon = document.createElementNS("http://www.w3.org/2000/svg", "polygon");

        const { cx, cy } = calculateCenter(piece.points);
        polygon.setAttribute("id", piece.id);
        polygon.setAttribute("points", piece.points);
        polygon.setAttribute("fill", piece.color);
        polygon.setAttribute("transform", `translate(${piece.x} ${piece.y}) rotate(${piece.rotation} ${cx} ${cy})`);
        polygon.style.cursor = "grab";
        svg.appendChild(polygon);
    });
}

function enableDragAndDrop(svg, pieces, solution, difficulty) {
    let selectedPiece = null;
    let offsetX, offsetY;
    const getSvgPoint = (event) => {
        const rect = svg.getBoundingClientRect();
        return {
            x: (event.clientX - rect.left) * (svg.viewBox.baseVal.width / rect.width || 1),
            y: (event.clientY - rect.top) * (svg.viewBox.baseVal.height / rect.height || 1)
        };
    };

    svg.addEventListener("pointerdown", (e) => {
        const target = e.target;
        if (target.tagName !== "polygon" || target.id === "outline") {
            return;
        }

        const piece = pieces.find(p => p.id === target.id);
        if (!piece || piece.inPlace) {
            return;
        }

        e.preventDefault();
		//fix for challenge mode not rotating
        //svg.setPointerCapture?.(e.pointerId);
		target.setPointerCapture?.(e.pointerId);
        const point = getSvgPoint(e);
        selectedPiece = piece;
        offsetX = point.x - piece.x;
        offsetY = point.y - piece.y;
        target.style.cursor = "grabbing";
    });

    svg.addEventListener("pointermove", (e) => {
        if (!selectedPiece) return;

        const point = getSvgPoint(e);
        const position = constrainPosition(svg, selectedPiece, point.x - offsetX, point.y - offsetY);
        selectedPiece.x = position.x;
        selectedPiece.y = position.y;
        const target = document.getElementById(selectedPiece.id);
        const { cx, cy } = calculateCenter(selectedPiece.points);
        target.setAttribute("transform", `translate(${selectedPiece.x}, ${selectedPiece.y}) rotate(${selectedPiece.rotation}, ${cx}, ${cy})`);
    });

    svg.addEventListener("pointerup", (e) => {
        if (!selectedPiece) return;
        const target = document.getElementById(selectedPiece.id);

        const inPosition = checkPosition(selectedPiece , solution);

        if (inPosition) {
            const target = document.getElementById(selectedPiece.id);
            const { cx, cy } = calculateCenter(selectedPiece.points);
            target.setAttribute("transform", `translate(${selectedPiece.x}, ${selectedPiece.y}) rotate(${selectedPiece.rotation}, ${cx}, ${cy})`);
            target.style.cursor = "default";
            playCorrectPos();
        }
        checkWin(pieces);
		target.style.cursor = inPosition ? "default" : "grab";
		selectedPiece = null;
    });
    svg.addEventListener("pointercancel", () => { selectedPiece = null; });



    if(difficulty === "challenge") {
        svg.addEventListener("dblclick", (e) => {
            const target = e.target;
            if (target.tagName !== "polygon" || target.id === "outline") {
            return;
        }
        const piece = pieces.find(p => p.id === target.id);
        if (piece.inPlace || !piece || piece.type === "square") {
            return;
        }
        const { cx, cy } = calculateCenter(piece.points);
        piece.rotation = (piece.rotation + 90) % 360;
        const position = constrainPosition(svg, piece, piece.x, piece.y);
        piece.x = position.x;
        piece.y = position.y;
        target.setAttribute("transform", `translate(${piece.x}, ${piece.y}) rotate(${piece.rotation}, ${cx}, ${cy})`);
        });
    }
}
