function random(min, max) {
    return Math.floor((Math.random() * max - min + 1) + min);
}

function checkProbabilityTheory(count) {
let evenNumberCounter = 0;
let oddNumberCounter = 0;

for(let i=1; i<=count; i++) {
    let randomNumber = random(100, 1000);
    console.log(randomNumber);

    
    if(randomNumber % 2 === 0) {
        console.log("Number is even");
        evenNumberCounter++;
    } else {
        console.log("Number is odd");
        oddNumberCounter++;
    }
}

console.log("Count of even numbers: " + evenNumberCounter);
console.log("Count of odd numbers: " + oddNumberCounter);

let evenNumberPercent = evenNumberCounter * 100 / count;
let oddNumnerPercent = oddNumberCounter * 100 / count;

let fixedEvenNumberPercent = evenNumberPercent.toFixed(0);
let fixedOddNumberPercent = oddNumnerPercent.toFixed(0);

console.log("Percent of even numbers: " + fixedEvenNumberPercent + "%");
console.log("Percent of odd numbers: " + fixedOddNumberPercent + "%");

let expectedResult = "50%50";
let actualResult = fixedEvenNumberPercent + "%" + fixedOddNumberPercent;
return actualResult === expectedResult;
}

console.log(checkProbabilityTheory(12));
