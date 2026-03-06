//creación del canvas
document.write(`<canvas id="canvas"></canvas>`);

class Print{
	constructor(w,h){
		this.cvs = document.querySelector("#canvas");
		this.cvs.width = w;
		this.cvs.height = h;
		this.ctx = this.cvs.getContext("2d");
	}
	print(x,y,w,h,c){
		this.ctx.fillStyle = c;
		this.ctx.fillRect(x,y,w,h);
	}
	printext(x,y,msg,font,fs,c){
		this.ctx.fillStyle = c;
		this.ctx.font = `${fs} ${font}`;
		this.ctx.fillText(msg,x,y);
	}
	cls(c){
		this.ctx.fillStyle = c;
		this.ctx.fillRect(0,0,this.cvs.width,this.cvs.height);
	}
	cartesian(x,m){
		if(m == "w"){
			return x-(this.cvs.width/2);
		}
		if(m == "h"){
			return (this.cvs.height/2)-x;
		} 
	}
	descartesian(x,m){
		if(m == "w"){
			return x+(this.cvs.width/2);
		}
		if(m == "h"){
			return (this.cvs.height/2)-x;
		} 
	}
	center(x,m,obj){
		if(m == "w"){
			return x+obj.x;
		}
		if(m == "h"){
			return obj.y-x;
		} 
	}
}

let print = new Print(1280,720);