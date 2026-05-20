// function calculateAverage(numbers) {
//   var sum = 0;
//   var count = 0;
//   for (var i = 0; i < numbers.length; i++) {
//     sum += numbers[i];
//     count++;
//   }
//   var average = sum / count;
//   return average;
// }

function calculateAverage(numbers){
    let sum = 0, count = 0;
    
    for(let number of numbers){
        sum += number;
        count++;
    }
    let average = sum / count;
    return average;
}

// console.log(calculateAverage([90,87,67,75]));
