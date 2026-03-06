function render(){
	//lineas de la carretera
	for(let i = 0;i < lineas.length;i++){
		lineas[i].update();
		print.print(
			lineas[i].x-(lineas[i].w/2),lineas[i].y,
			lineas[i].w,lineas[i].h,
			"#eb5"
		);
	}
	//el camino está en el cls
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
			enemigos[i].w,enemigos[i].h,
			"#0f0"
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
	print.printext(print.cvs.width-500,50,`احذر من السيارات`,"Consolas","50px","#fff");

	print.printext(print.cvs.width-300,100,`This is geting so long >.<`,"Comic-sans","20px","#ff0");
	//coundown
	print.printext(300,print.descartesian(0,"h"),timeout,"Arial","150px","#f0f");
}

class Linea{
	constructor(x,y,v,a){
		this.x = x;
		this.y = y;
		this.w = 43;
		this.h = 100;
		this.v = v;
		this.a = a;
	}
	update(){
		this.move();
		this.sice();
	}
	move(){
		this.x += this.y*this.v*0.01*Math.cos(this.a);
		this.y += this.y*this.v*0.01*Math.sin(this.a);
	}
	sice(){
		this.h = (this.y*0.5)-50;
		if(this.w < 0 || this.h < 0){
			this.h = 0;
		}
	}
}

let lineas = [];
let linea = 0;

setInterval(function(){
	lineas[linea] = new Linea(print.descartesian(0,"w"),print.descartesian(85,"h"),1,90*(2*Math.PI/360));
	linea++;
},500);