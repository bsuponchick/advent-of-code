import { describe, expect, test } from '@jest/globals';
import { extend, determinePassword } from './8.1.logic';

describe('Day 8 - Part 1', () => {
    describe(`When the extend function is called...`, () => {
        test(`with 'abcde' and 1, it should return 'abcdea`, () => {
            expect(extend('abcde', 1)).toBe('abcdea');
        });

        test(`with 'abcdea' and 2, it should return 'abcdeacb`, () => {
            expect(extend('abcdea', 2)).toBe('abcdeacb');
        });

        test(`with 'abcdeacb' and 3, it should return 'abcdeacbedc`, () => {
            expect(extend('abcdeacb', 3)).toBe('abcdeacbedc');
        });

        test(`with 'abcdeacbedc' and 4, it should return 'abcdeacbedccaed`, () => {
            expect(extend('abcdeacbedc', 4)).toBe('abcdeacbedccaed');
        });

        test(`with 'abcdeacbedccaed' and 5, it should return 'abcdeacbedccaedebcae`, () => {
            expect(extend('abcdeacbedccaed', 5)).toBe('abcdeacbedccaedebcae');
        });

        test(`with 'abcdeacbedccaedebcae' and 6, it should return 'abcdeacbedccaedebcaecdebca`, () => {
            expect(extend('abcdeacbedccaedebcae', 6)).toBe('abcdeacbedccaedebcaecdebca');
        });

        test(`with 'abcdeacbedccaedebcaecdebca' and 7, it should return 'abcdeacbedccaedebcaecdebcaaccdebc`, () => {
            expect(extend('abcdeacbedccaedebcaecdebca', 7)).toBe('abcdeacbedccaedebcaecdebcaaccdebc');
        });

        test(`with 'abcdeacbedccaedebcaecdebcaaccdebc' and 8, it should return 'abcdeacbedccaedebcaecdebcaaccdebcdeaccdeb`, () => {
            expect(extend('abcdeacbedccaedebcaecdebcaaccdebc', 8)).toBe('abcdeacbedccaedebcaecdebcaaccdebcdeaccdeb');
        });

        test(`with 'abcdeacbedccaedebcaecdebcaaccdebcdeaccdeb' and 9, it should return 'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccde`, () => {
            expect(extend('abcdeacbedccaedebcaecdebcaaccdebcdeaccdeb', 9)).toBe(
                'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccde',
            );
        });

        test(`with 'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccde' and 10, it should return 'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccd`, () => {
            expect(extend('abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccde', 10)).toBe(
                'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccd',
            );
        });

        test(`with 'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccd' and 11, it should return 'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccdceacbedeacc`, () => {
            expect(extend('abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccd', 11)).toBe(
                'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccdceacbedeacc',
            );
        });
    });

    describe(`When the determinePassword function is called...`, () => {
        test(`with 'abcde', start of 60 and length of 8, it should return 'dceacbed`, () => {
            expect(
                determinePassword({
                    seed: 'abcde',
                    passwordStart: 60,
                    passwordLength: 8,
                }),
            ).toBe('dceacbed');
        });
    });
});
