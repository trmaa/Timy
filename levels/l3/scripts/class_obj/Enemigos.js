class Enemigos{
	constructor(x,y,v,a){
		this.x = x;
		this.y = y;
		this.w = 0;
		this.h = 0;
		this.v = v;
		this.a = a;
	}
	update(){
		this.move();
		this.sice();
		this.hit();
	}
	move(){
		this.x += this.y*this.v*0.01*Math.cos(this.a);
		this.y += this.y*this.v*0.01*Math.sin(this.a);
	}
	sice(){
		this.w = (this.y*0.3)-50;
		this.h = (this.y*0.3)-50;
		if(this.w < 0 || this.h < 0){
			this.w = 0;
			this.h = 0;
		}
	}
	hit(){
		if((timy.x >= this.x && timy.x <= this.x+this.w) && (timy.y >= this.y && timy.y <= this.y+this.h)){
			timy.hp -= 2;
		}
	}
}