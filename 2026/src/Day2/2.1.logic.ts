const waypoints = ['r', 'o', 'y', 'g', 'b', 'v'];

export const determineDistanceBetweenWaypoints = (a: string, b: string): number => {
    const indexOfA = waypoints.indexOf(a);
    const indexOfB = waypoints.indexOf(b);

    // console.log(`index of ${a} is ${indexOfA}`);
    // console.log(`index of ${b} is ${indexOfB}`);

    if (indexOfA < indexOfB) {
        return indexOfB - indexOfA;
    } else if (b === a) {
        return waypoints.length;
    } else {
        return (waypoints.length - indexOfA) + indexOfB;
    }
}