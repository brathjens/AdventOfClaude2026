import { task } from '../../helpers';

// a period p fits if every residue class mod p holds at most one known color
const fits = (s: string, p: number) => {
    const slot: string[] = [];
    return [...s].every((c, i) => c === '?' || (slot[i % p] ??= c) === c);
};

export default task(__dirname, {
    sampleAnswer: 16,
    solve: (input) => {
        const s = input.replace(/\s/g, '');
        let p = 1;
        while (!fits(s, p)) p++;
        return p;
    },
});
