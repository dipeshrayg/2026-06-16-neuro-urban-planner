// script.js

/**
 * @description Simulation logic for the Neuro Urban Planner
 */

const canvas = document.getElementById('simulation-canvas');
const ctx = canvas.getContext('2d');

let populationDensity = 50; // Default population density
let urbanPlanningStrategy = 'strategy1'; // Default strategy

/**
 * Initializes the simulation by setting the initial canvas state.
 * @param {CanvasRenderingContext2D} context - The 2D drawing context for the canvas.
 */
function initSimulation(context) {
    context.fillStyle = '#f0f0f0'; // Background color
    context.fillRect(0, 0, canvas.width, canvas.height); // Fill the canvas with background color
    updateSimulation(); // Initial update
}

/**
 * Updates the simulation based on the current population density and strategy.
 */
function updateSimulation() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear the canvas
    drawUrbanPlan(); // Draw the urban plan based on the current parameters
}

/**
 * Draws the urban plan using the neural network model and urban planning strategy.
 */
function drawUrbanPlan() {
    ctx.fillStyle = 'green'; // Color for residential areas
    const areaSize = populationDensity * 5; // Scale area size based on density

    // Simple representation of urban layout
    for (let x = 0; x < canvas.width; x += areaSize) {
        for (let y = 0; y < canvas.height; y += areaSize) {
            if (urbanPlanningStrategy === 'strategy1') {
                ctx.fillStyle = 'lightblue'; // Commercial areas
            } else if (urbanPlanningStrategy === 'strategy2') {
                ctx.fillStyle = 'lightgreen'; // Parks
            } else if (urbanPlanningStrategy === 'strategy3') {
                ctx.fillStyle = 'orange'; // Mixed-use areas
            }
            ctx.fillRect(x, y, areaSize, areaSize);
        }
    }
}

/**
 * Updates the population density used in the simulation.
 * @param {number} density - The new population density value.
 */
function updatePopulationDensity(density) {
    const numericalDensity = parseInt(density, 10);
    if (numericalDensity >= 1 && numericalDensity <= 100) {
        populationDensity = numericalDensity;
        updateSimulation(); // Update the simulation after changing density
    } else {
        console.error('Invalid population density value.');
    }
}

/**
 * Updates the current urban planning strategy.
 * @param {string} strategy - The selected urban planning strategy.
 */
function updateUrbanPlanningStrategy(strategy) {
    const validStrategies = ['strategy1', 'strategy2', 'strategy3'];
    if (validStrategies.includes(strategy)) {
        urbanPlanningStrategy = strategy;
        updateSimulation(); // Update the simulation after changing strategy
    } else {
        console.error('Invalid urban planning strategy.');
    }
}

/**
 * Runs the simulation and visualizes the results.
 */
function runSimulation() {
    // Currently, this just updates the display; in a real simulation,
    // this could involve more complex computations or model predictions.
    updateSimulation();
    const results = `Simulation has been run with population density ${populationDensity} and strategy ${urbanPlanningStrategy}.\n` +
                   `Current urban plan visualized on canvas.\n` +
                   `Area size is scaled according to the population density.`;
    document.getElementById('simulation-output').textContent = results;
}

// Ensure the simulation updates with initial values
initSimulation(ctx);