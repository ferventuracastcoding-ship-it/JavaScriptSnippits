function removeElement(arr, target) {
  return arr.filter(num => num !== target);
}

console.log(removeElement([1,2,3,2,4],2));
