class Pelota{
	constructor(x,y,id){
		this.x = x;
		this.y = y;
		this.id = id;
		this.a = -(Math.random()*(125-45)+45);
		this.v = 3;
		this.c = `rgb(255,${Math.random()*200+55},0)`
	}
	update(){
		this.move();
		for(let f = 0;f < 4;f++){
			for(let c = 0;c < 10;c++){
				if(ladrillos[f][c].state){
					break;
				} else if(!ladrillos[f][c].state){
					if(f == 3 && c == 9 && ladrillos[3][9].state == false){
						lo(10,6)
					}
				} 
			}
		}
	}
	move(){
		this.x += Math.cos(this.a*(2*Math.PI/360))*this.v;
		this.y -= Math.sin(this.a*(2*Math.PI/360))*this.v;
		if(this.x >= print.cvs.width || this.x <= 0){
			if(this.y <= print.cvs.height){
				this.colide();
			}
		}
		if(this.y <= 0){
			//lo(10,6);
			this.colide();
		}
		for(let f = 0;f < 4;f++){
			for(let c = 0;c < 10;c++){
				if(ladrillos[f][c].state){
					if(
						this.x >= ladrillos[f][c].x && this.x <= ladrillos[f][c].x+print.cvs.width/10
						&&
						this.y >= ladrillos[f][c].y && this.y <= ladrillos[f][c].y+75
					){
						ladrillos[f][c].state = false;
						//pelotas[pelotas.length] = new Pelota(pelotas[this.id].x,pelotas[this.id].y,pelotas.length);
						this.colide();
						if(ladrillos[f][c].super <= 20){
							pelotas[pelotas.length] = new Pelota(pelotas[this.id].x,pelotas[this.id].y,pelotas.length);
						}
					}
				}
			}
		}
		if(
			this.x >= timy.x && this.x <= timy.x+timy.w
			&&
			this.y >= timy.y && this.y <= timy.y+timy.h
		){
			this.colide();
		}
	}
	colide(){
		this.a = this.a-90;
	}
}