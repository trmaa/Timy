function render(){
	//estrellas
	for(let i = 0;i < fisicas.t/500;i++){
		print.print(
			Math.random()*print.cvs.width,Math.random()*print.cvs.height,
			Math.random()*fisicas.t/500,Math.random()*fisicas.t/500,
			"#ff3"
		);
	}
	//bullets
	print.printext(
		//xy
		timy.x-35,timy.y-20,
		//txt
		`${bullets.n}`,"Consolas","15px","#fff"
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
	//enemigos
	for(let i = 0;i < enemigos.length;i++){
		print.print(
			enemigos[i].x,enemigos[i].y,
			25,25,
			"#00f"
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
	print.printext(print.cvs.width-500,50,`if you hit them I'll let you pass`,"Consolas","25px","#fff");

	print.printext(200,print.cvs.height-100,`Ok, I guess...`,"Comic-sans","20px","#ff0");
}