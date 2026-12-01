export const getMostCommonValue = (valueMap: Map<number, number>): number => {
    let largestValue = -1;
    let countOfLargestValue = 0;

    for (const [key, value] of valueMap.entries()) {
        if (value > countOfLargestValue) {
            largestValue = key;
            countOfLargestValue = value;
        }
    }

    return largestValue;
}

export const getThreeMostCommonValues = (values: number[]): number[] => {
    const valueMap: Map<number, number> = new Map();

    values.forEach((value) => {
        if (valueMap.has(value)) {
            valueMap.set(value, (valueMap.get(value) || 0) + 1);
        } else {
            valueMap.set(value, 1);
        }
    });

    const mostCommonValues: number[] = [];

    for (let i = 0; i < 3; i++) {
        const mostCommonValue = getMostCommonValue(valueMap);
        mostCommonValues.push(mostCommonValue);
        valueMap.delete(mostCommonValue);
    }

    return mostCommonValues;
}

export const getProduct = (numbers: number[]): number => {
    return numbers.reduce((acc, current) => acc * current, 1);
}