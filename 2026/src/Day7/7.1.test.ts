import { describe, expect, test } from '@jest/globals';
import { getMidpoint } from './7.1.logic';

describe('Day 7 - Part 1', () => {
    describe(`When the getMidpoint function is called...`, () => {
        test(`with { 10623, 13546 } and { 10379, 138888 }, it should return { 10501, 13717 }`, () => {
            expect(getMidpoint({ x: 10623, y: 13546 }, { x: 10379, y: 13888 })).toEqual({ x: 10501, y: 13717 });
        });
    });
});