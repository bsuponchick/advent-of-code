import * as fs from 'fs';
import * as readline from 'readline';
import { determinePassword, IPasswordParams } from './8.2.logic';

const args = process.argv;
const debug = args.includes('--debug');
const test = args.includes('--test');

let params: IPasswordParams = {
    seed: '',
    passwordStart: 0,
    passwordLength: 0
};

const execute = () => {
    const password = determinePassword(params);
    console.log(`The password is ${password}`);
}

const parseLine = (line: string) => {
   if (line.indexOf('Seed:') > -1) {
        params.seed = line.replace('Seed: ', '');
   } else if (line.indexOf('Password start:') > -1) {
        params.passwordStart = Number.parseInt(line.replace('Password start: ', '')) + 100000000000000;
   } else {
        params.passwordLength = Number.parseInt(line.replace('Password length: ', ''));
   }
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