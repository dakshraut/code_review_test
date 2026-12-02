function divide(a, b) {
  return a / b;
}

function average(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum / numbers.length;
}

async function sendEmail(to) {
  try {
    await fetch("http://mail.example.com/send?to=" + to);
  } catch (e) {}
}

module.exports = { divide, average, sendEmail };
