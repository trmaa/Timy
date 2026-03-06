function start(){

}start();

function loop(){
	fisicas.time(); 
	cls(
		Math.random()*255-timy.hp*25,
		Math.random()*255-timy.hp*25,
		Math.random()*255-timy.hp*25,1
	);
	render();
	playerUpdate();
	wallsUpdate();
	raycastsUpdate();
	povsUpdate();
}