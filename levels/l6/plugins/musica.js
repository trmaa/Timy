//notas con sostenidos desde C3
let notas = [
    {"do":261,"do#":277,"re":293,"re#":311,"mi":329,"fa":349,"sol":369,"sol#":392,"la":415,"la#":440,"si":466},
    {"do":522,"do#":554,"re":586,"re#":622,"mi":658,"fa":698,"sol":738,"sol#":784,"la":830,"la#":880,"si":932}
];

let msc = new (window.AudioContext || window.webkitAudioContext)();
 
function tocar(nota,t){
    let osc = msc.createOscillator();
    let gainNode = msc.createGain();
    gainNode.gain.value = 0.01; 
    // admite: sine, square, sawtooth, triangle
    osc.type = 'sawtooth'; 
    osc.frequency.value = nota + Math.random()*fisicas.t/100-fisicas.t/100;
    osc.connect(gainNode);
    gainNode.connect(msc.destination);
    osc.start();
    osc.stop(msc.currentTime + t);
}

let paso = 0;
setInterval(function(){
    paso++;
    if(paso == 1){
        tocar(notas[0]["do"],0.25);
        tocar(notas[1]["do"],0.50);
    }
    if(paso == 2){
        tocar(notas[0]["sol"],0.25);
    }
    if(paso == 3){
        tocar(notas[0]["mi"],0.25);
        tocar(notas[1]["do"],0.50);
    }
    if(paso == 4){
        tocar(notas[0]["sol"],0.25);
    }
    if(paso == 5){
        tocar(notas[0]["do"],0.25);
        tocar(notas[1]["sol"],0.50);
    }
    if(paso == 6){
        tocar(notas[0]["sol"],0.25);
    }
    if(paso == 7){
        tocar(notas[0]["mi"],0.25);
        tocar(notas[1]["sol"],0.50);
    }
    if(paso == 8){
        tocar(notas[0]["sol"],0.25);
    }
    if(paso == 9){
        tocar(notas[0]["do"],0.25);
        tocar(notas[1]["la"],0.50);
    }
    if(paso == 10){
        tocar(notas[0]["la"],0.25);
    }
    if(paso == 11){
        tocar(notas[0]["fa"],0.25);
        tocar(notas[1]["la"],0.50);
    }
    if(paso == 12){
        tocar(notas[0]["la"],0.25);
    }
    if(paso == 13){
        tocar(notas[0]["do"],0.25);
        tocar(notas[1]["sol"],1);
    }
    if(paso == 14){
        tocar(notas[0]["sol"],0.25);
    }
    if(paso == 15){
        tocar(notas[0]["mi"],0.25);
    }
    if(paso == 16){
        tocar(notas[0]["sol"],0.25);
    }
    if(paso == 17){
        tocar(notas[0]["do"],0.25);
        tocar(notas[1]["fa"],0.50);
    }
    if(paso == 18){
        tocar(notas[0]["la"],0.25);
    }
    if(paso == 19){
        tocar(notas[0]["fa"],0.25);
        tocar(notas[1]["fa"],0.50);
    }
    if(paso == 20){
        tocar(notas[0]["la"],0.25);
    }
    if(paso == 21){
        tocar(notas[0]["do"],0.25);
        tocar(notas[1]["mi"],0.50);
    }
    if(paso == 22){
        tocar(notas[0]["sol"],0.25);
    }
    if(paso == 23){
        tocar(notas[0]["mi"],0.25);
        tocar(notas[1]["mi"],0.50);
    }
    if(paso == 24){
        tocar(notas[0]["sol"],0.25);
    }
    if(paso == 25){
        tocar(notas[0]["re"],0.25);
        tocar(notas[1]["re"],0.50);
    }
    if(paso == 26){
        tocar(notas[0]["si"],0.25);
    }
    if(paso == 27){
        tocar(notas[0]["sol"],0.25);
        tocar(notas[1]["re"],0.50);
    }
    if(paso == 28){
        tocar(notas[0]["si"],0.25);
    }
    if(paso == 29){
        tocar(notas[0]["do"],0.25);
        tocar(notas[1]["do"],1);
    }
    if(paso == 30){
        tocar(notas[0]["sol"],0.25);
    }
    if(paso == 31){
        tocar(notas[0]["mi"],0.25);
    }
    if(paso == 32){
        tocar(notas[0]["sol"],0.25);
    }
    if(paso == 33){
        paso = 0;
    }
},250)