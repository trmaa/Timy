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
	}
	update(){
		for(let i = 0;i < walls.length;i++){
			walls[i].colide(this);
		}
		fisicas.setForce(this);
		fisicas.fell(this);
		this.move();
		this.die();
	}
	move(){
		if(dDown){
			this.x += this.v;
		}
		if(aDown){
			this.x -= this.v;
		}
		if(timy.x > print.cvs.width){
			timy.x = 0;
		}
		if(timy.x < 0){
			timy.x = print.cvs.width;
		}
	}	
	die(){
		if(this.y >= print.cvs.height-100){
			this.hp -= 10;
			if(this.y >= print.cvs.height-150){
				fisicas.resetime();
			}
		}
		if(this.hp <= 0){
			window.close();
		}
	}
}