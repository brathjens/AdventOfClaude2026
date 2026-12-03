import { task, toGrid } from '../../helpers';

export default task(__dirname, {
    sampleAnswer: 30,
    solve: (input) => {
        const grid = toGrid(input.trim());
        const tree = (y: number, x: number) => grid[y]?.[x] === '#';
        let count = 0;
        for (let y = 0; y < grid.length; y++)
            for (let x = 0; x < grid[y].length; x++) {
                if (!tree(y, x)) continue;
                // (y, x) is the top-left corner; try every side length d
                for (let d = 1; y + d < grid.length && x + d < grid[y].length; d++)
                    if (tree(y, x + d) && tree(y + d, x) && tree(y + d, x + d)) count++;
            }
        return count;
    },
});
