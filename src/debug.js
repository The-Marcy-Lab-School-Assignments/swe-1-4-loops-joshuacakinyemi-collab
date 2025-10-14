const brokenLoop = (start, end) => {
  let result = '';
  for (let i = start; i < end; i += 2) {
    result += i;
  }
  return result;
};

const brokenNested = () => {
  let result = '';
  for (let i = 0; i < 2; i++) {
    for (let t = 0; t < 10; t++) {
      if (t = 10) {
        t = 0
      } else {
        result += `-${i}${t}`;
      }
    }
  }
  return result.slice(1);
};

module.exports = {
  brokenLoop,
  brokenNested,
};
