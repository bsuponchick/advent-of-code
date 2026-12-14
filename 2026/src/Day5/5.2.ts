import * as fs from 'fs';
import * as readline from 'readline';
import { pressButton } from './5.1.logic';

const args = process.argv;
const debug = args.includes('--debug');
const test = args.includes('--test');

let buttons: string[] = [];
const visited: Set<number> = new Set<number>();
const cache: Set<number> = new Set<number>();
const stillValid: Set<number> = new Set<number>();

const execute = () => {
    visited.add(0);
    stillValid.add(0);
    cache.add(0);

    while (stillValid.size > 0) {
        const toBeChecked = [...stillValid];
        console.log(`There are still ${stillValid.size} values to check...`);
        stillValid.clear();

        toBeChecked.forEach((value) => {
            buttons.forEach((button) => {
                const newValue = pressButton(button, value);
                if (newValue < 10000 && (cache.has(newValue) === false)) {
                    stillValid.add(newValue);
                    visited.add(newValue);
                    cache.add(newValue);
                }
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