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
		if(this.n > 100){
			this.n = 100;
		}
		if(this.n <= 0){
			timy.hp -= 100;
		} else if(uArrow){
			bShoot();
		}
	}
}