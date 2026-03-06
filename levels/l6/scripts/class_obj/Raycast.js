class Raycast{
	constructor(x,y,v,a,s){
		this.x = x;
		this.y = y;
		this.v = v;
		this.a = a;
		this.s = s;
	}
	move(){
		this.x -= Math.cos(this.a*(2*Math.PI/360))*this.v;
		this.y -= Math.sin(this.a*(2*Math.PI/360))*this.v;
	}
}