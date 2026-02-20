const resposta = window.prompt("Digite um numero: ");

if (resposta >= 5 && resposta < 7) {
    window.alert("voce ganhou amora!")
} else if (resposta >= 9 && resposta < 12) {
    window.alert("voce teve sorte grande!")
    const nome = window.prompt("Digite seu nome: ");
    window.alert(`Parabens! ${nome}`)
    for(let i = 0; i <= 1; i++) {
        window.alert(`voce e um(a) jumento(a) ${nome}`)
    }
} else {
    window.alert("que pena, ganhou nada hahaha")
    const nome = window.prompt("Digite seu nome por gentileza: ");
    if (nome === "Adryelle" || nome === "adryelle") {
        const resp = window.confirm("voce e uma copia?");
        if (resp === true) {
            window.alert("voce sera  eliminado em 3...2...1...")
        } else {
            window.alert("foi oque eu pensei, agora vaza copia barata feia!")
        }
    } else {
        window.alert(`não se preocupe ${nome}, recarregue a pagina e tente novamente!`)
    }
}