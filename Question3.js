const sumArrayRecersion = (arr, index = 0) => {
    if(index === arr.length) return 0;
    return arr[index] + sumArrayRecersion(arr, index + 1)
}
console.log(sumArrayRecersion([9,1]));
