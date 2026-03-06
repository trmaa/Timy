function render(){
	//player
	print.print(
		timy.x,timy.y,
		timy.w,timy.h,
		"#f00"
	);
	//paredes
	for(let i = 0;i < walls.length;i++){
		print.print(
			walls[i].x,walls[i].y,
			walls[i].w,walls[i].h,
			"#f0f"
		);
	}
	//agua
	print.print(
		0,print.cvs.height-100,
		print.cvs.width,100,
		"#05f"
	);
	for(let i = 0;i < agua.length;i++){
		if(agua[i].x >= print.cvs.width){
			agua[i].a = -1;
		}
		if(agua[i].x <= -100){
			agua[i].a = 1;
			agua[i].x += agua[i].v*agua[i].a;
		} else {
			agua[i].x += agua[i].v*agua[i].a;
		}
		print.print(
			agua[i].x,agua[i].y,
			150,5,
			agua[i].c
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
	print.printext(print.cvs.width-500,200,`정국이가 포우를 노는 꿈을 꿨어`,"Consolas","25px","#fff");

	print.printext(200,print.cvs.height-140,`what a fucking weeb, `,"Comic-sans","20px","#ff0");
	print.printext(200,print.cvs.height-120,`I had enough frome odd people like ya. Stop that, fucking furry.`,"Comic-sans","20px","#ff0");
}

class Agua{
	constructor(x,y,a,v,c){
		this.x = x;
		this.y = y;
		this.a = a;
		this.v = v;
		this.c = c;
	}
}

let agua = [];
let rand = 0;

for(let i = 0;i < 10;i++){
	rand = Math.floor(Math.random()*(2+1)-1);
	if(rand != 0){
		agua[i] = new Agua(
			Math.random()*print.cvs.width,
			Math.random()*((print.cvs.height-10)-(print.cvs.height-105))+(print.cvs.height-105),
			rand,
			Math.random()*(1-0.2)+0.2,
			`rgb(0,${Math.random()*(200-90)+90},255)`
		);
	} else {
		i -= 1;
	}
}