let timy = new Player(
	//xy
	300,descartesian(-200,"h"),
	//wh
	25,25,
	//mva
	5,3.5,90,
	//rgb
	255,0,0,
	//hp,lv
	10,6
);

function playerUpdate(){
	timy.move();
	pass();
	die();
}

function pass(){
	if(timy.x >= portal.x && timy.x <= portal.x+portal.w){
		if(timy.y >= portal.y && timy.y <= portal.y+portal.h){
			lo(10,6);
		}
	}
}

function die(){
	if(timy.hp <= 0){
		window.close();
	}
}