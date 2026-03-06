let povs = [];

for(i = 0;i < raycasts.length;i++){
	povs[i] = new Pov(0,0,0);
}

function povsUpdate(){
	for(i = 0;i < raycasts.length;i++){
		povs[i].calculate(raycasts[i],i);
	}
}