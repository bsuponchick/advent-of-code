import * as fs from 'fs';
import * as readline from 'readline';
import { determineDistanceBetweenWaypoints } from './2.1.logic';

const args = process.argv;
const debug = args.includes('--debug');
const test = args.includes('--test');

let program: string[] = [];

const execute = () => {
    let totalDistance = 0;
    let currentPosition = 'r';

    program.forEach((instruction) => {
        totalDistance += determineDistanceBetweenWaypoints(currentPosition, instruction);
        currentPosition = instruction;
    });

    console.log(`The total distance travelled is ${totalDistance}`);
}

const parseLine = (line: string) => {
   program = line.split('');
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