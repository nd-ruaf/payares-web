function entrar(){


let musica=document.getElementById("musica");

musica.volume=0.5;

musica.play();



document.querySelector(".inicio").style.display="none";

document.querySelector(".menu").style.display="block";


crearParticulas();


}



function mostrar(tipo){


let titulo="";
let texto="";


if(tipo=="perfil"){

titulo="👤 Mi Perfil";

texto="Soy Yeferson Payares Ayala. Apasionado por la tecnología, los sistemas y la innovación. Mi objetivo es aprender, crear y aportar soluciones digitales al mundo.";

}



if(tipo=="sistemas"){

titulo="💻 Sistemas";

texto="Analizando tecnologías, desarrollando soluciones y comprendiendo cómo los sistemas transforman la manera en que vivimos.";

}



if(tipo=="tele"){

titulo="📡 Telecomunicaciones";

texto="Las redes conectan personas, dispositivos y datos. La comunicación es una de las bases del futuro tecnológico.";

}



if(tipo=="ia"){

titulo="🤖 Inteligencia Artificial";

texto="Explorando nuevas herramientas donde los datos, la automatización y la inteligencia permiten crear nuevas oportunidades.";

}



if(tipo=="futuro"){

titulo="🌎 Mi Visión";

texto="Prepararme para los desafíos tecnológicos del futuro y construir soluciones que generen impacto.";

}



document.getElementById("titulo").innerHTML=titulo;

document.getElementById("texto").innerHTML=texto;


document.querySelector(".ventana").style.display="block";


}



function cerrar(){

document.querySelector(".ventana").style.display="none";

}




function crearParticulas(){


for(let i=0;i<100;i++){


let p=document.createElement("div");

p.style.position="absolute";

p.style.width="3px";

p.style.height="3px";

p.style.background="white";

p.style.borderRadius="50%";


p.style.left=Math.random()*100+"%";

p.style.top=Math.random()*100+"%";


document.body.appendChild(p);


}


}