import { task, lines } from '../../helpers';

export default task(__dirname, {
    sampleAnswer: 186276,
    solve: (input) => {
        const counts = new Map<number, number>();
        for (const id of lines(input).map(Number)) counts.set(id, (counts.get(id) ?? 0) + 1);
        return [...counts]
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .reduce((product, [id]) => product * id, 1);
    },
});
