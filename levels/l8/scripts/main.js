//start():
let bulletsDelay = 0;
for(let i = 0;i < 10;i++){
	for(let j = 0;j < 10;j++){
		casillas[i][j].setN();
	}
}

function loop(){
	print.cls("rgb(140,140,140)");
	render();
	timy.update();
	for(let i = 0;i < 10;i++){
		for(let j = 0;j < 10;j++){
			casillas[i][j].update();
		}
	}
}