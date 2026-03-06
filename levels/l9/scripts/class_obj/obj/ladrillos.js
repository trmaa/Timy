let ladrillos = [];

for(let f = 0;f < 4;f++){
	ladrillos[f] = [];
	for(let c = 0;c < 10;c++){
		ladrillos[f][c] = new Contenedor(
			print.cvs.width/10*c,80*(f+1),
			c,f,
			`rgb(${Math.random()*255},${Math.random()*55+200},${Math.random()*55+200})`,
			Math.floor(Math.random()*100)
		);
	}
}