let casillas = [];

for(let i = 0;i < 10;i++){
    casillas[i] = [];
    for(let j = 0;j < 10;j++){
        casillas[i][j] = new Casilla(
            i*(print.cvs.width/10),
            j*(print.cvs.height/10),
            i,j
        );
    }
}