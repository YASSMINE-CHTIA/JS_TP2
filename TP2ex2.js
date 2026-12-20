const addition = function(a, b) {
    return a + b;
};
const estPair = function(n) {
    return n % 2 === 0;
};

const multiplier = function(a, b) {
    return a * b;
};
const maximum = function(a, b) {
    if(a>b) return a;
    if(b>a) return b;
};
console.log(addition(4, 6));         
console.log( estPair(12));             
console.log( multiplier(5, 4));     
console.log( maximum(8, 15));         
      