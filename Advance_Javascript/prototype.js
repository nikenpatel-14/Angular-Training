
Array.prototype.evenCount = function () {
    let count = 0;  
    for (let i = 0; i < this.length; i++) {
        if (this[i] % 2 === 0) {
            count++;
        }
    }
    return count;
}

let arr = [1, 2, 3, 4, 5, 6];
console.log(arr.evenCount());
