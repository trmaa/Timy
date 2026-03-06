class Player{
	constructor(x,y,w,h,m,v,c,hp,lv){
		this.x = x;
		this.y = y;
		this.w = w;
		this.h = h;
		this.m = m;
		this.v = v;
		this.c = c;
		this.hp = hp;
		this.lv = lv;
	}
	update(){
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
	}	
	die(){
		if(this.hp <= 0){
			window.close();
		}
	}
}