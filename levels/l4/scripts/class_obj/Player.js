class Player{
	constructor(x,y,w,h,m,v,c,hp,lv){
		this.x = x;
		this.y = y;
		this.w = w;
		this.h = h;
		this.m = m;
		this.v = v;
		this.a = 90;
		this.c = c;
		this.hp = hp;
		this.lv = lv;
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
			this.x = 0;
		}
		if(this.x < 0){
			this.x = print.cvs.width;
		}
	}	
	die(){
		if(this.hp <= 0){
			window.close();
		}
	}
}