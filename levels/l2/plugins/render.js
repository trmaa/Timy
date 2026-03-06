function render(){
	//bullets
	print.printext(
		//xy
		print.descartesian(-350,"w"),print.descartesian(-100,"h"),
		//txt
		`${bullets.n}`,"Consolas","400px","#626"
	);
	for(let i = 0;i < 100;i++){
		print.print(
			balas[i].x,balas[i].y,
			5,5,
			"#ff0"
		);
	}
	//player
	print.print(
		timy.x-timy.w/2,timy.y-timy.h/2,
		timy.w,timy.h,
		timy.c
	);
		//target
	print.print(
		timy.x+(100*Math.cos(timy.a*(2*Math.PI/360))),timy.y-(100*Math.sin(timy.a*(2*Math.PI/360))),
		//wh
		5,5,
		timy.c
	);
	//enemigos
	for(let i = 0;i < enemigos.length;i++){
		print.print(
			enemigos[i].x,enemigos[i].y,
			25,25,
			"#0f0"
		);
	}
	//walls
	for(let i = 0;i < walls.length;i++){
		print.print(
			walls[i].x,walls[i].y,
			walls[i].w,walls[i].h,
			walls[i].c
		);
	}
	//HDU
		//hp
	print.printext(50,40,`HP: ${timy.hp}`,"Consolas","20px","#fff");
	print.print(
		//xy
		50,50,
		//wh
		100,25,
		//c
		"#333"
	);
	print.print(
		//xy
		50,50,
		//wh
		timy.hp,25,
		//c
		"#f00"
	);
		//lv
	print.printext(150,40,`LV: ${timy.lv}`,"Consolas","20px","#fff");
	//msgs
	print.printext(print.cvs.width-1000,50,`Gli zombie ti uccideranno. Prendi questo fucile, ma fai attenzione,`,"Consolas","25px","#fff");
	print.printext(print.cvs.width-1000,80,`che meno proiettili gli sono rimasti, prima mancherà e tu morirai.`,"Consolas","25px","#fff");

	print.printext(200,print.cvs.height-100,`Wtf, turquish? zombies? bruh...`,"Comic-sans","20px","#ff0");
}