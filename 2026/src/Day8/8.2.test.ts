import { describe, expect, test } from '@jest/globals';
import { extend } from './8.1.logic';
import { determinePassword, ExpansionTracer } from './8.2.logic';

// The part 1 approach: build the whole string. Only usable for small sizes.
const buildExpanded = (seed: string, minimumLength: number): string => {
    let current = seed;
    let step = 1;
    while (current.length < minimumLength) {
        current = extend(current, step);
        step += 1;
    }
    return current;
};

describe('Day 8 - Part 2', () => {
    describe('When charAt is called...', () => {
        test.each(['ab', 'abcde', 'fstqncjw', 'xyzzyabcdefghij'])(
            `with seed '%s', it should match the built string for the first 5000 positions`,
            (seed) => {
                const expanded = buildExpanded(seed, 5000);
                const tracer = new ExpansionTracer(seed);
                for (let p = 0; p < 5000; p++) {
                    expect(tracer.charAt(p)).toBe(expanded[p]);
                }
            }
        );
    });

    describe('When determinePassword is called...', () => {
        test(`with the test input, it should return 'dceacbed'`, () => {
            expect(determinePassword({ seed: 'abcde', passwordStart: 60, passwordLength: 8 })).toBe('dceacbed');
        });

        test(`with a 1-char seed, it should repeat that char`, () => {
            expect(determinePassword({ seed: 'z', passwordStart: 1000, passwordLength: 4 })).toBe('zzzz');
        });

        test('with a 15-digit start, it should return quickly', () => {
            const password = determinePassword({ seed: 'fstqncjw', passwordStart: 123456789012345, passwordLength: 16 });
            expect(password).toHaveLength(16);
        });
    });
});
