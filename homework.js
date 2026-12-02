const printArray = arr => {
    if (arr.length === 0) {
        console.log('Empty array');
        return;
    }
    let pr = '';
    pr = pr + arr[0];
    for (let i = 1; i < arr.length; i++) {
        pr = pr + ', ' + arr[i];
    }
    console.log(pr);
}


const reverseArray = arr => {
    let j = arr.length - 1;
    for (let i = 0; i < j; i++, j--) {
        let tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
    }
    return arr;
}

const search = (arr, value) => {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === value) {
            return i;
        }
    }
    return -1;
}

const primes = [2, 3, 5, 7, 11, 13, 17, 19];
printArray(primes); // 2, 3, 5, 7, 11, 13, 17, 19
reverseArray(primes);
printArray(primes); // 19, 17, 13, 11, 7, 5, 3, 2
let index = search(primes, 13);
console.log(index); // 2
index = search(primes, 10);
console.log(index); // -1