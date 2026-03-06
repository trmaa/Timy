class Enemigos{
	constructor(x,y,v){
		this.x = x;
		this.y = y;
		this.v = v;
		this.a = (180/Math.PI)*(Math.atan((timy.x-this.x)/(timy.y-this.y)));
	}
	update(){
		this.move();
		this.hit();
		this.die();
	}
	move(){
		this.a = (180/Math.PI)*(Math.atan((timy.x-this.x)/(timy.y-this.y)));
		this.x += this.v*Math.cos(this.a);
		this.y -= this.v*Math.sin(this.a);
	}
	hit(){
		if((timy.x >= this.x-5 && timy.x <= this.x+25) && (timy.y >= this.y-5 && timy.y <= this.y+25)){
			timy.hp -= 1;
		}
	}
	die(){
		for(let i = 0;i < 100;i++){
			if((balas[i].x >= this.x-25 && balas[i].x <= this.x+50) && (balas[i].y >= this.y-25 && balas[i].y <= this.y+50)){
				bullets.n += 1;
				this.x = -1000;
				this.y = -1000;
				this.v = 0;
			}
		}
	}
}