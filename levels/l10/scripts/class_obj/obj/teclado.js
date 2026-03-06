let teclas = [];
let letras = [
	"Q","W","E","R","T","Y","U","I","O","P",
	"A","S","D","F","G","H","J","K","L","Ñ",
	"Z","X","C","V","B","N","M","ENTER","SUPR","BACK"
];

for(let f = 0;f < 3;f++){
	teclas[f] = [];
	for(let c = 0;c < 10;c++){
		teclas[f][c] = new Contenedor(
			70+100*(c+1),print.cvs.height-50*(f+1),
			letras[(2-f)*10+c],c,f
		);
	}
}