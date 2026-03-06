function render(){
	//estrellas
	for(let i = 0;i < fisicas.t/500;i++){
		print.print(
			Math.random()*print.cvs.width,Math.random()*print.cvs.height,
			Math.random()*fisicas.t/250,Math.random()*fisicas.t/250,
			`rgba(${Math.random()*100},${Math.random()*100+100},${Math.random()*100+100},1)`
		);
	}
	//casillas
	for(let f = 0;f < 6;f++){
		for(let c = 0;c < 5;c++){
			if(contenedores[f][c].state == 0){
				print.print(
					contenedores[f][c].x,contenedores[f][c].y,
					95,75,"#555"
				);
			}
			if(contenedores[f][c].state == 2){
				print.print(
					contenedores[f][c].x,contenedores[f][c].y,
					95,75,"#dd5"
				);
			}
			if(contenedores[f][c].state == 3){
				print.print(
					contenedores[f][c].x,contenedores[f][c].y,
					95,75,"#5d5"
				);
			}
			print.printext(
				contenedores[f][c].x+35,contenedores[f][c].y+55,contenedores[f][c].vf,"Consolas","60px","#fff"
			);
		}
	}
	//teclado
	for(let f = 0;f < 3;f++){
		for(let c = 0;c < 10;c++){
			if(teclas[f][c].state == 0){
				print.print(
					teclas[f][c].x,teclas[f][c].y,
					95,45,"#555"
				);
			}
			if(teclas[f][c].state == 2){
				print.print(
					teclas[f][c].x,teclas[f][c].y,
					95,45,"#dd5"
				);
			}
			if(teclas[f][c].state == 3){
				print.print(
					teclas[f][c].x,teclas[f][c].y,
					95,45,"#5d5"
				);
			}
			print.printext(
				teclas[f][c].x+45,teclas[f][c].y+20,teclas[f][c].vr,"Consolas","20px","#fff"
			);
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
	print.printext(print.cvs.width-1000,50,`wordle castellano con verbos`,"Consolas","50px","#fff");
	print.printext(200,print.cvs.height-200,`wordel in dogs 7n7 `,"Comic-sans","25px","#ff0");
}
//parpadeo
setInterval(function(){
	print.cls(`rgba(${Math.random()*100},${Math.random()*5},${Math.random()*15},${Math.random()*fisicas.t/7000})`);
},Math.random()*(100-20)+20);