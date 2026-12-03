const WAYPOINTS = ['r', 'o', 'y', 'g', 'b', 'v'];

interface NextInstruction {
    instruction: string;
    distance: number;
}

export class Program {
    instructions: string[];

    constructor (instructions: string[]) {
        this.instructions = instructions;
    }

    getTotalDistanceForProgram = (): number => {
        let totalDistance = 0;
        let currentInstruction = 'r';

        while (this.instructions.length > 0) {
            const nextInstruction = this.getDistanceToNextInstruction(currentInstruction);

            this.instructions.splice(this.instructions.indexOf(nextInstruction.instruction), 1);
            totalDistance += nextInstruction.distance;
            currentInstruction = nextInstruction.instruction;

            // console.log(`Next Instruction is ${currentInstruction}`);
        }

        return totalDistance;
    }

    getDistanceToNextInstruction = (currentInstruction: string): NextInstruction => {
        let currentMaxDistance = 0;
        let currentNextInstruction = '';

        if (this.instructions.indexOf('r') > -1) {
            const distanceToR = this.determineDistanceBetweenWaypoints(currentInstruction, 'r');
            if (distanceToR > currentMaxDistance) {
                currentMaxDistance = distanceToR;
                currentNextInstruction = 'r';
            }
        }

        if (this.instructions.indexOf('o') > -1) {
            const distanceToR = this.determineDistanceBetweenWaypoints(currentInstruction, 'o');
            if (distanceToR > currentMaxDistance) {
                currentMaxDistance = distanceToR;
                currentNextInstruction = 'o';
            }
        }

        if (this.instructions.indexOf('y') > -1) {
            const distanceToY = this.determineDistanceBetweenWaypoints(currentInstruction, 'y');
            if (distanceToY > currentMaxDistance) {
                currentMaxDistance = distanceToY;
                currentNextInstruction = 'y';
            }
        }

        if (this.instructions.indexOf('g') > -1) {
            const distanceToG = this.determineDistanceBetweenWaypoints(currentInstruction, 'g');
            if (distanceToG > currentMaxDistance) {
                currentMaxDistance = distanceToG;
                currentNextInstruction = 'g';
            }
        }

        if (this.instructions.indexOf('b') > -1) {
            const distanceToB = this.determineDistanceBetweenWaypoints(currentInstruction, 'b');
            if (distanceToB > currentMaxDistance) {
                currentMaxDistance = distanceToB;
                currentNextInstruction = 'b';
            }
        }

        if (this.instructions.indexOf('v') > -1) {
            const distanceToV = this.determineDistanceBetweenWaypoints(currentInstruction, 'v');
            if (distanceToV > currentMaxDistance) {
                currentMaxDistance = distanceToV;
                currentNextInstruction = 'v';
            }
        }
        
        return {
            instruction: currentNextInstruction,
            distance: currentMaxDistance
        };
    }

    determineDistanceBetweenWaypoints = (a: string, b: string): number => {
        const indexOfA = WAYPOINTS.indexOf(a);
        const indexOfB = WAYPOINTS.indexOf(b);

        // console.log(`index of ${a} is ${indexOfA}`);
        // console.log(`index of ${b} is ${indexOfB}`);

        if (indexOfA < indexOfB) {
            return indexOfB - indexOfA;
        } else if (b === a) {
            return WAYPOINTS.length;
        } else {
            return (WAYPOINTS.length - indexOfA) + indexOfB;
        }
    }
}