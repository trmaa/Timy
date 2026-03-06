function render(){
	//ladrillos
	for(let f = 0;f < 4;f++){
		for(let c = 0;c < 10;c++){
			if(ladrillos[f][c].state){
				if(ladrillos[f][c].super <= 20){
					print.print(
						ladrillos[f][c].x,ladrillos[f][c].y,
						print.cvs.width/10,80,
						"#ff0"
					);
				} else {
					print.print(
						ladrillos[f][c].x,ladrillos[f][c].y,
						print.cvs.width/10,80,
						ladrillos[f][c].c
					);
				}		
			}
		}
	}
	//pelota
	for(let i = 0;i < pelotas.length;i++){
		print.print(
			pelotas[i].x-12,pelotas[i].y-12,
			25,25,
			pelotas[i].c
		);
	}
	//player
	print.print(
		timy.x,timy.y,
		timy.w,timy.h,
		"#f00"
	);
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
	print.printext(print.cvs.width-200,500,`pong`,"Consolas","50px","#fff");
	print.printext(print.cvs.width-100,print.cvs.height-150,`<:v`,"Comic-sans","25px","#ff0");
}