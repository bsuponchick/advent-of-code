import { describe, expect, test } from '@jest/globals';
import { countPossibleSquares } from './3.1.logic';

describe('Day 3 - Part 1', () => {
    describe(`When the countPossibleSquares function is called...`, () => {
        test(`Should return 1 with the first sample input`, () => {
            expect(countPossibleSquares([['#', '.', '.', '.', '#'],['.', '.', '.', '.', '.'],['.', '.', '.', '.', '.'],['.', '.', '.', '.', '.'],['#', '.', '.', '.', '#']])).toBe(1);
        });

        test(`Should return 1 with the second sample input`, () => {
            expect(countPossibleSquares([['.', '#', '.', '.', '#'],['.', '.', '.', '.', '.'],['.', '.', '.', '.', '.'],['.', '#', '.', '.', '#'],['.', '.', '.', '.', '.']])).toBe(1);
        });

        test(`Should return 1 with the third sample input`, () => {
            expect(countPossibleSquares([['.', '.', '.', '.', '.'],['.', '.', '.', '.', '.'],['.', '#', '#', '.', '.'],['.', '#', '#', '.', '.'],['.', '.', '.', '.', '.']])).toBe(1);
        });

        test(`Should return 2 with the fourth sample input`, () => {
            expect(countPossibleSquares([['#', '.', '.', '#'],['.', '#', '#', '.'],['.', '#', '#', '.'],['#', '.', '.', '#']])).toBe(2);
        });

        test(`Should return 2 with the fifth sample input`, () => {
            expect(countPossibleSquares([['#', '.', '.', '.', '#'],['.', '.', '.', '.', '.'],['.', '.', '#', '.', '#'],['.', '.', '.', '.', '.'],['#', '.', '#', '.', '#']])).toBe(2);
        });

        test(`Should return 2 with the sixth sample input`, () => {
            expect(countPossibleSquares([['#', '.', '.', '.', '#', '.', '.'],['.', '.', '.', '.', '.', '.', '.'],['.', '.', '#', '.', '.', '.', '#'],['.', '.', '.', '.', '.', '.', '.'],['#', '.', '.', '.', '#', '.', '.'],['.', '.', '.', '.', '.', '.', '.'],['.', '.', '#', '.', '.', '.', '#']])).toBe(2);
        });

        test(`Should return 5 with the seventh sample input`, () => {
            expect(countPossibleSquares([['#', '.', '#', '.', '#'],['.', '.', '.', '.', '.'],['#', '.', '#', '.', '#'],['.', '.', '.', '.', '.'],['#', '.', '#', '.', '#']])).toBe(5);
        });

        test(`Should return 30 with the seventh sample input`, () => {
            expect(countPossibleSquares([['#', '#', '#', '#', '#'],['#', '#', '#', '#', '#'],['#', '#', '#', '#', '#'],['#', '#', '#', '#', '#'],['#', '#', '#', '#', '#']])).toBe(30);
        });
    });
});