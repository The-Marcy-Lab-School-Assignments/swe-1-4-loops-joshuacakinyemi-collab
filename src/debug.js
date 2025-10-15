const brokenLoop = (start, end) => {
  let result = '';
  for (let i = start; i <= end; i += 1) {
    result += `${i}`;
  }
  console.log(result)
  return result
};

const brokenNested = () => {
  let result = '';
  for (let i = 0; i < 2; i++) {
    for (let t = 0; t < 10; t++) {
      result += `-${i}${t}`;
    }
  }
  console.log(result.slice(1));
  return result.slice(1)
};

module.exports = {
  brokenLoop,
  brokenNested,
};
