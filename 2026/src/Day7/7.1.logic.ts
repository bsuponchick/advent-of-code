import { Coordinate } from '../utils/interfaces/coordinate';

export const getMidpoint = (x: Coordinate, y: Coordinate): Coordinate => {
    return {
        x: (x.x + y.x) / 2,
        y: (x.y + y.y) / 2
    };
}

export const shift = (start: Coordinate, amount: Coordinate): Coordinate => {
    return { 
        x: start.x + amount.x,
        y: start.y + amount.y
    };
}

export const getCoordinate = (id: string, instructions: Map<string, string>): Coordinate => {
    const instruction = instructions.get(id);

    if (instruction === undefined) {
        console.log(`Invalid instruction for id ${id}`);
        throw new Error(`Invalid instruction`);
    }

    if (instruction.indexOf('at') > -1) {
        const parts = instruction.replace('at ', '').split(',');
        return {
            x: Number.parseInt(parts[0]),
            y: Number.parseInt(parts[1])
        };
    } else if (instruction.indexOf('from') > -1) {
        const parts = instruction.split(' ');
        const amountParts = parts[0].split(',');
        const amount = {
            x: Number.parseInt(amountParts[0].replace('+', '')),
            y: Number.parseInt(amountParts[1].replace('+', ''))
        };

        // Recursion here...careful...
        return shift(getCoordinate(parts[2], instructions), amount);
    } else {
        // Should be the between case
        const parts = instruction.split(' ');

        // Recursion here...careful...
        return getMidpoint(getCoordinate(parts[1], instructions), getCoordinate(parts[3], instructions));
    }
}