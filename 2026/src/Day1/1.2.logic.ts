export const getLeastCommonValue = (valueMap: Map<number, number>): number => {
    let smallestValue = -1;
    let countOfSmallestValue = Number.MAX_SAFE_INTEGER;

    for (const [key, value] of valueMap.entries()) {
        if (value < countOfSmallestValue) {
            smallestValue = key;
            countOfSmallestValue = value;
        }
    }

    return smallestValue;
}

export const getThreeLeastCommonValues = (values: number[]): number[] => {
    const valueMap: Map<number, number> = new Map();

    values.forEach((value) => {
        if (valueMap.has(value)) {
            valueMap.set(value, (valueMap.get(value) || 0) + 1);
        } else {
            valueMap.set(value, 1);
        }
    });

    const leastCommonValues: number[] = [];

    for (let i = 0; i < 3; i++) {
        const leastCommonValue = getLeastCommonValue(valueMap);
        leastCommonValues.push(leastCommonValue);
        valueMap.delete(leastCommonValue);
    }

    return leastCommonValues;
}