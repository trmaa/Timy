function render(){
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
	print.printext(print.cvs.width-1000,500,`k haces puto haker?`,"Consolas","50px","#fff");
	print.printext(200,print.cvs.height-100,`...`,"Comic-sans","25px","#ff0");
}