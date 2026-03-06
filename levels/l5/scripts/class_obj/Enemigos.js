class Enemigos{
	constructor(x,y,a){
		this.x = x;
		this.y = y;
		this.v = (Math.random()*((2+(fisicas.t*0.0008))-0.2)+0.2);
		this.a = a;
	}
	update(){
		this.move();
		this.hit();
		this.die();
	}
	move(){
		//this.a = (180/Math.PI)*(Math.atan2(timy.y-this.y,timy.x-this.x));
		this.x += this.v*Math.cos((2*Math.PI/360)*this.a);
		this.y -= this.v*Math.sin((2*Math.PI/360)*this.a);
	}
	hit(){
		if((timy.x >= this.x-5 && timy.x <= this.x+25) && (timy.y >= this.y-5 && timy.y <= this.y+25)){
			timy.hp -= 10;
			this.x = -1000;
			this.y = -1000;
			this.v = 0;
		}
	}
	die(){
		if(
			(this.x > timy.x-50 && this.x < timy.x+(timy.w/2)+50)
			&&
			(this.y > timy.y-50 && this.y < timy.y+(timy.h/2)+50)
		){
			if(this.a == 0 && timy.a == 180){
				this.x = -1000;
				this.y = -1000;
				this.v = 0;
			}
			if(this.a == 90 && timy.a == 270){
				this.x = -1000;
				this.y = -1000;
				this.v = 0;
			}
			if(this.a == 180 && timy.a == 0){
				this.x = -1000;
				this.y = -1000;
				this.v = 0;
			}
			if(this.a == 270 && timy.a == 90){
				this.x = -1000;
				this.y = -1000;
				this.v = 0;
			}
		}
	}
}