'use strict';

let number = Math.trunc(Math.random() * 100) + 1;
let chance = 20;
let high = 20;
let y = -1;
let arr = [];
document.querySelector('.check').addEventListener('click', x1);

document.querySelector('.btn2').addEventListener('click', x2);

document.addEventListener('keydown', function (e) {
  if (e.key == 'Enter') {
    x1();
  }
  if (e.key == 'r') {
    x2();
  }
});

function x1() {
  const x = document.querySelector('.guess').value;
  if (!x) {
    document.querySelector('.msg').textContent = '❌ Please enter a number';
  } else if (x == number) {
    document.querySelector('.msg').textContent = '✅ Correct Guess!!';
    if (x != y) {
      chance--;
    }
    document.querySelector('.score').textContent = chance;
    if (20 - chance <= high) {
      high = 20 - chance;
      document.querySelector('.bestscore').textContent = high;
    }
    document.querySelector('body').style.backgroundColor = '#00dd00';
    document.querySelector('.n').style.width = '40rem';
    document.querySelector('.n').textContent = `🎉${number}🎉`;
  } else {
    if (chance > 0) {
      if (arr.includes(x)) {
        document.querySelector('.msg').textContent =
          `${x} already used Enter other!!`;
      } else {
        if (x > number) {
          document.querySelector('.msg').textContent = '📈 too high';
        } else {
          document.querySelector('.msg').textContent = '📉 too low';
        }
        chance--;
        document.querySelector('.score').textContent = chance;
      }
    } else {
      document.querySelector('.msg').textContent = 'You lose play again!!';
    }
  }
  arr.push(x);
  y = x;
}

function x2() {
  chance = 20;
  document.querySelector('body').style.backgroundColor = '#000000';
  document.querySelector('.msg').textContent = 'Start guessing...';
  document.querySelector('.score').textContent = chance;
  number = Math.trunc(Math.random() * 100) + 1;
  document.querySelector('.n').textContent = '?';
  document.querySelector('.guess').value = '';
  document.querySelector('.n').style.width = '20rem';
  arr = [];
}
