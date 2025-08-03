function adicionarAmigo(){
    let amigo = document.getElementById("amigo").value;
    // console.log("tentei")
    if (amigo.trim() !== ""){
        let lista = document.getElementById("listaAmigos");
        let novoItem = document.createElement("li");
        novoItem.textContent = amigo;
        lista.appendChild(novoItem);
        document.getElementById("amigo").value = "";
    } else{
        alert("Por favor digite um nome válido.");
    }
}


function sortearAmigo(){
    let lista = document.getElementById("listaAmigos");
    let itens = lista.getElementsByTagName("li");
  
    if(itens.length === 0){
        alert("Não foi inserido nome!");
          return;
    }

let nomes = [];
for (let i = 0; i < itens.length; i++){
    nomes.push(itens[i].textContent)
}

let sorteado = Math.floor(Math.random() * nomes.length);
let nomeSorteado = nomes[sorteado];

let resultado = document.getElementById("resultado");
resultado.innerHTML = `<li>${nomeSorteado} foi sorteado! </li>`;

}