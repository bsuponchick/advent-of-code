import * as fs from 'fs';
import * as readline from 'readline';
import { getCoordinate } from './7.1.logic';

const args = process.argv;
const debug = args.includes('--debug');
const test = args.includes('--test');

const instructions: Map<string, string> = new Map<string, string>();

const execute = () => {
    console.log(`There are ${instructions.size} instructions`);
    console.log(`SHOVEL's instruction is ${instructions.get('SHOVEL')}`);
    const coordinateOfShovel = getCoordinate('SHOVEL', instructions);

    console.log(`The coordinate of SHOVEL is ${JSON.stringify(coordinateOfShovel)}`);
}

const parseLine = (line: string) => {
   const parts = line.split(' is ');
   instructions.set(parts[0], parts[1]);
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