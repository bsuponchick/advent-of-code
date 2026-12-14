import * as fs from 'fs';
import * as readline from 'readline';
import { pressButton } from './5.1.logic';

const args = process.argv;
const debug = args.includes('--debug');
const test = args.includes('--test');

let buttons: string[] = [];
let visited: Set<number> = new Set<number>();

const execute = () => {
    console.log(`There are ${buttons.length} buttons`);
    visited.add(0);

    for (let iteration = 0; iteration < 3; iteration++) {
        let currentValues = [...visited];

        currentValues.forEach((value) => {
            buttons.forEach((button) => {
                visited.add(pressButton(button, value));
            });
        });
    }

    // console.log(`There are ${visited.size} possible values, which are ${JSON.stringify([...visited].sort((a, b) => a - b))}`);
    console.log(`The sum of the visited numbers is ${[...visited].reduce((acc, curr) => acc + curr, 0)}`);
}

const parseLine = (line: string) => {
   buttons.push(...line.split(' '));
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