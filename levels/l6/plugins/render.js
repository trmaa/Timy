function render(){
	//POV
	for(i = 0;i < povs.length;i++){
		if(raycasts[i].s == true){
			print(
				povs[i].x,povs[i].y + Math.random()*fisicas.t/100-fisicas.t/100,
				//wh
				Math.random()*3,povs[i].h,
				//rgb
				//255, 255, ((raycasts[i].x-timy.x)/Math.cos(raycasts[i].a*(2*Math.PI/360))), 1
				Math.random()*155,Math.random()*50+(((1024-timy.x)+(576-timy.y))/2),Math.random()*155,1
			);	
		}
	}
	// //pared
	/*for(i = 0;i < walls.length;i++){
	 	print(
	 		walls[i].x,walls[i].y,
	 		walls[i].w,walls[i].h,
	 		walls[i].r,walls[i].g,walls[i].b,1
	 	);
	}
	 //player
	print(
	 	timy.x-(timy.w/2),timy.y-(timy.w/2),
	 	timy.w,timy.h,
	 	timy.r,timy.g,timy.b,1
	);*/
	//texto de fondo
	ctx.fillStyle = "#fff"
	ctx.font = "50px Consolas";
	ctx.fillText("死ね、てめっ！",descartesian(0,"w"),cvs.height-50);
	//mensaje de timy
	ctx.fillStyle = "#ff0"
	ctx.font = "20px comic-sans";
	ctx.fillText("Bruh... I hope so.",50,200);
	//HDU
	//hp
	ctx.fillStyle = "#fff"
	ctx.font = "20px Consolas";
	ctx.fillText(`HP: ${timy.hp}`,50,40);
	print(
		//xy
		50,50,
		//wh
		100,25,
		//rgba
		50,50,50,1
	);
	print(
		//xy
		50,50,
		//wh
		timy.hp,25,
		//rgba
		255,0,0,1
	);
	//lv
	ctx.fillStyle = "#fff"
	ctx.font = "20px Consolas";
	ctx.fillText(`LV: ${timy.lv}`,150,40);
	// //rays
	/*for(i = 0;i < raycasts.length;i++){
	 	if(true){
			print(
	 			raycasts[i].x,raycasts[i].y,
	 			//wh
	 			5,5,
	 			//rgba
	 			255,255,0,1
	 		);
	 	}
	}*/
}
//parpadeo
setInterval(function(){
	cls(Math.random()*15,Math.random()*5,Math.random()*15,1);
},Math.random()*(200-100)+100);
