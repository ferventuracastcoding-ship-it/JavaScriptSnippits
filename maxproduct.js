function maxProduct(arr) {
  let max = arr[0];
  let min = arr[0];
  let answer = arr[0];

  for (let i = 1; i < arr.length; i++) {
    const num = arr[i];

    if (num < 0) [max,min] = [min,max];

    max = Math.max(num,max*num);
    min = Math.min(num,min*num);

    answer = Math.max(answer,max);
  }

  return answer;
}

console.log(maxProduct([2,3,-2,4]));
