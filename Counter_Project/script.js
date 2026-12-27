const decrease = document.getElementById('decrease');
const reset = document.getElementById('reset');
const increase = document.getElementById("increase");
const counter = document.getElementById('counter');

let count = 0;

increase.addEventListener("click", function() {
    count++;
    counter.textContent = count;
});

reset.addEventListener("click", function() {
    count = 0;
    counter.textContent = count;
});

decrease.addEventListener("click", function() {
    count--;
    counter.textContent = count;
})

