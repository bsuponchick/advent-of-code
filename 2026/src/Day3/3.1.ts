import * as fs from 'fs';
import * as readline from 'readline';
import { countPossibleSquares } from './3.1.logic';

const args = process.argv;
const debug = args.includes('--debug');
const test = args.includes('--test');

let grid: string[][] = [];

const execute = () => {
    const countOfSquares = countPossibleSquares(grid);

    console.log(`There are ${countOfSquares} squares in the grid.`);
}

const parseLine = (line: string) => {
   grid.push(line.split(''));
};

const lineReader = readline.createInterface({
    input: fs.createReadStream(test ? './test.txt' : './input.txt')
});

lineReader.on('line', (line: string) => {
    parseLine(line);
}).on('close', () => {
    execute();
});

export {};