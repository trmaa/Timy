let raycasts = [];

for(i = 0;i < 300;i++){
	raycasts[i] = new Raycast(
		timy.x,timy.y,
		//va
		5,timy.a,
		//show
		false,
	);
}

function raycastsUpdate(){
	for(i = 0;i < raycasts.length;i++){
		raycasts[i].x = timy.x; 
		raycasts[i].y = timy.y;
		raycasts[i].s = false;
		raycasts[i].a = (timy.a-45)+(90/raycasts.length)*i;
		for(j = 0;j < 100;j++){
			raycasts[i].move();
			for(k = 0;k < walls.length;k++){
				walls[k].colide(raycasts[i]);
			}
		}	
	}
}