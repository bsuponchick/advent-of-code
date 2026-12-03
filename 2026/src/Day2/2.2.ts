import * as fs from 'fs';
import * as readline from 'readline';
import { Program } from './2.2.logic';

const args = process.argv;
const debug = args.includes('--debug');
const test = args.includes('--test');

let program: Program;

const execute = () => {
    let totalDistance = program.getTotalDistanceForProgram();
    
    console.log(`The total distance travelled is ${totalDistance}`);
}

const parseLine = (line: string) => {
   program = new Program(line.split(''));
};

const lineReader = readline.createInterface({
    input: fs.createReadStream(test ? './test2.txt' : './input.txt')
});

lineReader.on('line', (line: string) => {
    parseLine(line);
}).on('close', () => {
    execute();
});

export {};