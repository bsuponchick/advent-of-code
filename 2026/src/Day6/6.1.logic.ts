import { Graph, Node } from '../utils/dijkstra/dijkstra';

export const findCornersOfGraph = (graph: Graph): Node[] => {
    const corners: Node[] = [];

    graph.nodes.forEach((node) => {
        if (node.edges.length === 2) {
            corners.push(node);
        }
    });

    return corners;
}

export const findCenterOfGraph = (graph: Graph): Node | null => {
    const corners = findCornersOfGraph(graph);
    let center: Node | null = null;

    for (const node of graph.nodes) {
        // console.log(`Checking ${node.id}...`);

        const distancesToCorners = corners.map((corner) => {
            return graph.findShortestPath(node, corner).distance;
        });

        // console.log(`The distances to the corners is ${JSON.stringify(distancesToCorners)}`)
        if (distancesToCorners.every((val) => val === distancesToCorners[0])) {
            // console.log(`Center detected: ${node.id}`);
            center = node;
            break;
        }
    }

    return center;
}