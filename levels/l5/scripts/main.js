//start():
let bulletsDelay = 0;

function loop(){
	print.cls("#0005");
	render();
	timy.update();
	for(let i = 0;i < enemigos.length;i++){
		enemigos[i].update();
	}
}