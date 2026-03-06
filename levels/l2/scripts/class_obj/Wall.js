class Wall{
	constructor(x,y,w,h,c){
		this.x = x;
		this.y = y;
		this.w = w;
		this.h = h;
		this.c = c;
	}
	update(){
		this.colide(timy);
	}
	colide(obj){
		if(
			(obj.x >= this.x && obj.x <= this.x+this.w)
			&&
			(obj.y >= this.y && obj.y <= this.y+this.h)
		){
			obj.v *= -1;
			obj.move();
			obj.v *= -1;
		}
	}
}