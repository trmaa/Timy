let walls = [];

//suelo
walls[0] = new Wall(
	//xy
	0,print.cvs.height-150,
	//wh
	print.cvs.width,50,
);
//escaleras
walls[1] = new Wall(
	//xy
	print.descartesian(-170,"w"),print.descartesian(140,"h"),
	//wh
	100,20,
);
walls[2] = new Wall(
	//xy
	print.descartesian(-120,"w"),print.descartesian(-60,"h"),
	//wh
	100,20,
);
walls[3] = new Wall(
	//xy
	print.descartesian(40,"w"),print.descartesian(90,"h"),
	//wh
	100,20,
);
walls[4] = new Wall(
	//xy
	print.descartesian(0,"w"),print.descartesian(270,"h"),
	//wh
	100,20,
);
walls[5] = new Wall(
	//xy
	print.descartesian(-200,"w"),print.descartesian(330,"h"),
	//wh
	100,20,
);


setInterval(function(){
	walls[walls.length] = new Wall(
		Math.random()*((timy.x+200)-(timy.x-250))+(timy.x-250),-20,
		100,20
	);
},6000);

/*let walls = [];

//suelo
walls[0] = new Wall(
	//xy
	0,print.cvs.height-50,
	//wh
	print.cvs.width,50,
);
//escaleras
walls[1] = new Wall(
	//xy
	print.descartesian(40,"w"),print.descartesian(-200,"h"),
	//wh
	100,20,
);
walls[2] = new Wall(
	//xy
	print.descartesian(-180,"w"),print.descartesian(-50,"h"),
	//wh
	100,20,
);
walls[3] = new Wall(
	//xy
	print.descartesian(40,"w"),print.descartesian(100,"h"),
	//wh
	100,20,
);*/