import { task, toGrid, key } from '../../helpers';

export default task(__dirname, {
    sampleAnswer: 196,
    solve: (input) => {
        const trees: [number, number][] = [];
        toGrid(input.trim()).forEach((row, y) => row.forEach((c, x) => c === '#' && trees.push([y, x])));
        const has = new Set(trees.map(([y, x]) => key(y, x)));
        // Walking a square's corners in one rotational direction, its edges are v, rot(v), rot²(v), rot³(v):
        // exactly one of them has dx > 0, dy >= 0. Starting only from that edge counts each square once.
        let count = 0;
        for (const [y, x] of trees)
            for (const [y2, x2] of trees) {
                const dy = y2 - y, dx = x2 - x;
                if (dx <= 0 || dy < 0) continue;
                // rot(dy, dx) = (dx, -dy)
                if (has.has(key(y2 + dx, x2 - dy)) && has.has(key(y + dx, x - dy))) count++;
            }
        return count;
    },
});
