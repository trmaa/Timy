let bullets = new Bullet(0,0,25,0,100);

let balas = [];
for(let i = 0;i < bullets.n;i++){
	balas[i] = new Bullet(-2000,-2000,50,0,0);
}

function bMove(){
	for(let i = 0;i < balas.length;i++){
		balas[i].y -= balas[i].v;
	}
}
function bShoot(){
	balas[bullets.n-1].x = timy.x;
	balas[bullets.n-1].y = timy.y;
	bullets.n--;
}