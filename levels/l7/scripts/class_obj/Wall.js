class Wall{
	constructor(x,y,w,h){
		this.x  = x;
		this.y  = y;
		this.w  = w;
		this.h  = h;
	}
	down(){
		this.y += 0.1;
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
		if(
			(obj.y >= this.y-obj.h && obj.y <= this.y) 
			&& 
			(obj.x >= this.x && obj.x <= this.x+this.w)
		){
			fisicas.resetime();
			obj.y = this.y-obj.h;
		}
	}
}