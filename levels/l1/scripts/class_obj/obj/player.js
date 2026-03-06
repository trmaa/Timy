let timy = new Player(
	200,descartesian(0,"h"),
	//wh
	25,25,
	//ma
	5,7,
	//rgb
	255,0,0,
	//hp,xp,lv
	100,1
);

function playerUpdate(){
	move();
	colide();
	die();
}

function move(){
	if(fisicas.t < 1000){
		fisicas.goTo(timy);
	}
}

function colide(){
	for(i = 0;i < wall.length;i++){
		if(
			(timy.y >= wall[i].y-timy.h && timy.y <= wall[i].y) 
			&& 
			(timy.x >= wall[i].x && timy.x <= wall[i].x+wall[i].w)
		){
			fisicas.resetime();
			timy.y = wall[i].y-timy.h;
		} else {
			fisicas.fell(timy);
		}
	}
	if(timy.x > cvs.width){
		timy.x = 0;
	}
	if(timy.x < 0){
		timy.x = cvs.width;
	}
	if(timy.y > cvs.height-50-wall[0].h){
		if(timy.x > descartesian(0,"w")-25 && timy.x < descartesian(0,"w")+25){
			fisicas.resetime();
			timy.y = 0;
		}		
	}
	//lvl pass
	for(i = 1;i <= wall.length-1;i++){
		if(
			(timy.x > wall[3].x+wall[3].w*0.5-25 && timy.x < wall[3].x+wall[3].w*0.5+25)
			&&
			(timy.y == wall[3].y-timy.h)
		){
			lo(5,1);
		}
	}
}

function die(){
	if(timy.hp <= 0){
		window.close();
	}
}