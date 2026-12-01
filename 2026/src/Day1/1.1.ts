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

var lineReader = require('readline').createInterface({
    input: require('fs').createReadStream(test ? './test.txt' : './input.txt')
});

lineReader.on('line', (line) => {
    parseLine(line);
}).on('close', () => {
    execute();
});

export {};