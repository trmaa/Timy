let bombas = [];

function crear(){
	for(let i = 0;i < 10;i++){
	    bombas[i] = {"x":0,"y":0};
	
	    bombas[i]["x"] = Math.floor(Math.random()*(8-2)+2);
	    bombas[i]["y"] = Math.floor(Math.random()*(8-2)+2);
	}
	comp();
}crear();

function comp(){
	for(let i = 0;i < bombas.length;i++){
		for(let j = i+1;j < bombas.length;j++){
			if(bombas[i]["x"] == bombas[j]["x"] && bombas[i]["y"] == bombas[j]["y"]){
				crear();
			}
		}
		if(bombas[i]["x"] == 5 && bombas[i]["y"] == 4){
			crear();
		}
	}
}