import { describe, expect, test } from '@jest/globals';
import { determineDistanceBetweenWaypoints } from './2.1.logic';

describe('Day 2 - Part 1', () => {
    describe(`When the determineDistanceBetweenWaypoints function is called...`, () => {
        test(`with r and o, it should return 1`, () => {
            expect(determineDistanceBetweenWaypoints('r', 'o')).toBe(1);
        });

        test(`with o and b, it should return 3`, () => {
            expect(determineDistanceBetweenWaypoints('o', 'b')).toBe(3);
        });

        test(`with b and b, it should return 6`, () => {
            expect(determineDistanceBetweenWaypoints('b', 'b')).toBe(6);
        });
    });
});