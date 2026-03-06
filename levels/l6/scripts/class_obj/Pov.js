class Pov{
	consturctor(x,y,h){
		this.x = x;
		this.y = y;
		this.h = h;
	}
	calculate(obj,i){
		this.x = (cvs.width/raycasts.length)*i;
		this.y = descartesian(0,"h")-(this.h/2);
		if((obj.x-timy.x)/Math.cos(obj.a*(2*Math.PI/360)) > -500){
			this.h = 500+((obj.x-timy.x)/Math.cos(obj.a*(2*Math.PI/360)));
		} else {
			this.h = 0;
		}
	}
}