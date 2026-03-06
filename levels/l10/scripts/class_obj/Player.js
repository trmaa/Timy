class Player{
	constructor(x,y,w,h,m,v,hp,lv){
		this.x = x;
		this.y = y;
		this.w = w;
		this.h = h;
		this.m = m;
		this.v = v;
		this.a = 90;
		this.hp = hp;
		this.lv = lv;
		this.delay = 0;
	}
	update(){
		// walls.colide(timy);
		this.delay++;
		if(uArrow && this.delay > 50){
			this.send();
			this.delay = 0;
		}
		this.move();
		this.die();
	}
	detect(){
		for(let j = 0;j < 3;j++){
			for(let i = 0;i < 10;i++){
				if(
					teclas[j][i].x <= this.x && teclas[j][i].y <= this.y
					&&
					teclas[j][i].x+95 >= this.x && teclas[j][i].y+45 >= this.y
				){
					return teclas[j][i];
				}
			}
		}
	}
	send(){
		if(this.detect().vr != "ENTER" && this.detect().vr != "SUPR" && this.detect().vr != "BACK"){
			for(let f = 0;f < 6;f++){
				if(this.delay/(50/6) >= f){
					for(let c = 0;c < 5;c++){
						if(this.delay/10 >= c){
							if(contenedores[f][c].vf == ""){
								contenedores[f][c].vf = this.detect().vr;
								this.delay = 0;
							}
						}
					}
				}
			}
		} else if(this.detect().vr == "BACK"){
			for(let f = 0;f < 6;f++){
				if(contenedores[f][0].vf != ""){
					for(let c = 0;c < 5;c++){
						if(contenedores[f][c].vf == ""){
							contenedores[f][c-1].vf = "";
						}
					}
				}
			}
		} else if(this.detect().vr == "SUPR"){
			for(let f = 0;f < 6;f++){
				if(contenedores[f][0].vf != "" && contenedores[f][4].vf == ""){
					for(let c = 0;c < 5;c++){
						contenedores[f][c].vf = "";
					}
				}
			}
		} else if(this.detect().vr == "ENTER"){
			for(let f = 0;f < 6;f++){
				if(contenedores[f][0].vf != "" && contenedores[f][4].vf != ""){
					if(f+1 >= 6 || contenedores[f+1][4].vf == ""){
						this.correct(f);
					}
				}
			}
		}
	}
	correct(f){
		for(let c = 0;c < 5;c++){
			for(let d = 0;d < 5;d++){
				if(contenedores[f][c].vf.toLowerCase() == contenedores[f][d].vr){
					contenedores[f][c].state = 2;
					for(let m = 0;m < 3;m++){
						for(let n = 0;n < 10;n++){
							if(contenedores[f][c].vf == teclas[m][n].vr){
								if(teclas[m][n].state <= 2){
									teclas[m][n].state = 2;
								}
							}
						}
					}
				} else {
					for(let m = 0;m < 3;m++){
						for(let n = 0;n < 10;n++){
							if(contenedores[f][c].vf == teclas[m][n].vr){
								if(teclas[m][n].state <= 0){
									teclas[m][n].state = -1;
								}
							}
						}
					}
				}
			}
			if(contenedores[f][c].vf.toLowerCase() == contenedores[f][c].vr){
				contenedores[f][c].state = 3;
				for(let m = 0;m < 3;m++){
					for(let n = 0;n < 10;n++){
						if(contenedores[f][c].vf == teclas[m][n].vr){
							teclas[m][n].state = 3;
						}
					}
				}
			} 
			if(
				contenedores[f][0].state == 3 &&
				contenedores[f][1].state == 3 &&
				contenedores[f][2].state == 3 &&
				contenedores[f][3].state == 3 &&
				contenedores[f][4].state == 3 
			){
				lo(11,11);
			}
			if(contenedores[5][4].vf != ""){
				if(contenedores[f][c].state == 0 || contenedores[f][c].state == 2){
					this.hp -= 100;
				}
			}
		}		
	}
	move(){
		if(wDown){
			this.y -= this.v;
		}
		if(sDown){
			this.y += this.v;
		}
		if(dDown){
			this.x += this.v;
		}
		if(aDown){
			this.x -= this.v;
		}
		if(this.x > print.cvs.width){
			this.x = -50;
		}
		if(this.x < -50){
			this.x = print.cvs.width;
		}
		if(this.y > print.cvs.height){
			this.y = -50;
		}
		if(this.y < -50){
			this.y = print.cvs.height;
		}
	}	
	die(){
		if(this.hp <= 0){
			window.close();
		}
	}
}