//canción
let compas1 = 0;
let compas2 = 0;

let melodia = [
    [0,"C",0.25],[1,"C",0.25]
];
let bass = [];

setInterval(function(){
    if(melodia.length > compas1){
        musica.tocar(musica.notas[melodia[compas1][0]][melodia[compas1][1]],melodia[compas1][2]);
        compas1++;
    } else {
        compas1 = 0;
    }
    if(bass.length > compas2){
        musica.tocar(musica.notas[bass[compas2][0]][bass[compas2][1]],bass[compas2][2]);
        compas2++;
    } else {
        compas2 = 0;
    }
},250);