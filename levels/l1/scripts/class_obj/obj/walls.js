let wall = [];

//suelo
wall[0] = new Wall(
	//xy
	0,cvs.height-50,
	//wh
	cvs.width,50,
	//rgb
	100,0,50
);
//escaleras
wall[1] = new Wall(
	//xy
	descartesian(40,"w"),descartesian(-200,"h"),
	//wh
	100,20,
	//rgb
	100,0,50
);
wall[2] = new Wall(
	//xy
	descartesian(-180,"w"),descartesian(-50,"h"),
	//wh
	100,20,
	//rgb
	100,0,50
);
wall[3] = new Wall(
	//xy
	descartesian(40,"w"),descartesian(100,"h"),
	//wh
	100,20,
	//rgb
	100,0,50
);