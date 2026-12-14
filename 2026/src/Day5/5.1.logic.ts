export const append = (curr: number, val: number): number => {
    if (curr === 0) {
        return val;
    }

    return Number.parseInt(`${curr}${val}`);
}

export const mult = (curr: number, val: number): number => {
    return curr * val;
}

export const div = (curr: number, val: number): number => {
    return Math.floor(curr / val);
}

export const replace = (curr: number, a: number, b: number): number => {
    const regex = new RegExp(`${a}`, 'g');
    return Number.parseInt(`${curr}`.replace(regex, `${b}`));
}

export const oct = (curr: number): number => {
    return Number.parseInt(curr.toString(8));
}

export const bksp = (curr: number): number => {
    const trimmed = `${curr}`.slice(0, -1);
    if (trimmed.length > 0) {
        return Number.parseInt(trimmed);
    } else {
        return 0;
    }
}

export const pressButton = (button: string, curr: number): number => {
    const label = button.replace('[', '').replace(']', '');

    if (label.indexOf('*') > -1) {
        const multiplier = Number.parseInt(label.replace('*', ''));
        return mult(curr, multiplier);
    } else if (label.indexOf('/') > -1) {
        const divisor = Number.parseInt(label.replace('/', ''));
        return div(curr, divisor);
    } else if (label.indexOf('->') > -1) {
        const [a, b] = label.split('->');
        return replace(curr, Number.parseInt(a), Number.parseInt(b));
    } else if (label === 'oct') {
        return oct(curr);
    } else if (label === 'bksp') {
        return bksp(curr);
    } else {
        return append(curr, Number.parseInt(label));
    }
}