//creación del canvas
document.write(`<canvas id="canvas"></canvas>`);

let cvs = document.querySelector("#canvas");
let ctx = cvs.getContext("2d");

cvs.width = 1280;
cvs.height = 720;

//funciones
function print(x,y,w,h,r,g,b,a){
	ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
	ctx.fillRect(x,y,w,h);
}

function cls(r,g,b,a){
	ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
	ctx.fillRect(0,0,cvs.width,cvs.height);
}

function cartesian(x,m){
	if(m == "w"){
		return x-(cvs.width/2);
	}
	if(m == "h"){
		return (cvs.height/2)-x;
	} 
}
function descartesian(x,m){
	if(m == "w"){
		return x+(cvs.width/2);
	}
	if(m == "h"){
		return (cvs.height/2)-x;
	}
}