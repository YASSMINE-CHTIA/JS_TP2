function calculer(a, b, operation) {
    return operation(a, b);
}

const SommeAno = calculer(10, 5, function(a, b) {
    return a + b;
});
console.log(SommeAno);
const somme = calculer(10, 5, (a, b) => a + b);
console.log(somme);
const difference = calculer(10, 5, (a, b) => a - b);
console.log(difference);