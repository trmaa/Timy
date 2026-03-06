function render(){
	//edificio
		//fondo
	print(
		//xy
		descartesian(-200,"w"),0,
		//wh
		400,cvs.height,
		//rgba
		120,0,70,1
	);
		//ventanas
	for(i = 1;i <= wall.length-1;i++){
		print(
			//xy
			wall[i].x,wall[i].y-100,
			//wh
			wall[i].w,100,
			//rgba
			200,0,150,1
		);
	}
		//puertas
	print(
		//xy
		descartesian(-25,"w"),cvs.height-wall[0].h-50,
		//wh
		50,50,
		//rgba
		0,255,0,1
	);
	print(
		//xy
		descartesian(-25,"w"),0,
		//wh
		50,50,
		//rgba
		0,255,0,1
	);
	//walls
	for(i = 0;i < wall.length;i++){
		print(
			wall[i].x,wall[i].y,
			wall[i].w,wall[i].h,
			wall[i].r,wall[i].g,wall[i].b,1
		);
	}
	//enemigos
	for(i = 0;i < enemigos.length;i++){
		print(
			enemigos[i].x,enemigos[i].y,
			20,10,
			0,155,255,1
		);
	}
	//player
	print(
		timy.x,timy.y,
		timy.w,timy.h,
		timy.r,timy.g,timy.b,1
	);
	//texto de fondo
	ctx.fillStyle = "#fff"
	ctx.font = "50px Consolas";
	ctx.fillText("JAJAJAJAJA AHORA ERES MÍO...",descartesian(-200,"w"),100);
	//mensaje de timy
	ctx.fillStyle = "#ff0"
	ctx.font = "20px comic-sans";
	ctx.fillText("Is that spanish?! I just wanted to suicide...",100,cvs.height-150);
	ctx.fillText("Is this the afterlife?",100,cvs.height-100);
	//HDU
	//hp
	ctx.fillStyle = "#fff"
	ctx.font = "20px Consolas";
	ctx.fillText(`HP: ${timy.hp}`,50,40);
	print(
		//xy
		50,50,
		//wh
		100,25,
		//rgba
		50,50,50,1
	);
	print(
		//xy
		50,50,
		//wh
		timy.hp,25,
		//rgba
		255,0,0,1
	);
	//lv
	ctx.fillStyle = "#fff"
	ctx.font = "20px Consolas";
	ctx.fillText(`LV: ${timy.lv}`,150,40);
}