let contenedores = [];

for(let f = 0;f < 6;f++){
	contenedores[f] = [];
	for(let c = 0;c < 5;c++){
		contenedores[f][c] = new Contenedor(
			320+100*(c+1),80*(f+1),
			words[id][c],c,f
		);
	}
}