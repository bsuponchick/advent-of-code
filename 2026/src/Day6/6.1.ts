import * as fs from 'fs';
import * as readline from 'readline';
import { findCornersOfGraph, findCenterOfGraph } from './6.1.logic';
import { Node, Edge, Graph } from '../utils/dijkstra/dijkstra';

const args = process.argv;
const debug = args.includes('--debug');
const test = args.includes('--test');

const graph = new Graph();

const execute = () => {
    console.log(`There are ${graph.nodes.length} nodes in the graph`);

    const corners = findCornersOfGraph(graph);
    const center = findCenterOfGraph(graph);
    console.log(`The corners of the graph are ${JSON.stringify(corners.map((c) => c.id))}`);
    if (center === null) {
        console.log(`Logic failure, center not detected.`);
    } else {
        console.log(`The center of the graph is ${center.id}`);
    }
};

const parseLine = (line: string) => {
    const [id, connections] = line.split('-');
    const connectedIds = connections.split(',');

    let currentNode = graph.getNode(id);

    if (currentNode === undefined) {
        currentNode = new Node({ id });
        graph.addNode(currentNode);
    }

    connectedIds.forEach((connectedId) => {
        let connectedNode = graph.getNode(connectedId);

        if (connectedNode === undefined) {
            connectedNode = new Node({ id: connectedId });
            graph.addNode(connectedNode);
        }

        graph.addEdge(new Edge({
            start: currentNode,
            end: connectedNode,
            weight: 1
        }));
    });
};

const lineReader = readline.createInterface({
    input: fs.createReadStream(test ? './test.txt' : './input.txt'),
});

lineReader
    .on('line', (line: string) => {
        parseLine(line);
    })
    .on('close', () => {
        execute();
    });

export {};
