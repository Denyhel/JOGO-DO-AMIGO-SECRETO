//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let nomeAmigo = [];

//criar uma função para adicionar os nomes
function adicionarAmigo() {
    let nomeDigitado = document.getElementById("amigo").value;
    console.log(nomeDigitado)

    //verificar se o nome é valido
    if (nomeDigitado.trim() == ""){
        alert("Nome não é valido, tente novamente");
        return;
    }

//nomes validados tem que entrar na lista
nomeAmigo.push(nomeDigitado);
console.log(nomeAmigo)
document.getElementById("amigo").value = "";

}

//criar uma função para sortear nomes
function sortearAmigo() {
    //função para sortear mais nomes
    if (nomeAmigo.length === 0) {
        alert("não ha mais nomes para sortear");
        return;
    }

    //gerar um valor aleatorio
    const indexAleatorio = Math.floor(Math.random() * nomeAmigo.length);
    console.log(nomeAmigo[indexAleatorio]);

    //mostrar o nome sorteado
    let nomeSorteado = document.createElement("li");
    let resultadoSorteio = document.getElementById("resultado");
    resultadoSorteio.innerHTML = "";

    nomeSorteado.textContent = nomeAmigo[indexAleatorio];
    resultadoSorteio.appendChild(nomeSorteado);

    nomeAmigo.splice(indexAleatorio, 1);


}

