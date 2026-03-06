//start():

function loop(){
	print.cls("rgba(0,0,0,0.5)");
	render();
	timy.update();
	for(let i = 0;i < pelotas.length;i++){
		pelotas[i].update();
	}
}