import * as fs from 'fs';
import * as readline from 'readline';
import { add } from './11.2.logic';

const args = process.argv;
const debug = args.includes('--debug');
const test = args.includes('--test');

let message: string = '';

const execute = () => {
    console.log(`The message is ${message}`);
    console.log(`Get ready for AoC 2026!`);
}

const parseLine = (line: string) => {
   message = line;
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