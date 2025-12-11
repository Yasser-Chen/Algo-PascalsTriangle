/**
 * @param {number} numRows
 * @return {number[][]}
 */
var generate = function (numRows) {
    if (numRows == 1) return [[1]];
    if (numRows == 2) return [[1], [1, 1]];

    let output = [[1], [1, 1]];

    for (let i = 2; i < numRows; i++) {
        let collected = [1];
        for (let j = 0; j <= i - 2; j++) {
            collected.push(output[i - 1][j] + output[i - 1][j + 1]);
        }
        collected.push(1);
        output.push(collected);
    }

    return output;
};