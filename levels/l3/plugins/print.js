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
		//camino
		this.ctx.fillStyle = "#eb5";
		this.ctx.beginPath();
		this.ctx.moveTo(this.descartesian(0,"w"),this.descartesian(100,"h"));
		this.ctx.lineTo(0,this.cvs.height);
		this.ctx.lineTo(this.cvs.width,this.cvs.height);
		this.ctx.closePath();
		this.ctx.fill();
		this.ctx.fillStyle = "#c93";
		this.ctx.beginPath();
		this.ctx.moveTo(this.descartesian(0,"w"),this.descartesian(100,"h"));
		this.ctx.lineTo(this.descartesian(-20,"w"),this.cvs.height);
		this.ctx.lineTo(this.descartesian(20,"w"),this.cvs.height);
		this.ctx.closePath();
		this.ctx.fill();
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
}

let print = new Print(1280,720);