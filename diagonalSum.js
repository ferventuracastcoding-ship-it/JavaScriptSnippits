function diagonalSum(matrix) {
  let sum = 0;
  const n = matrix.length;

  for (let i = 0; i < n; i++) {
    sum += matrix[i][i];
    if (i !== n-1-i) {
      sum += matrix[i][n-1-i];
    }
  }

  return sum;
}

console.log(diagonalSum([[1,2,3],[4,5,6],[7,8,9]]));
