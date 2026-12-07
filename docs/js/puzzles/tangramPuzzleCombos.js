export const puzzleCombos = [

        {
            name: "triangle",
            outline: "700,0 500,400 900,400",
            pieces: [
            { id: "piece1", type: "triangle", points: "50,0 250,0 150,200", color: "#ef5966", inPlace: false, x: 0, y: 0, rotation: 0},
            { id: "piece2", type: "triangle", points: "250,200 450,200 350,0", color: "#A66A3F", inPlace: false, x: 0, y: 0, rotation: 0},
            { id: "piece3", type: "triangle", points: "0,400 100,200 200,400", color: "#f9a000", inPlace: false, x: 0, y: 0, rotation: 0},
            { id: "piece4", type: "triangle", points: "200,400 300,200 400,400", color: "#ab64a5", inPlace: false, x: 0, y: 0, rotation: 0}
            ],
            solution: [
                { 
                    id: "spot1", 
                    type: "triangle", 
                    occupied: false,
                    possiblePlacements: {
                        piece1: { x: 550, y: 200, rotation: 0 },
                        piece2: { x: 350, y: 133.33, rotation: 180 },
                        piece3: { x: 600, y: -66.67, rotation: 180 },
                        piece4: { x: 400, y: -66.67, rotation: 180 }
                    }   
                },
                { 
                    id: "spot2", 
                    type: "triangle", 
                    occupied: false,
                    possiblePlacements: {
                        piece1: { x: 550, y: 66.67, rotation: 180 },
                        piece2: { x: 350, y: 0, rotation: 0 },
                        piece3: { x: 600, y: -200, rotation: 0 },
                        piece4: { x: 400, y: -200, rotation: 0 }
                    }   
                },
                { 
                    id: "spot3", 
                    type: "triangle", 
                    occupied: false,
                    possiblePlacements: {
                        piece1: { x: 450, y: 266.67, rotation: 180 },
                        piece2: { x: 250, y: 200, rotation: 0 },
                        piece3: { x: 500, y: 0, rotation: 0 },
                        piece4: { x: 300, y: 0, rotation: 0 }
                    }   
                },
                { 
                    id: "spot4", 
                    type: "triangle", 
                    occupied: false,
                    possiblePlacements: {
                        piece1: { x: 650, y: 266.67, rotation: 180 },
                        piece2: { x: 450, y: 200, rotation: 0 },
                        piece3: { x: 700, y: 0, rotation: 0 },
                        piece4: { x: 500, y: 0, rotation: 0 }
                    }   
                },
            ]
        },
        {
            name: "square",
            outline: "500,0 500,400 900,400 900,0",
            pieces: [
            { id: "piece1", type: "triangle", points: "50,0 250,0 150,200", color: "#ef5966", inPlace: false, x: 0, y: 0, rotation: 0},
            { id: "piece2", type: "triangle", points: "250,200 450,200 350,0", color: "#A66A3F", inPlace: false, x: -20, y: 250, rotation: 0},
            { id: "piece3", type: "largeTriangle", points: "0,400 0,0 200,400", color: "#f9a000", inPlace: false, x: 0, y: 0, rotation: 0},
            { id: "piece4", type: "triangle", points: "200,400 300,200 400,400", color: "#ab64a5", inPlace: false, x: 0, y: 250, rotation: 0},
            { id: "piece5", type: "triangle", points: "600,450 700,650 800,450", color: "#00ffff", inPlace: false, x: 0, y: 0, rotation: 0},
            { id: "piece6", type: "largeTriangle", points: "700,0 900,400 900,0", color: "#ff00ff", inPlace: false, x: -450, y: 0, rotation: 0}
            ],
            solution: [
                { 
                    id: "spot1", 
                    type: "triangle",
                    occupied: false,
                    possiblePlacements: {
                        piece1: { x: 450, y: 0, rotation: 0 },
                        piece2: { x: 250, y: -66.67, rotation: 180 },
                        piece4: { x: 300, y: -266.67, rotation: 180 },
                        piece5: { x: -100, y: -450, rotation: 0 }
                    }
                },
                { 
                    id: "spot2",
                    type: "triangle",
                    occupied: false,
                    possiblePlacements: {
                        piece1: { x: 550, y: 66.67, rotation: 180 },
                        piece2: { x: 350, y: 0, rotation: 0 },
                        piece4: { x: 400, y: -200, rotation: 0 },
                        piece5: { x: 0, y: -383.33, rotation: 180 }
                    }
                },
                {
                    id: "spot3",
                    type: "triangle",
                    occupied: false,
                    possiblePlacements: {
                        piece1: { x: 650, y: 266.67, rotation: 180 },
                        piece2: { x: 450, y: 200, rotation: 0 },
                        piece4: { x: 500, y: 0, rotation: 0 },
                        piece5: { x: 100, y: -183.33, rotation: 180 }
                    }
                },
                {
                    id: "spot4",
                    type: "triangle",
                    occupied: false,
                    possiblePlacements: {
                        piece1: { x: 550, y: 200, rotation: 0 },
                        piece2: { x: 350, y: 133.33, rotation: 180 },
                        piece4: { x: 400, y: -66.67, rotation: 180 },
                        piece5: { x: 0, y: -250, rotation: 0 }
                    }
                },
                {
                    id: "spot5",
                    type: "largeTriangle",
                    occupied: false,
                    possiblePlacements: {
                        piece3: { x: 500, y: 0, rotation: 0 },
                        piece6: { x: -266.67, y: 133.33, rotation: 180 }
                    }
                },
                {
                    id: "spot6",
                    type: "largeTriangle",
                    occupied: false,
                    possiblePlacements: {
                        piece3: { x: 766.67, y: -133.33, rotation: 180 },
                        piece6: { x: 0, y: 0, rotation: 0 }
                    }
                }

            ]
        },

        {
            name: "rectangle",
            outline: "250,0 250,400 500,400 500,0",
            pieces: [
            { id: "piece1", type: "lgTriangle" ,  points: "250,0 500,0 500,200", color: "#ef5966", inPlace: false, x: -260, y: 225, rotation: 0},
            { id: "piece2", type: "lgPent" , points: "250,0 250,400 400,200 400,120", color: "#A66A3F", inPlace: false, x: 350, y: 0, rotation: 0},
            { id: "piece3", type: "smTriangle" , points: "250,400 400,200 400,400", color: "#f9a000", inPlace: false, x: -250, y: -200, rotation: 0},
            { id: "piece4", type: "smPent" , points: "400,120 400,300 500,300 500,200", color: "#ab64a5", inPlace: false, x: -325, y: 300, rotation: 0},
            { id: "piece5", type: "square" , points: "400,300 400,400 500,400 500,300", color: "#00ffff", inPlace: false, x: 75, y: 150, rotation: 0}
            ],
            solution: [
                { 
                    id: "spot1",
                    type: "lgTriangle",
                    occupied: false,
                    possiblePlacements: {piece1: { x: 0, y: 0, rotation: 0 }}
                },
                { 
                    id: "spot2",
                    type: "lgPent",
                    occupied: false,
                    possiblePlacements: {piece2: { x: 0, y: 0, rotation: 0 }}
                },
                { 
                    id: "spot3",
                    type: "smTriangle",
                    occupied: false,
                    possiblePlacements: {piece3: { x: 0, y: 0, rotation: 0 }}
                },
                { 
                    id: "spot4",
                    type: "smPent",
                    occupied: false,
                    possiblePlacements: {piece4: { x: 0, y: 0, rotation: 0 }}
                },
                { 
                    id: "spot5",
                    type: "square",
                    occupied: false,
                    possiblePlacements: {
                        piece5: { x: 0, y: 0, rotation: 0 }
                    }
                }

            ]
        }

    ];