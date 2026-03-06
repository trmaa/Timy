//canción
let compas = 0;

let melodia = [
    [0,"G",0.50],[2,"s",0.25],[1,"C",0.50],[2,"s",0.25],[2,"s",0.25],
    [1,"Eb",0.50],[2,"s",0.25],[1,"F",0.50],[2,"s",0.25],[1,"Gb",0.50],[2,"s",0.25],[1,"F",0.50],[2,"s",0.25],[1,"Eb",0.50],[2,"s",0.25],[1,"C",0.50],[2,"s",0.25],[2,"s",0.25],
    [0,"G",0.25],[1,"Eb",0.25],[1,"C",0.50],[2,"s",0.25],[2,"s",0.25],
];

setInterval(function(){
    if(melodia.length > compas){
        musica.tocar(musica.notas[melodia[compas][0]][melodia[compas][1]],melodia[compas][2]);
        compas++;
    } else {
        compas = 0;
    }
},250);