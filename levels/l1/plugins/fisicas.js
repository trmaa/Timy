class Fisicas{
	constructor(g,t){
		this.g = g;
		this.t = t;
	}
	fell(obj){
		obj.y += this.g*(this.t/100);
	}
	goTo(obj){
		if(wDown){
			obj.y -= obj.a*(wall.length*0.4);
		}
		if(sDown){
			obj.y += obj.a;
		}
		if(dDown){
			obj.x += obj.a;
		}
		if(aDown){
			obj.x -= obj.a;
		}	
	}
	time(){
		this.t++;
	}
	resetime(){
		this.t = 0;
	}
}

let fisicas = new Fisicas(9.81,0);