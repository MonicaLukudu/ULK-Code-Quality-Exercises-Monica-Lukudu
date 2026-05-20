// function calculateMatrixSum(matrix) {
//   var sum = 0;
//   for (var i = 0; i < matrix.length; i++)
//     for (var j = 0; j < matrix[i].length; j++)
//       sum += matrix[i][j];
//   return sum;
// }

const calculateMatrixSum = matrix => {
    let sum = 0;
    for (let row of matrix)
        for(let column of row)
            sum +=column;
    return sum;
}

console.log(calculateMatrixSum([[1,2,3,4],[5,6,7,8]]));
