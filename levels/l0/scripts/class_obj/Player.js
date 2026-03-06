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
	}
	update(){
		// walls.colide(timy);
		this.move();
		this.die();
	}
	move(){
		if(wDown){
			this.y -= this.v;
		}
		if(sDown){
			this.y += this.v;
		}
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