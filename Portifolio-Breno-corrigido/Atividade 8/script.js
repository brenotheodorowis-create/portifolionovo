let contasorte = 0;
let contaazar = 0;

function sorte(){
    let min = 1;
    let max = 100;
    let dif =  max - min;
    let aleatorio = Math.random();
    let num = min + Math.trunc(dif * aleatorio);

    let mostrar =  document.getElementByid('resultado');

    if(num > 50){
        contasorte++;
        mostrar.innerHTML = `<p>SORTE: ${contasorte}</p><img src="https://img.magnific.com/fotos-premium/um-trevo-verde-com-um-trevo-verde-nele_1046684-41042.jpg?semt=ais_hybrid&w=740&q=80">`;
    }else{
        contaazar++;
        mostar.innerHTML = `<p>AZAR: ${contaazar}</p><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw_WSVz1eCkXQKVMnkuRaASFSukXCTb1jUMeihKTuBc3CLGuwg1ijGwBU&s=10">`;
    }
}