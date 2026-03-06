let timy = new Player(
	//xy
	print.descartesian(0,"w"),print.descartesian(-200,"h"),
	//wh
	100,100,
	//mva
	5,2.5,
	//c
	"#f00",
	//hp,lv
	100,3
);

//level pass
let timeout = 10;
setInterval(function(){
	timeout--;
	if(timeout <= 0){
		lo(5,1);
	}
},1000);