// function maxNumber(a, b, c) {
//   if (a > b && a > c) {
//     return a;
//   } else {
//     if (b > a && b > c) {
//       return b;
//     } else {
//       return c;
//     }
//   }
// }

function maxNumber(a, b, c){
    return (a > b && a > c)? a: (b > a && b > c) ? b : c
}

console.log(maxNumber(2,5,3));
