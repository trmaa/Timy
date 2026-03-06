let enemigos = [];

for(i = 0;i < 5;i++){
    enemigos[i] = new Enemigo(
        //xy
        0,Math.random()*(cvs.height-300),
        //av
        0,Math.random()*10
    );
}

function enemigosUpdate(){
    //normalizar
    for(i = 0;i < enemigos.length;i++){
        if(enemigos[i].a == 0){
            enemigos[i].a = Math.random()*(1-(-1))+(-1);
        }
    }
    for(i = 0;i < enemigos.length;i++){
        enemigos[i].hit(timy);
        enemigos[i].move("x");
    }
}