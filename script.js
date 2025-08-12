
const API_URL = "https://api-mural.onrender.com/recados"; 


const imas = [
    "images/ima1.png",
    "images/ima2.png",
    "images/ima3.png",
    "images/ima5.png",
    "images/ima6.png",
    "images/ima7.png",
    "images/ima8.png",
    "images/ima9.png",
    "images/ima10.png",
    "images/ima4.png"
];


const coresPostIt = [
    "#FCFCC5", 
    "#F2BEB3", 
    "#DBF2D5", 
    "#D5EEF2", 
    "#D9BDD7"  
];


function criarCard(recado) {
    const li = document.createElement("li");
    li.classList.add("card");


    const imaAleatorio = imas[Math.floor(Math.random() * imas.length)];

    const corAleatoria = coresPostIt[Math.floor(Math.random() * coresPostIt.length)];

    const rotacaoAleatoria = `${(Math.random() * 12 - 6).toFixed(2)}deg`;
   
    const deslocX = `${(Math.random() * 20 - 10).toFixed(1)}px`; 
    const deslocY = `${(Math.random() * 20 - 10).toFixed(1)}px`; 
    

    li.style.setProperty("--rotacao", rotacaoAleatoria);
    li.style.backgroundColor = corAleatoria;
    li.style.transform = `rotate(${rotacaoAleatoria}) translate(${deslocX}, ${deslocY})`;

    
    const imgIma = document.createElement("img");
    imgIma.src = imaAleatorio;
    imgIma.classList.add("imagem-ima");

   
    const autor = document.createElement("div");
    autor.classList.add("autor");
    autor.textContent = recado.autor;

  
function ordenarPorData() {
    if (!window.listaRecados) return;
    const listaOrdenada = [...window.listaRecados].sort((a, b) => {
        return new Date(b.data_criacao) - new Date(a.data_criacao);
    });
    exibirRecados(listaOrdenada);
}


document.getElementById("btn-ordenar-data").addEventListener("click", ordenarPorData);


   
    const mensagem = document.createElement("div");
    mensagem.classList.add("mensagem");
    mensagem.textContent = recado.mensagem;

  
    const data = document.createElement("div");
    data.classList.add("data");
    const dataObj = new Date(recado.data_criacao);
    data.textContent = dataObj.toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });

  
    li.appendChild(imgIma);
    li.appendChild(autor);
    li.appendChild(mensagem);
    li.appendChild(data);

    return li;
}


function carregarRecados() {
    fetch(API_URL)
        .then(response => {
            if (!response.ok) {
                throw new Error("Erro ao buscar dados");
            }
            return response.json();
        })
        .then(dados => {
            exibirRecados(dados);
        })
        .catch(err => {
            console.error("Ocorreu um erro:", err);
        });
}


function exibirRecados(recados) {
    const mural = document.getElementById("mural-lista");
    mural.innerHTML = "";

    recados.forEach(recado => {
        const card = criarCard(recado);
        mural.appendChild(card);
    });

    window.listaRecados = recados;
}


function ordenarPorAutor() {
    if (!window.listaRecados) return;
    const listaOrdenada = [...window.listaRecados].sort((a, b) =>
        a.autor.localeCompare(b.autor, "pt-BR")
    );
    exibirRecados(listaOrdenada);
}


document.getElementById("btn-ordenar").addEventListener("click", ordenarPorAutor);

carregarRecados();


document.getElementById("btn-adicionar").addEventListener("click", () => {
    document.getElementById("form-container").classList.remove("oculto");
});


document.getElementById("cancelar-recado").addEventListener("click", () => {
    document.getElementById("form-container").classList.add("oculto");
});


document.getElementById("salvar-recado").addEventListener("click", () => {
    const autor = document.getElementById("novo-autor").value.trim();
    const mensagem = document.getElementById("nova-mensagem").value.trim();

    if (!autor || !mensagem) {
        alert("Preencha todos os campos!");
        return;
    }

    const novoRecado = {
        autor,
        mensagem,
        data_criacao: new Date().toISOString()
    };

    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(novoRecado)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Erro ao salvar recado");
        }
        return response.json();
    })
    .then(() => {
        document.getElementById("form-container").classList.add("oculto");
        document.getElementById("novo-autor").value = "";
        document.getElementById("nova-mensagem").value = "";
        carregarRecados(); 
    })
    .catch(err => {
        console.error(err);
        alert("Erro ao salvar recado.");
    });
});


