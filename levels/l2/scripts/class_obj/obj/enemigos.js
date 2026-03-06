let enemigos = [];

for(let i = 0;i <= 10;i++){
	if(Math.random()*2 > 1){
		enemigos[i] = new Enemigos(Math.random()*print.cvs.width/4,Math.random()*print.cvs.height,0.5);	
	} else {
		enemigos[i] = new Enemigos(Math.random()*(print.cvs.width-print.cvs.width/1.5)+print.cvs.width/1.5,Math.random()*print.cvs.height,0.5);
	}
}