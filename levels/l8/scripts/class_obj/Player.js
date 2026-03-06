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
		this.clean();
		this.win();
		this.move();
		this.die();
	}
	clean(){
		if(uArrow){
			for(let i = 0;i < 10;i++){
				for(let j = 0;j < 10;j++){
					if(
						casillas[i][j].x <= this.x && casillas[i][j].y <= this.y
						&&
						casillas[i][j].x+print.cvs.width/10 >= this.x && casillas[i][j].y+print.cvs.height/10 >= this.y
					){
						if(casillas[i][j].n > 0 && casillas[i][j].b == false){
							casillas[i][j].s = false;
						}
						if(casillas[i][j].n == 0 && casillas[i][j].b == false){
							for(let k = 0;k < 10;k++){
								for(let l = 0;l < 10;l++){
									if(casillas[k][l].n == 0){
										casillas[k][l].s = false;
									}
								}
							}
							for(let k = 1;k < 9;k++){
								for(let l = 1;l < 9;l++){
									if(
										casillas[k-1][l-0].n == 0 ||
										casillas[k-0][l-1].n == 0 ||
										casillas[k-0][l+1].n == 0 ||
										casillas[k+1][l-0].n == 0
									){
										casillas[k][l].s = false;
									}
								}
							}
						}
					}
				}
			}
		}
		if(lArrow){
			if(this.delay > 50){
				this.delay = 0;
			}
			for(let i = 0;i < 10;i++){
				for(let j = 0;j < 10;j++){
					if(
						casillas[i][j].x <= this.x && casillas[i][j].y <= this.y
						&&
						casillas[i][j].x+print.cvs.width/10 >= this.x && casillas[i][j].y+print.cvs.height/10 >= this.y
					){
						this.delay++;
						if(casillas[i][j].s && this.delay > 50){
							if(!casillas[i][j].b){
								casillas[i][j].b = true;
							} else {
								casillas[i][j].b = false;
							}
						} 
					}
				}
			}
		}
	}
	win(){
		let eliminadas = 0;

		for(let i = 0;i < 10;i++){
			for(let j = 0;j < 10;j++){
				if(casillas[i][j].s == false){
					eliminadas++;
				}
			}
		}

		if(eliminadas >= 100-bombas.length){
			lo(10,6);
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
		for(let i = 0;i < 10;i++){
			for(let j = 0;j < 10;j++){
				if(
					casillas[i][j].x <= this.x && casillas[i][j].y <= this.y
					&&
					casillas[i][j].x+print.cvs.width/10 >= this.x && casillas[i][j].y+print.cvs.height/10 >= this.y
				){
					if(casillas[i][j].n >= 55 && casillas[i][j].s == false){
						this.hp -= 100;
					}
				}
			}
		}
		if(this.hp <= 0){
			window.close();
		}
	}
}