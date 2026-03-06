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
	//room
	print.printimg(
	  	'sprites/world/timyroom0.png',
	  	print.center(print.descartesian(-300,"w"),"w",timy),print.center(print.descartesian(300,"h"),"h",timy),
	  	600,600
	);
	//player
	print.printimg(
		`sprites/timy/${timy.dir}/timy${timy.sprite}.png`,
		print.descartesian(0,"w")-timy.w/2,print.descartesian(0,"h")-timy.h/2,
		timy.w,timy.h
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
	print.print(500-(timy.msg.length/2)*10-20,print.cvs.height/2,timy.msg.length*10+20,30,"rgba(100,50,0,0.5)");
	print.printext(500-(timy.msg.length/2)*10,print.cvs.height/2+20,timy.msg,"sans-sherif","20px","#ff0");
}
