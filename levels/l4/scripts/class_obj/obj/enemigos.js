let enemigos = [];

for(let i = 0;i <= 10;i++){
	enemigos[i] = new Enemigos(Math.random()*print.cvs.width,Math.random()*(print.cvs.height/2),0.5);	
}