let compas = 0;
setInterval(function(){
    compas++;
    switch(compas){
        case 1:
            musica.tocar(musica.notas[1]["Gb"],0.25);
            break;
        case 3:
            musica.tocar(musica.notas[1]["Eb"],0.25);
            break;
        case 4:
            musica.tocar(musica.notas[1]["F"],0.25);
            break;
        case 5:
            musica.tocar(musica.notas[1]["Eb"],0.50);
            break;
        case 7:
            musica.tocar(musica.notas[1]["C"],0.25);
            break;
        case 8:
            musica.tocar(musica.notas[1]["Gb"],0.25);
            break;
        case 9:
            musica.tocar(musica.notas[1]["F"],0.25);
            break;
        case 10:
            musica.tocar(musica.notas[1]["Eb"],0.25);
            break;
        case 11:
            musica.tocar(musica.notas[0]["Eb"],0.50);
            break;
        case 13:
            musica.tocar(musica.notas[0]["F"],0.25);
            break;
        case 14:
            musica.tocar(musica.notas[0]["Gb"],0.25);
            break;
        case 15:
            musica.tocar(musica.notas[0]["Bb"],0.25);
            break;
        case 16:
            musica.tocar(musica.notas[1]["Eb"],0.25);
            break;
        case 17:
            musica.tocar(musica.notas[1]["F"],0.50);
            break;
        case 18:
            musica.tocar(musica.notas[1]["F"],0.25);
            break;
        case 19:
            musica.tocar(musica.notas[1]["Gb"],0.25);
            break;
        case 20:
            musica.tocar(musica.notas[1]["F"],0.25);
            break;
        case 21:
            musica.tocar(musica.notas[1]["Eb"],0.25);
            break;
        case 22:
            musica.tocar(musica.notas[1]["C"],0.50);
            break;
        case 24:
            compas = 0;
            break;
    }
},250);