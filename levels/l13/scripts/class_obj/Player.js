class Player{
	constructor(x,y,w,h,m,v,hp,lv,sprite){
		this.id = 0;
		this.x = x;
		this.y = y;
		this.w = w;
		this.h = h;
		this.m = m;
		this.v = v;
		this.a = 90;
		this.hp = hp;
		this.lv = lv;
		this.delay = 30;
		this.sprite = 0;
		this.msg = "Back to home... >:'z"
		this.dir = "u";
	}
	update(){
		// walls.colide(timy);
		//this.delay++;
		//this.msg = "Back to home... >:'z";
		this.delay++;
		if(this.delay > 30){
			this.move();
			this.delay = 0;
		}
		this.die();
		if(momento >= 9){
			this.hp -= 100;
		}
		if(momento == 7){
			if(rArrow){
				lo(12,12);
			}
		}
	}
	move(){
		this.x = respuestas[0][this.id].x;
		this.y = respuestas[0][this.id].y;

		if(sDown){
			if(this.id < 3){
				this.id++;
			} else {
				this.id = 0;
			}
		}
		if(wDown){
			if(this.id > 0){
				this.id--;
			} else {
				this.id = 3;
			}
		}
		if(lArrow){
			momento++;
		}
	}
	die(){
		if(this.hp <= 0){
			window.close();
		}
	}
}