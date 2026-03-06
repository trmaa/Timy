function render(){
	//estrellas
	for(let i = 0;i < fisicas.t/500;i++){
		print.print(
			Math.random()*print.cvs.width,Math.random()*print.cvs.height,
			Math.random()*fisicas.t/500,Math.random()*fisicas.t/500,
			"#f0f"
		);
	}
	//player
	print.print(
		timy.x-timy.w/2,timy.y-timy.h/2,
		timy.w,timy.h,
		"#f00"
	);
		//target
	print.print(
		(targuet.x-1)+(targuet.y-timy.y),(targuet.y-1)-(targuet.x-timy.x),
		targuet.w,targuet.h,
		"#f00"
	);
	//enemigos
	for(let i = 0;i < enemigos.length;i++){
		print.print(
			enemigos[i].x,enemigos[i].y,
			5,5,
			"#fff"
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
	print.printext(print.cvs.width-1000,50,`Aquesta és la primera porta...`,"Consolas","50px","#fff");
	print.printext(200,print.cvs.height-100,`first door?`,"Comic-sans","25px","#ff0");
}