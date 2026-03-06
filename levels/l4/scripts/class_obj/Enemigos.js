class Enemigos{
	constructor(x,y,v){
		this.x = x;
		this.y = y;
		this.v = v;
		this.a = 270;
	}
	update(){
		this.move();
		this.hit();
		this.die();
	}
	move(){
		//this.x += Math.random()*(10+10)-10;
		this.y -= this.v*Math.sin(this.a);
	}
	hit(){
		if((timy.x >= this.x-5 && timy.x <= this.x+25) && (timy.y >= this.y-5 && timy.y <= this.y+25)){
			timy.hp -= 1;
		}
	}
	die(){
		for(let i = 0;i < balas.length;i++){
			if((balas[i].x >= this.x-25 && balas[i].x <= this.x+50) && (balas[i].y >= this.y-25 && balas[i].y <= this.y+50)){
				//bullets.n += 1;
				this.x = -1000;
				this.y = -1000;
				this.v = 0;
			}
		}
	}
}