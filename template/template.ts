import * as fs from 'fs';
import * as readline from 'readline';
const args = process.argv;
const debug = args.includes('--debug');
const test = args.includes('--test');

const execute = () => {
    // This is where you add your code
}

const parseLine = (line: string) => {
    // Include line parsing logic here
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