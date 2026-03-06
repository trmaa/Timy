let enemigos = [];
var i = 0;

setInterval(function(){
	enemigos[i] = new Enemigos(print.descartesian(-10,"w"),print.descartesian(120,"h"),2,(Math.random()*(300-220)+220)*(-2*Math.PI/360));
	i++;
},250);