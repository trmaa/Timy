let timy = new Player(
	//xy
	print.descartesian(0,"w"),print.descartesian(0,"h"),
	//wh
	25,25,
	//mv
	5,1,
	//hp,lv
	100,5
);

let targuet = new Targuet();

//level pass
let timeout = 40;
setInterval(function(){
	timeout--;
	if(timeout <= 0){
		lo(10,6);
	}
},1000);