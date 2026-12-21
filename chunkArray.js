function chunkArray(arr, size) {
  if (size <= 0) throw new Error("Invalid size");

  const result = [];

  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i,i+size));
  }

  return result;
}

console.log(chunkArray([1,2,3,4,5],2));
