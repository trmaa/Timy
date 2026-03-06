// Canción
let compas1 = 0;
let compas2 = 0;
let compas3 = 0; 
let compas4 = 0; 

let melodia = [
    [0,"B",1],[1,"C",1],[1,"D",1],[1,"C",1],
    [0,"B",1],[0,"A",2],[4,"s",1],[0,"Ab",6],
    [4,"s",1],[4,"s",1],[4,"s",1],[4,"s",1]
];
let bass = [
    [1,"E",4],[4,"s",1],[4,"s",1],[4,"s",1],
    [1,"D",2],[4,"s",1],[1,"C",2],[4,"s",1],
    [0,"B",5],[4,"s",1],[4,"s",1],[4,"s",1]
];
let bass2 = [
    [0,"A",4],[4,"s",1],[4,"s",1],[4,"s",1],
    [0,"G",2],[4,"s",1],[0,"F",2],[4,"s",1],
    [0,"E",5],[4,"s",1],[4,"s",1],[4,"s",1]
]; 
let bass3 = []; 

setInterval(function(){
    if(melodia.length > compas1){
        musica.tocar(musica.notas[melodia[compas1][0]][melodia[compas1][1]], melodia[compas1][2]);
        compas1++;
    } else {
        compas1 = 0;
    }
    if(bass.length > compas2){
        musica.tocar(musica.notas[bass[compas2][0]][bass[compas2][1]], bass[compas2][2]);
        compas2++;
    } else {
        compas2 = 0;
    }
    if(bass2.length > compas3){ 
        musica.tocar(musica.notas[bass2[compas3][0]][bass2[compas3][1]], bass2[compas3][2]);
        compas3++;
    } else {
        compas3 = 0;
    }
    if(bass3.length > compas4){ 
        musica.tocar(musica.notas[bass3[compas4][0]][bass3[compas4][1]], bass3[compas4][2]);
        compas4++;
    } else {
        compas4 = 0;
    }
}, 1000);