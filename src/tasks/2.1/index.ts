import { task, mod } from '../../helpers';

const COLORS = 'roygbv';

export default task(__dirname, {
    sampleAnswer: 16,
    solve: (input) => {
        let pos = 0; // start on red
        let total = 0;
        for (const c of input.trim()) {
            const target = COLORS.indexOf(c);
            total += mod(target - pos - 1, COLORS.length) + 1; // 1..6, same color -> 6
            pos = target;
        }
        return total;
    },
});
