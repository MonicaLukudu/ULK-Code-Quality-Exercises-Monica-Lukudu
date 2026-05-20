const primeNumbers = (number) => {
    if (number <= 1) return false;

    if(number === 2) return true;

    if (number % 2 === 0) return false;

    for(let i = 3; i * i <= number; i += 2){
        if(number % i === 0) return false;
    }
    return true;
}
console.log(primeNumbers(5));
console.log(primeNumbers(8));
 