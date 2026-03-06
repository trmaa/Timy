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
		targuet.update();
		this.move();
		this.die();
	}
	move(){
		if(wDown){
			this.a = 90;
		}
		if(sDown){
			this.a = 270;
		}
		if(dDown){
			this.a = 0;
		}
		if(aDown){
			this.a = 180;
		}
	}	
	die(){
		if(this.hp <= 0){
			window.close();
		}
	}
}

class Targuet{
	constructor(){
		this.x = 0;
		this.y = 0;
		this.w = 0;
		this.h = 0;
	}
	update(){
		this.x = timy.x+(50*Math.cos(timy.a*(2*Math.PI/360)));
		this.y = timy.y-(50*Math.sin(timy.a*(2*Math.PI/360)));
		this.w = -(targuet.y-timy.y)*2+1;
		this.h = (targuet.x-timy.x)*2+1;
	}
}