export const extend = (currentSeed: string, step: number): string => {
    let substring = currentSeed.substring((step - 1), (step + step - 1));
    return `${currentSeed}${substring.split('').reverse().join('')}`;
}

export interface IPasswordParams {
    seed: string;
    passwordStart: number;
    passwordLength: number;
}

export const determinePassword = (params: IPasswordParams): string => {
    const { seed, passwordStart, passwordLength } = params;
    const minimumSeedSize = passwordStart + passwordLength;

    let currentSeed = seed;
    let currentStep = 1;

    while (currentSeed.length < minimumSeedSize) {
        currentSeed = extend(currentSeed, currentStep);
        currentStep += 1;

        console.log(`Seed length: ${currentSeed.length}`);
    }

    const actualPassword = currentSeed.substring((passwordStart - 1), (passwordStart - 1 + passwordLength));
    return actualPassword;
}