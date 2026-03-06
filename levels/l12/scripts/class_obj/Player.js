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
		this.msg = "Back to home... >:'z"
		this.dir = "u";
	}
	update(){
		// walls.colide(timy);
		this.delay++;
		this.msg = "Back to home... >:'z";
		this.colide();
		this.move();
		this.die();
	}
	move(){
		if(wDown){
			this.y -= this.v;
			this.dir = "v";
			this.anim();
		}
		if(sDown){
			this.y += this.v;
			this.dir = "v";
			this.anim();
		}
		if(dDown){
			this.x += this.v;
			this.dir = "u";
			this.anim();
		}
		if(aDown){
			this.x -= this.v;
			this.dir = "d";
			this.anim();
		}
	}
	colide(){ 
		//room
		if(this.x <= print.descartesian(-300,"w")+25){
			this.x = print.descartesian(-300,"w")+25;
		}
		if(this.x >= print.descartesian(300,"w")-25){
			this.x = print.descartesian(300,"w")-25;
		}
		if(this.y <= 172){
			if(this.x < 627){
				this.msg = "Visca!! >:D";
			}
			this.y = 172;
		}
		if(this.y >= 606){
			this.y = 606;
		}
		//table
		if(this.x > 705 && this.y <= 212){
			this.msg = "A nice painting of riuko-kun :p";
			this.y = 212;
		}
		if(this.x >= 700 && this.y < 212){
			this.msg = "A nice painting of riuko-kun :p";
			this.x = 700;
		}
		//silla
		if(this.x > 787 && this.y <= 262){
			this.y = 262;
		}
		if(this.x >= 782 && this.y < 262){
			this.x = 782;
		}
		//armario
		if(this.x > 419 && this.y <= 210 && this.x < 627){
			this.msg = "Pianica, violin, flowey, simon-sex, frisk... :')";
			this.y = 210;
		}
		if(this.x >= 414 && this.y < 210 && this.x < 627){
			this.x = 414;
		}
		if(this.x > 419 && this.y < 210 && this.x <= 632){
			this.x = 632;
		}
		//cama
		if(this.y >= 415 && this.x < 627){
			this.msg = "Not tired enough... :v";
			this.y = 415;
		}
		if(this.y > 415 && this.x <= 638){
			this.x = 638;
		}
		//caja
		if(this.x > 725 && this.y >= 405 && this.y < 573){
			this.msg = "Conspicuous lack of ideas :/";
			this.y = 405;
		}
		if(this.x >= 720 && this.y > 405 && this.y < 573){
			this.msg = "Conspicuous lack of ideas :/";
			this.x = 720;
		}
		if(this.x > 725 && this.y > 405 && this.y <= 578){
			this.msg = "Conspicuous lack of ideas :/";
			this.y = 578;
		}
		//puerta
		if(this.x > 638 && this.x < 700 && this.y >= 606){
			lo(13,13);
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