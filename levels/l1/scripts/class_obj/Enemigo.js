class Enemigo{
    constructor(x,y,a,v){
        this.x = x;
        this.y = y;
        this.a = a;
        this.v = v;
    }
    hit(obj){
        if(obj.x <= this.x && obj.x+obj.w >= this.x && obj.y <= this.y && obj.y+obj.h >= this.y){
            obj.hp -= 10;
        }
    }
    move(m){
        if(m == "x"){
            this.x += this.v*this.a;
        }
        if(m == "y"){
            this.y += this.v*this.a;
        }
        if(this.x > cvs.width){
            this.x = 0;
        }
        if(this.x < 0){
            this.x = cvs.width;
        }
    }
}