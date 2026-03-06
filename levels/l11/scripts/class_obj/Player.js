class Player{
	constructor(x,y,w,h,m,v,hp,lv,sprite){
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
		this.sprite = 0;
	}
	update(){
		// walls.colide(timy);
		this.delay++;
		this.move();
		this.die();
	}
	move(){
		if(wDown){
			this.y -= this.v;
			this.anim();
		}
		if(sDown){
			this.y += this.v;
			this.anim();
		}
		if(dDown){
			this.x += this.v;
			this.anim();
		}
		if(aDown){
			this.x -= this.v;
			this.anim();
		}
		if(this.y <= door.y){
			this.y = door.y+1;
		}
		if(this.y <= door.y+1 && this.x >= door.x && this.x <= door.x+200){
			lo(12,12);
		}
	}
	anim(){
		if(this.delay >= 20){
			if(this.sprite >= 3){
				this.sprite = 0;
			} else {
				this.sprite++;
			}
			this.delay = 0;
		}
	}
	die(){
		if(this.hp <= 0){
			window.close();
		}
	}
}