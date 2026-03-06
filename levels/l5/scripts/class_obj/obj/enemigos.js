let enemigos = [];
let qene = 0;

setInterval(function(){
	let rand = Math.floor(Math.random()*4);
	switch(rand){
		case 0:	
			enemigos[qene] = new Enemigos(print.cvs.width,print.descartesian(0,"h"),180);
			break;
		case 1:
			enemigos[qene] = new Enemigos(0,print.descartesian(0,"h"),0);
			break;
		case 2:
			enemigos[qene] = new Enemigos(print.descartesian(0,"w"),0,270);
			break;
		case 3:
			enemigos[qene] = new Enemigos(print.descartesian(0,"w"),print.cvs.height,90);
			break;
	}
	qene++;
},1000);