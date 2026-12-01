import { getProduct } from './1.1.logic';
import { getThreeLeastCommonValues } from './1.2.logic';

const args = process.argv;
const debug = args.includes('--debug');
const test = args.includes('--test');

const values: number[] = [];

const execute = () => {
    const leastCommonValues = getThreeLeastCommonValues(values);
    console.log(`The least common values are ${JSON.stringify(leastCommonValues)}`);

    console.log(`The product of the least common values is ${getProduct(leastCommonValues)}`);
}

const parseLine = (line: string) => {
   values.push(Number.parseInt(line));
};

var lineReader = require('readline').createInterface({
    input: require('fs').createReadStream(test ? './test.txt' : './input.txt')
});

lineReader.on('line', (line) => {
    parseLine(line);
}).on('close', () => {
    execute();
});

export {};