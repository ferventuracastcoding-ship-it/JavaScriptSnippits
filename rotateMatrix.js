function rotateMatrix(matrix) {
  const n = matrix.length;

  const result = Array.from(
    {length:n},
    () => Array(n)
  );

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      result[c][n-1-r] = matrix[r][c];
    }
  }

  return result;
}

console.log(rotateMatrix([[1,2],[3,4]]));
