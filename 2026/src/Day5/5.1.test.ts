import { describe, expect, test } from '@jest/globals';
import { pressButton } from './5.1.logic';

describe('Day 5 - Part 1', () => {
    describe(`When the pressButton function is called...`, () => {
        test(`with [3] and current 0, it should return 3`, () => {
            expect(pressButton('[3]', 0)).toBe(3);
        });

        test(`with [3] and current 3, it should return 33`, () => {
            expect(pressButton('[3]', 3)).toBe(33);
        });

        test(`with [*11] and current 0, it should return 0`, () => {
            expect(pressButton('[*11]', 0)).toBe(0);
        });

        test(`with [*11] and current 123, it should return 1353`, () => {
            expect(pressButton('[*11]', 123)).toBe(1353);
        });

        test(`with [/7] and current 118, it should return 16`, () => {
            expect(pressButton('[/7]', 118)).toBe(16);
        });

        test(`with [/7] and current 16, it should return 2`, () => {
            expect(pressButton('[/7]', 16)).toBe(2);
        });

        test(`with [1->8] and current 101, it should return 808`, () => {
            expect(pressButton('[1->8]', 101)).toBe(808);
        });

        test(`with [0->8] and current 0, it should return 8`, () => {
            expect(pressButton('[0->8]', 0)).toBe(8);
        });

        test(`with [oct] and current 123, it should return 173`, () => {
            expect(pressButton('[oct]', 123)).toBe(173);
        });

        test(`with [oct] and current 173, it should return 255`, () => {
            expect(pressButton('[oct]', 173)).toBe(255);
        });

        test(`with [bksp] and current 26, it should return 2`, () => {
            expect(pressButton('[bksp]', 26)).toBe(2);
        });

        test(`with [bksp] and current 2, it should return 0`, () => {
            expect(pressButton('[bksp]', 2)).toBe(0);
        });

        test(`with [bksp] and current 0, it should return 0`, () => {
            expect(pressButton('[bksp]', 0)).toBe(0);
        });
    });
});