//start():
let bulletsDelay = 0;

function loop(){
	print.cls("#000");
	render();
	timy.update();
	for(let i = 0;i < walls.length;i++){
		walls[i].down();
	}
}