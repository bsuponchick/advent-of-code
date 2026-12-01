import { createGraph } from './13.2.logic';
// import { visitNodesWithinSteps } from './13.2.logic';

const args = process.argv;
const debug = args.includes('--debug');
const test = args.includes('--test');

let message: string = '';

const execute = () => {
    const graph = createGraph(50, 50, test ? 10 : 1364);
    const startingNode = graph.getNode('1,1');
    // visitNodesWithinSteps(startingNode, 50);

    const visitedNodes = graph.nodes.filter((node) => node.visited);
    console.log(`There are ${visitedNodes.length} visited nodes`);
}

const parseLine = (line: string) => {
   message = line;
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