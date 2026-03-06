class Player{
	constructor(x,y,w,h,m,v,a,c,hp,lv){
		this.x = x;
		this.y = y;
		this.w = w;
		this.h = h;
		this.m = m;
		this.v = v;
		this.a = a;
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
		if(rArrow){
			if(this.a <= 0){
				this.a = 360;
			}
			this.a -= this.v*3;
		}
		if(lArrow){
			if(this.a >= 360){
				this.a = 0;
			}
			this.a += this.v*3;
		}
	}	
	die(){
		if(this.hp <= 0){
			window.close();
		}
	}
}