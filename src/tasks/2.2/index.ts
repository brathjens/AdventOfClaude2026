import { task, mod } from '../../helpers';

const COLORS = 'roygbv';
const N = COLORS.length;

/** Greedy: before each move, pick the remaining color that sends the robot furthest. */
export default task(__dirname, {
    sampleAnswer: 32,
    solve: (input) => {
        const counts = new Array<number>(N).fill(0);
        for (const c of input.trim()) counts[COLORS.indexOf(c)]++;

        let pos = 0; // start on red
        let total = 0;
        for (let left = input.trim().length; left > 0; left--) {
            // distance 6 (same color), 5 (previous color), ... 1 (next color)
            for (let dist = N; dist >= 1; dist--) {
                const target = mod(pos + dist, N);
                if (counts[target] > 0) {
                    counts[target]--;
                    total += dist;
                    pos = target;
                    break;
                }
            }
        }
        return total;
    },
});
