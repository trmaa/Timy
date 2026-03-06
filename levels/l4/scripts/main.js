//start():
let bulletsDelay = 0;

function loop(){
	print.cls(`rgba(0,0,0,${1-fisicas.t/2000})`);
	render();
	timy.update();
	for(let i = 0;i < enemigos.length;i++){
		enemigos[i].update();
	}
	if(bulletsDelay >= 20){
		bullets.update();
		bulletsDelay = 0;
	} else {
		bulletsDelay++;
	}
	//lvl pass
	if(
		enemigos[0].v == 0 
		&& enemigos[1].v == 0 
		&& enemigos[2].v == 0 
		&& enemigos[3].v == 0 
		&& enemigos[4].v == 0 
		&& enemigos[5].v == 0 
		&& enemigos[6].v == 0 
		&& enemigos[7].v == 0 
		&& enemigos[8].v == 0 
		&& enemigos[9].v == 0
	){
		lo(5,1);
	}
}