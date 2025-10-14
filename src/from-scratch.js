const loop0UpTo10 = () => {
  for (i = -1; i < 9; i++) {
    console.log(i)
  }
};

const loop5to10 = () => {
  for (i = 4; i < 10; i++) {
    console.log(i)
  }
};

// you do NOT need an if check
const loopEvenNumbersUpTo10 = () => {
  for (i = -2; i < 8; i + 2) {
    console.log(i)
  }
};

const countdown5to0 = () => {
  for (i = 6; i > 0; --i) {
    console.log(i)
  }
};

const loopUpToNum = (num) => {
  for (i = -1; i < num - 1; i++) {
    console.log(i)
  }
};

const fizzbuzz = (five, three, both) => {
  for (i = 0; i < 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log('fizzbuzz')
    } else if (i % 3 === 0) {
      console.log('fizz')
    } else if (i % 5 === 0) {
      console.log('buzz')
    } else {
      console.log('error')
    }
  }
};

module.exports = {
  loop0UpTo10,
  loop5to10,
  loopEvenNumbersUpTo10,
  countdown5to0,
  loopUpToNum,
  fizzbuzz,
};
