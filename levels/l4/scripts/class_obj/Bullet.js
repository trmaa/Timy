class Bullet{
	constructor(x,y,v,a,n){
		this.x = x;
		this.y = y;
		this.v = v;
		this.a = a;
		this.n = n;
	}
	update(){
		bMove();
		if(this.n > 10){
			this.n = 10;
		}
		if(this.n <= 0){
			timy.hp -= 1;
		} else if(uArrow){
			bShoot();
		}
	}
}