class Player{
	constructor(x,y,w,h,m,v,hp,lv){
		this.x = x;
		this.y = y;
		this.w = w;
		this.h = h;
		this.m = m;
		this.v = v;
		this.a = 90;
		this.hp = hp;
		this.lv = lv;
		this.delay = 0;
	}
	update(){
		// walls.colide(timy);
		this.move();
		this.die();
	}
	
	move(){
		if(dDown){
			this.x += this.v;
		}
		if(aDown){
			this.x -= this.v;
		}
		if(this.x > print.cvs.width){
			this.x = -50;
		}
		if(this.x < -50){
			this.x = print.cvs.width;
		}
		if(this.y > print.cvs.height){
			this.y = -50;
		}
		if(this.y < -50){
			this.y = print.cvs.height;
		}
	}	
	die(){
		if(this.hp <= 0){
			window.close();
		}
	}
}