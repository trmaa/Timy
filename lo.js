let level = 0;

function lo(max,min){
	level = Math.floor(Math.random()*((max+1)-min)+min);

	const path = window.location.pathname;
	const match = path.match(/\/l(\d+)\//);

	if (match) {
		const currentNumber = parseInt(match[1]);
		location.assign(`../l${currentNumber + 1}/level.html`);
	}

	/* LEGACY CLAMP
	for(let i = 0;i < 100;i++){
		if(i == level){
			location.assign(`../l${level}/level.html`);
		}
	}
	*/
}
