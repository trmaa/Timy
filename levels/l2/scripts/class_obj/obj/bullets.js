let bullets = new Bullet(0,0,25,0,100);

let balas = [];
for(i = 0;i < bullets.n;i++){
	balas[i] = new Bullet(-2000,-2000,100,0,0);
}

function bMove(){
	for(i = 0;i < 100;i++){
		balas[i].x += Math.cos(balas[i].a*(2*Math.PI/360))*balas[i].v;
		balas[i].y -= Math.sin(balas[i].a*(2*Math.PI/360))*balas[i].v;
	}
}
function bShoot(){
	balas[bullets.n-1].a = timy.a;
	balas[bullets.n-1].x = timy.x;
	balas[bullets.n-1].y = timy.y;
	bullets.n--;
	if(Math.floor(Math.random()*bullets.n) <= 2){
		timy.hp -= 100;
	}
}