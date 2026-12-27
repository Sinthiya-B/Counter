let count = 1;
let n;
let min = 1;
let max = 6
document.getElementById('generate').addEventListener("click", function() {
    if(count <= 3)
    {
        n = Math.floor(Math.random() * max) + min;
        document.getElementById('num').textContent = n;
    }else {
        window.alert("Generating Stopped!");
    }
    count++;
})
