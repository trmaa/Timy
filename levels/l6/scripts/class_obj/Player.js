class Player{
	constructor(x,y,w,h,m,v,a,r,g,b,hp,lv){
		this.x = x;
		this.y = y;
		this.w = w;
		this.h = h;
		this.m = m;
		this.v = v;
		this.a = a;
		this.r = r;
		this.g = g;
		this.b = b;
		this.hp = hp;
		this.lv = lv;
	}
	move(){
		if(wDown){
			this.x -= Math.cos(this.a*(2*Math.PI/360))*this.v;
			this.y -= Math.sin(this.a*(2*Math.PI/360))*this.v;
		}
		if(sDown){
			this.x += Math.cos(this.a*(2*Math.PI/360))*this.v;
			this.y += Math.sin(this.a*(2*Math.PI/360))*this.v;
		}
		if(dDown){
			this.x -= Math.cos((this.a+90)*(2*Math.PI/360))*this.v;
			this.y -= Math.sin((this.a+90)*(2*Math.PI/360))*this.v;
		}
		if(aDown){
			this.x += Math.cos((this.a+90)*(2*Math.PI/360))*this.v;
			this.y += Math.sin((this.a+90)*(2*Math.PI/360))*this.v;
		}
		if(rArrow){
			if(this.a >= 360){
				this.a = 0;
			}
			this.a += this.v*0.4;
		}
		if(lArrow){
			if(this.a <= 0){
				this.a = 360;
			}
			this.a -= this.v*0.4;
		}
	}
}