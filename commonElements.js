function commonElements(a,b,c) {
  const setB = new Set(b);
  const setC = new Set(c);

  return [...new Set(a)].filter(
    x => setB.has(x) && setC.has(x)
  );
}

console.log(commonElements([1,2,3],[2,3,4],[3,4,5]));
