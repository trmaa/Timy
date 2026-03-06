function render(){
	//door
	print.print(
		print.center(door.x,"w",timy),print.center(door.y-160,"h",timy),
		200,200,
		"#ff0"
	);
	//player
	print.printimg(
		`sprites/timy${timy.sprite}.png`,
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
	print.printext(200+Math.random()*(1+1)-1,print.cvs.height-200+Math.random()*(1+1)-1,`I get my body back. This's reality.`,"Comic-sans","25px",`rgba(255,255,0,${Math.random()})`);
	print.printext(200+Math.random()*(1+1)-1,print.cvs.height-160+Math.random()*(1+1)-1,`Where I'm? I guess I must go forward...`,"Comic-sans","25px",`rgba(255,255,0,${Math.random()})`);
	if(timy.y > print.descartesian(-2000,"h") || timy.x < print.descartesian(-2000,"w" || timy.x > print.descartesian(2000,"w"))){
		print.printext(100,print.cvs.height/2-150,`WHERE ARE`,"Consolas","150px","#fff");
		print.printext(100,print.cvs.height/2-25,`U GOING?`,"Consolas","150px","#fff");
		timy.hp--;
	}
}