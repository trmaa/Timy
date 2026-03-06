function render(){
	//casillas
	for(let i = 0;i < 10;i++){
		for(let j = 0;j < 10;j++){
			print.print(
				casillas[i][j].x,casillas[i][j].y,
				print.cvs.width/10-2,print.cvs.height/10-2,
				`rgb(150,${150+Math.pow(casillas[i][j].n,2)*10},150)`
			);
		}
	}
	//numeros y bombas
	for(let i = 0;i < 10;i++){
		for(let j = 0;j < 10;j++){
			if(casillas[i][j].n >= 55){
				print.print(
					casillas[i][j].x,casillas[i][j].y,
					print.cvs.width/10-2,print.cvs.height/10-2,
					"#7f7"
				);
			}
			if(casillas[i][j].n != 0 && casillas[i][j].n < 55){
				print.printext(
					casillas[i][j].x+print.cvs.width/20,casillas[i][j].y+print.cvs.height/20,
					casillas[i][j].n,"Consolas","20px","#fff"
				);
			}
		}
	}
	//tierra
	for(let i = 0;i < 10;i++){
		for(let j = 0;j < 10;j++){
			if(casillas[i][j].s){
				print.print(
					casillas[i][j].x,casillas[i][j].y,
					print.cvs.width/10,print.cvs.height/10,
					"#000"
				);
				if(casillas[i][j].b){
					print.print(
						casillas[i][j].x,casillas[i][j].y,
						print.cvs.width/10,print.cvs.height/10,
						"rgb(140,140,140)"
					);
					print.print(
						casillas[i][j].x,casillas[i][j].y,
						print.cvs.width/10-2,print.cvs.height/10-2,
						"#ff0"
					);
				}
			}
		}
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
	print.printext(print.cvs.width-1000,50,`Te apetece un buscaminas azaroso?`,"Consolas","50px","#fff");
	print.printext(200,print.cvs.height-100,`I don't uderstand dog language...`,"Comic-sans","25px","#ff0");
}