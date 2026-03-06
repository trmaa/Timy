function render(){
	/*for (let w = 0;w < 26;w++) {
	  	for (let h = 0;h < 16;h++) {
	    	print.printimg(
	    	  	'sprites/world/grass0.png',
	    	  	print.center((print.cvs.width/26)*w,"w",timy),print.center((print.cvs.height/16)*h,"h",timy),
	    	  	print.cvs.width/26,print.cvs.height/16
	    	);
	  	}
	}*/
	//ymit
	if(momento == 2){
		print.printimg(
		  	'sprites/demonios/ymit.png',
		  	print.descartesian(-450,"w"),20,
		  	650,650
		);
	} else {
		print.printimg(
		  	'sprites/demonios/dialogo.png',
		  	print.descartesian(-450,"w"),20,
		  	650,650
		);
	}
		//dialogo
	print.printimg(
		'sprites/demonios/caja.png',
		print.descartesian(-450,"w"),550,
		650,150
	);
	print.printext(
		print.descartesian(-425,"w"),650,
		ymit.msg[momento],"Consolas",`${1100/ymit.msg[momento].length}px`,"#fff"
	);
	//player
	print.print(
		timy.x-timy.w/2-5,timy.y-timy.h/2-5,
		500,timy.h+10,
		"rgba(255,0,0,0.2)"
	);
	print.print(
		timy.x-timy.w/2,timy.y-timy.h/2,
		timy.w,timy.h,
		"#f00"
	);
		//respuestas
	for(let i = 0;i < 4;i++){
		print.printext(
			respuestas[0][i].x+50,respuestas[0][i].y,
			respuestas[momento][i].value,"sans-sherif","20px","#ff0"
		);
	}
	print.print(
		timy.x-timy.w/2,timy.y-timy.h/2,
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
}