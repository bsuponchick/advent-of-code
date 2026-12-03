import * as fs from 'fs';
import * as readline from 'readline';
import { getThreeMostCommonValues, getProduct } from './1.1.logic';

const args = process.argv;
const debug = args.includes('--debug');
const test = args.includes('--test');

const values: number[] = [];

const execute = () => {
    const mostCommonValues = getThreeMostCommonValues(values);
    console.log(`The most common values are ${JSON.stringify(mostCommonValues)}`);

    console.log(`The product of the most common values is ${getProduct(mostCommonValues)}`);
}

const parseLine = (line: string) => {
   values.push(Number.parseInt(line));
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