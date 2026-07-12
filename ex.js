const num = [1, 2, 3];


function reverseArray(arr) {
    const newNum = []
    for (let i = 0; i < arr.length; i++) {
        newNum.unshift(arr[i])
    }
    return newNum;
}