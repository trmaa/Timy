class Casilla{
    constructor(x,y,w,h){
        this.x = x;
        this.y = y;
        this.n = 0;
        this.idx = w;
        this.idy = h;
        this.s = true;
        this.b = false;
    }
    update(){
        for(let i = 0;i < 10;i++){
            for(let j = 0;j < 10;j++){
                if(casillas[i][j].n > 55){
                    crear();
                }
            }
        }
    }
    setN(){
        for(let i = 0;i < bombas.length;i++){
            if(this.idx == bombas[i]["x"] && this.idy == bombas[i]["y"]){
                this.n = 55;
                casillas[this.idx-1][this.idy-1].n += 1;
                casillas[this.idx+0][this.idy-1].n += 1;
                casillas[this.idx+1][this.idy-1].n += 1;
                casillas[this.idx-1][this.idy+0].n += 1;
                casillas[this.idx+1][this.idy+0].n += 1;
                casillas[this.idx-1][this.idy+1].n += 1;
                casillas[this.idx+0][this.idy+1].n += 1;
                casillas[this.idx+1][this.idy+1].n += 1;
            }
        }
    }
}