class Wall{
	constructor(x,y,w,h,r,g,b){
		this.x  = x;
		this.y  = y;
		this.w  = w;
		this.h  = h;
		this.r  = r;
		this.g  = g;
		this.b  = b;
	}
	colide(obj){
		if(
			(obj.x >= this.x && obj.x <= this.x+this.w)
			&&
			(obj.y >= this.y && obj.y <= this.y+this.h)
		){
			obj.s = true;
			obj.v *= -1;
			obj.move();
			obj.v *= -1;
		}
	}
}