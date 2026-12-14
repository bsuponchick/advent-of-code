export const countPossibleSquares = (map: string[][]): number => {
    let countOfSquares = 0;

    for (let row = 0; row < map.length; row++) {
        for (let col = 0; col < map[row].length; col++) {
            // Identify a potential upper left corner
            if (map[row][col] === '#') {
                // Start going to the right looking for another '#'
                for (let right = col + 1; right < map[row].length; right++) {
                    if (map[row][right] === '#') {
                        // Now we need to check whether both bottom corners are '#' as well
                        let distance = right - col;

                        if ((row + distance < map.length) && (map[row + distance][col] === '#') && (map[row + distance][right] === '#')) {
                            // Square identified
                            countOfSquares += 1;
                        }
                    }
                }
            }
        }
    }

    return countOfSquares;
}