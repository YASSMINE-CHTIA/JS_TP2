const notes = [12, 8, 15, 6, 18, 10, 14]; 

const calculermoyenne=function(notes){
    let somme=0;
    for(let i=0;i<notes.length;i++){
         somme+=notes[i];
    }
    return somme/notes.length;
}
const estAdmis=(note) => note>=10;

const filtrer = (notes) => {
    let resultat = [];

    for(let i = 0; i < notes.length; i++) {
        if(notes[i] >= 10) {
            resultat.push(notes[i]);
        }
    }

    return resultat;
};

const map = (notes) => {

    for(let i = 0; i < notes.length; i++) {
        if(notes[i] < 20) {
            notes[i]=notes[i]+1;
        }
    }
    return notes;
};

console.log(map(notes));

const foreach=() => {

    for(let i = 0; i < notes.length; i++) {
       console.log(notes[i]);
    }
};

console.log(calculermoyenne(notes));
console.log(estAdmis(12));
console.log(estAdmis(8));
console.log(filtrer(notes));
foreach();