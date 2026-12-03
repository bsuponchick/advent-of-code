import { describe, expect, test } from '@jest/globals';
import { Program } from './2.2.logic';

describe('Day 2 - Part 2', () => {
    describe(`When the getTotalDistanceForProgram function is called...`, () => {
        test(`with rybryb, it should return 32`, () => {
            const program = new Program('rybryb'.split(''));
            expect(program.getTotalDistanceForProgram()).toBe(32);
        });

        test(`with vrvbvg, it should return 33`, () => {
            const program = new Program('vrvbvg'.split(''));
            expect(program.getTotalDistanceForProgram()).toBe(33);
        });

        test(`with groovyyoyo, it should return 55`, () => {
            const program = new Program('groovyyoyo'.split(''));
            expect(program.getTotalDistanceForProgram()).toBe(55);
        });

        test(`with roygbvroygbvroygbv, it should return 103`, () => {
            const program = new Program('roygbvroygbvroygbv'.split(''));
            expect(program.getTotalDistanceForProgram()).toBe(103);
        });
    });
});