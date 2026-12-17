export interface IPasswordParams {
    seed: string;
    passwordStart: number;
    passwordLength: number;
}

/**
 * The string is never built. Step k appends the characters at positions
 * k-1 .. 2k-2 (0-indexed), reversed. So every character after the seed is a
 * copy of an earlier one, and we can trace any position back into the seed.
 *
 * While the string is short, step k can't supply all k characters, so those
 * early blocks are shorter. Once the string is long enough, step k always
 * appends exactly k characters, and the block starts follow a formula.
 */
export class ExpansionTracer {
    private readonly seed: string;

    // Early steps, where block k is shorter than k. Index k-1 holds step k.
    private readonly earlyStarts: number[] = [];
    private readonly earlyLengths: number[] = [];

    // Once every block is full, step k's block starts at c + k(k-1)/2.
    private readonly fullFromPosition: number;
    private readonly c: number;

    constructor(seed: string) {
        if (seed.length < 2) {
            // A 1-char seed grows by one copy of itself per step and never
            // reaches the full-block phase. Every character is seed[0].
            throw new Error('Seed must be at least 2 characters long');
        }
        this.seed = seed;

        let length = seed.length;
        let step = 1;
        // Block k is full once the string holds positions up to 2k-2.
        while (length < 2 * step - 1) {
            const blockLength = Math.min(step, length - (step - 1));
            this.earlyStarts.push(length);
            this.earlyLengths.push(blockLength);
            length += blockLength;
            step += 1;
        }

        this.fullFromPosition = length;
        this.c = length - (step * (step - 1)) / 2;
    }

    /** Character at a 0-indexed position of the fully expanded string. */
    charAt(position: number): string {
        let p = position;

        while (p >= this.seed.length) {
            const { step, start, length } = this.findBlock(p);
            const offset = p - start;
            // The block is a reversed copy of positions step-1 .. step-1+length-1.
            p = step - 1 + (length - 1 - offset);
        }

        return this.seed[p];
    }

    /** Which step's appended block contains position p (p >= seed length). */
    private findBlock(p: number): { step: number; start: number; length: number } {
        if (p < this.fullFromPosition) {
            let step = 1;
            while (step < this.earlyStarts.length && this.earlyStarts[step] <= p) {
                step += 1;
            }
            return { step, start: this.earlyStarts[step - 1], length: this.earlyLengths[step - 1] };
        }

        // Largest k with c + k(k-1)/2 <= p, from the quadratic formula.
        // Math.sqrt can be off by one at large p, so nudge k into place.
        const blockStart = (k: number) => this.c + (k * (k - 1)) / 2;
        let step = Math.floor((1 + Math.sqrt(1 + 8 * (p - this.c))) / 2);
        while (blockStart(step) > p) step -= 1;
        while (blockStart(step + 1) <= p) step += 1;

        return { step, start: blockStart(step), length: step };
    }
}

export const determinePassword = (params: IPasswordParams): string => {
    const { seed, passwordStart, passwordLength } = params;

    if (seed.length === 1) {
        return seed.repeat(passwordLength);
    }

    const tracer = new ExpansionTracer(seed);
    let password = '';
    for (let i = 0; i < passwordLength; i++) {
        // passwordStart is 1-indexed.
        password += tracer.charAt(passwordStart - 1 + i);
    }
    return password;
};
