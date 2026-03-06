let map = [
	[1,1,0,1,1,1,1,1,1,1],
	[1,0,0,0,1,0,1,0,1,1],
	[1,0,1,0,1,0,0,0,0,1],
	[1,0,0,0,0,0,1,1,0,1],
	[1,0,0,0,1,0,0,1,0,1],
	[1,0,0,0,1,0,0,0,0,1],
	[1,0,1,1,0,0,0,1,1,1],
	[1,0,0,1,0,1,0,0,0,1],
	[1,0,0,1,0,0,0,1,2,1],
	[1,1,1,1,1,1,1,1,1,1],
];

let walls = [];
walls.length = 0;
let portal;

for(w = 0;w < map.length;w++){
	for(j = 0;j < map.length;j++){
		if(map[j][w] == 1){
			walls[walls.length] = new Wall(
				//xy
				(cvs.width/map.length)*w,(cvs.height/map.length)*j,
				//wh
				cvs.width/map.length,cvs.height/map.length,
				//rgb
				155,0,155
			);
		}
		if(map[j][w] == 2){
			portal = new Wall(
				//xy
				(cvs.width/map.length)*w,(cvs.height/map.length)*j,
				//wh
				cvs.width/map.length,cvs.height/map.length,
				//rgb
				155,155,0
			);
		}
	}
}

function wallsUpdate(){
	for(i = 0;i < walls.length;i++){
		walls[i].colide(timy);
	}
}