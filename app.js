// BANCO DE DADOS PADRÃO ATUALIZADO COM OS NOVOS NOMES DE ARQUIVO
const bancoDesafios = {
    clique: [
        { perguntaTexto: "Onde está a Maçã?", perguntaAudio: "audios/pai-pergunta-01.ogg", fotoGuia: "imagens/pai.png", correta: "🍎", opcoes: ["🍎", "🍌", "🍇", "🍊"] },
        { perguntaTexto: "Qual é a cor Vermelha?", perguntaAudio: "audios/pai-pergunta-02.ogg", fotoGuia: "imagens/pai.png", correta: "🔴", opcoes: ["🔴", "🟢", "🔵", "🟡"] },
        { perguntaTexto: "Mostra o Número 3!", perguntaAudio: "audios/pai-pergunta-03.ogg", fotoGuia: "imagens/pai.png", correta: "3️⃣", opcoes: ["1️⃣", "2️⃣", "3️⃣", "4️⃣"] },
        { perguntaTexto: "Cadê o Carro?", perguntaAudio: "audios/pai-pergunta-04.ogg", fotoGuia: "imagens/pai.png", correta: "🚗", opcoes: ["✈️", "🚗", "🚢", "🚲"] },
        { perguntaTexto: "Qual letra é o A?", perguntaAudio: "audios/pai-pergunta-05.ogg", fotoGuia: "imagens/pai.png", correta: "A", opcoes: ["A", "B", "C", "D"] },
        { perguntaTexto: "Onde está o Número 1?", perguntaAudio: "audios/mae-pergunta-16.ogg", fotoGuia: "imagens/mae.jpeg", correta: "1️⃣", opcoes: ["1️⃣", "4️⃣", "7️⃣", "9️⃣"] },
        { perguntaTexto: "Qual é a cor Verde?", perguntaAudio: "audios/mae-pergunta-17.ogg", fotoGuia: "imagens/mae.jpeg", correta: "🟢", opcoes: ["🔴", "🟢", "🔵", "🟡"] },
        { perguntaTexto: "Cadê a Laranja?", perguntaAudio: "audios/mae-pergunta-18.ogg", fotoGuia: "imagens/mae.jpeg", correta: "🍊", opcoes: ["🍎", "🍌", "🍇", "🍊"] }
    ],
    arrastar: [
        { perguntaTexto: "Carro na Garagem!", perguntaAudio: "audios/pai-pergunta-15.ogg", fotoGuia: "imagens/pai.png", itemDrag: "🚗", itemDrop: "🏠" },
        { perguntaTexto: "Avião no Céu!", perguntaAudio: "audios/pai-pergunta-10.ogg", fotoGuia: "imagens/pai.png", itemDrag: "✈️", itemDrop: "☁️" },
        { perguntaTexto: "Peixinho no Aquário!", perguntaAudio: "audios/pai-pergunta-12.ogg", fotoGuia: "imagens/pai.png", itemDrag: "🐟", itemDrop: "🧼" },
        { perguntaTexto: "Fruta na Cesta!", perguntaAudio: "audios/mae-pergunta-30.ogg", fotoGuia: "imagens/mae.jpeg", itemDrag: "🍎", itemDrop: "🧺" },
        { perguntaTexto: "Abelha na Flor!", perguntaAudio: "audios/mae-pergunta-21.ogg", fotoGuia: "imagens/mae.jpeg", itemDrag: "🐝", itemDrop: "🌻" },
        { perguntaTexto: "Macaco no Galho!", perguntaAudio: "audios/mae-pergunta-26.ogg", fotoGuia: "imagens/mae.jpeg", itemDrag: "🐒", itemDrop: "🌳" }
    ],
    memoria: [
        { perguntaTexto: "Ache os pares das frutas!", perguntaAudio: "audios/pai-pergunta-14.ogg", fotoGuia: "imagens/pai.png", itens: ["🍎", "🍌", "🍇", "🍊", "🍉"] },
        { perguntaTexto: "Ache as cores iguais!", perguntaAudio: "audios/pai-pergunta-07.ogg", fotoGuia: "imagens/pai.png", itens: ["🔴", "🔵", "🟢", "🟡", "🟣"] },
        { perguntaTexto: "Combine os transportes!", perguntaAudio: "audios/mae-pergunta-19.ogg", fotoGuia: "imagens/mae.jpeg", itens: ["🚗", "✈️", "🚢", "🚂", "🚲"] },
        { perguntaTexto: "Encontre os números!", perguntaAudio: "audios/mae-pergunta-23.ogg", fotoGuia: "imagens/mae.jpeg", itens: ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣"] }
    ]
};

let modoAtual = "";
let sequenciaAtual = [];
let indexAtualNoModo = 0;
let desafioAtual = null;
let audioPergunta = null;
let respondendo = false;

let cartasDoJogo = [];
let itemAlvoMemoria = "";
let itensPendentesMemoria = []; 

function emba(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function selecionarModo(modo) {
    modoAtual = modo;
    document.getElementById("tela-menu").style.display = "none";
    document.getElementById("tela-jogo").style.display = "block";
    
    if (modo === "ordem") {
        const minInput = parseInt(document.getElementById("num-min").value);
        const maxInput = parseInt(document.getElementById("num-max").value);
        
        const vMin = Math.max(0, isNaN(minInput) ? 0 : minInput);
        const vMax = Math.max(vMin + 1, isNaN(maxInput) ? 31 : maxInput);

        let sequenciaNumericaCustom = [];
        for (let i = vMin; i <= vMax; i++) {
            sequenciaNumericaCustom.push(String(i));
        }

        sequenciaAtual = [
            { 
                perguntaTexto: "Coloque o Alfabeto Completo na ordem!", 
                perguntaAudio: "audios/mae-ordem-alfabeto.ogg", 
                fotoGuia: "imagens/mae.jpeg", 
                final: ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"] 
            },
            { 
                perguntaTexto: `Organize os números do ${vMin} até o ${vMax}!`, 
                perguntaAudio: "audios/pai-ordem-numeros.ogg", 
                fotoGuia: "imagens/pai.png", 
                final: sequenciaNumericaCustom 
            }
        ];
        emba(sequenciaAtual); 
    } else {
        sequenciaAtual = [...bancoDesafios[modo]];
        emba(sequenciaAtual);
    }
    
    indexAtualNoModo = 0; 
    carregarDesafioSequencial();
}

function voltarAoMenu() {
    if (audioPergunta) audioPergunta.pause();
    document.getElementById("tela-jogo").style.display = "none";
    document.getElementById("tela-menu").style.display = "block";
    document.getElementById("mensagem").textContent = "";
}

function tocarAudioPergunta(caminhoAudio) {
    if (audioPergunta) {
        audioPergunta.pause();
        audioPergunta.currentTime = 0;
    }
    audioPergunta = new Audio();
    audioPergunta.src = caminhoAudio;
    audioPergunta.load();
    audioPergunta.play().catch(e => console.log("Áudio retido pelo navegador."));
}

function tocarFeedbackAudio(tipo, aoTerminar) {
    if (audioPergunta) audioPergunta.pause(); 

    let locutor = desafioAtual.fotoGuia.includes("pai") ? "pai" : "mae";
    let caminho = `audios/${locutor}-${tipo}.ogg`;
    let audioFeedback = new Audio(caminho);

    if (aoTerminar) audioFeedback.onended = aoTerminar; 
    audioFeedback.play().catch(e => {
        console.log("Áudio não encontrado ou bloqueado: " + caminho);
        if (aoTerminar) setTimeout(aoTerminar, 1500); 
    });
}

function tocarSomElementoIndividual(simbolo, aoTerminar) {
    if (audioPergunta) audioPergunta.pause();

    let locutor = desafioAtual.fotoGuia.includes("pai") ? "pai" : "mae";
    let nomeArquivo = simbolo.toLowerCase();
    let caminho = `audios/${locutor}-${nomeArquivo}.ogg`;
    let audioElem = new Audio(caminho);

    if (aoTerminar) audioElem.onended = aoTerminar;
    audioElem.play().catch(e => {
        console.log("Voz do caractere individual não encontrada: " + caminho);
        if (aoTerminar) aoTerminar(); 
    });
}

function carregarDesafioSequencial() {
    respondendo = false;
    document.getElementById("mensagem").textContent = "";
    document.getElementById("container-clique").style.display = "none";
    document.getElementById("container-arrastar").style.display = "none";
    document.getElementById("container-memoria").style.display = "none";
    document.getElementById("container-ordem").style.display = "none";

    desafioAtual = sequenciaAtual[indexAtualNoModo];
    document.getElementById("pergunta-texto").textContent = desafioAtual.perguntaTexto;
    document.getElementById("foto-guia").src = desafioAtual.fotoGuia;

    tocarAudioPergunta(desafioAtual.perguntaAudio);

    if (modoAtual === "clique") {
        document.getElementById("container-clique").style.display = "grid";
        const botoes = document.querySelectorAll(".btn-opcao");
        desafioAtual.opcoes.forEach((opcao, i) => {
            botoes[i].textContent = opcao;
            botoes[i].style.backgroundColor = "#f8fafc";
        });
    } 
    else if (modoAtual === "arrastar") {
        document.getElementById("container-arrastar").style.display = "block";
        const dragItem = document.getElementById("drag-item");
        const dropZone = document.getElementById("drop-zone");
        dragItem.textContent = desafioAtual.itemDrag;
        dropZone.textContent = desafioAtual.itemDrop;
        dropZone.style.backgroundColor = "#f8fafc";
        dragItem.style.transform = "translate(0px, 0px)";
        configurarFisicaArrastar(dragItem, dropZone);
    } 
    else if (modoAtual === "memoria") {
        document.getElementById("container-memoria").style.display = "block";
        inicializarJogoMemoria();
    } 
    else if (modoAtual === "ordem") {
        document.getElementById("container-ordem").style.display = "block";
        inicializarJogoOrdem();
    }
}

function proximoDesafio() {
    indexAtualNoModo = (indexAtualNoModo + 1) % sequenciaAtual.length;
    carregarDesafioSequencial();
}

function desafioAnterior() {
    indexAtualNoModo = (indexAtualNoModo - 1 + sequenciaAtual.length) % sequenciaAtual.length;
    carregarDesafioSequencial();
}

function tocarPerguntaNovamente() {
    if (audioPergunta && !respondendo) {
        audioPergunta.currentTime = 0;
        audioPergunta.play().catch(() => {});
    }
}

// MODO 1: CLIQUE
function verificarRespostaClique(botao) {
    if (respondendo) return;
    respondendo = true;
    const msgDiv = document.getElementById("mensagem");

    if (botao.textContent === desafioAtual.correta) {
        botao.style.backgroundColor = "#bbf7d0";
        msgDiv.style.color = "#16a34a";
        msgDiv.textContent = "🎉 Muito bem! Você acertou!";
        tocarFeedbackAudio("acerto", () => { setTimeout(proximoDesafio, 1500); });
    } else {
        botao.style.backgroundColor = "#fecaca";
        msgDiv.style.color = "#dc2626";
        msgDiv.textContent = "Tente de novo! 🤔";
        tocarFeedbackAudio("erro", () => {
            botao.style.backgroundColor = "#f8fafc";
            msgDiv.textContent = "";
            respondendo = false; 
        });
    }
}

// MODO 2: ARRASTAR
function configurarFisicaArrastar(elDrag, elDrop) {
    let sX = 0, sY = 0, cX = 0, cY = 0;
    elDrag.onpointerdown = (e) => {
        if (respondendo) return;
        sX = e.clientX - cX; sY = e.clientY - cY;
        elDrag.setPointerCapture(e.pointerId);
        elDrag.onpointermove = (ev) => {
            cX = ev.clientX - sX; cY = ev.clientY - sY;
            elDrag.style.transform = `translate(${cX}px, ${cY}px)`;
        };
        elDrag.onpointerup = () => {
            elDrag.onpointermove = null;
            const rDrag = elDrag.getBoundingClientRect();
            const rDrop = elDrop.getBoundingClientRect();
            if (!(rDrag.right < rDrop.left || rDrag.left > rDrop.right || rDrag.bottom < rDrop.top || rDrag.top > rDrop.bottom)) {
                respondendo = true;
                elDrop.style.backgroundColor = "#bbf7d0";
                const msgDiv = document.getElementById("mensagem");
                msgDiv.style.color = "#16a34a";
                msgDiv.textContent = "🎉 Muito bem! Você conseguiu!";
                tocarFeedbackAudio("acerto", () => { setTimeout(proximoDesafio, 1500); });
            } else {
                elDrag.style.transform = "translate(0px, 0px)";
                cX = 0; cY = 0;
            }
        };
    };
}

// MODO 3: MEMÓRIA PROGRESSIVA
function inicializarJogoMemoria() {
    const grid = document.getElementById("grid-memoria");
    grid.innerHTML = "";
    itensPendentesMemoria = [...desafioAtual.itens];
    emba(itensPendentesMemoria);

    let tabuleiro = [...desafioAtual.itens, ...desafioAtual.itens];
    emba(tabuleiro);

    cartasDoJogo = [];
    tabuleiro.forEach((emoji) => {
        const btn = document.createElement("button");
        btn.classList.add("carta-memoria", "virada");
        btn.textContent = emoji;
        btn.dataset.emoji = emoji;
        grid.appendChild(btn);
        cartasDoJogo.push(btn);
    });

    definirNovoAlvoMemoria();

    setTimeout(() => {
        let jaMostrouUmaPista = false;
        cartasDoJogo.forEach(carta => {
            carta.classList.remove("pista-ouro");
            if (carta.dataset.emoji === itemAlvoMemoria && !jaMostrouUmaPista) {
                jaMostrouUmaPista = true;
                carta.classList.add("virada", "pista-ouro");
            } else {
                carta.classList.remove("virada");
            }
        });
        cartasDoJogo.forEach(carta => { carta.onclick = () => clicarCartaMemoria(carta); });
    }, 3500);
}

function definirNovoAlvoMemoria() {
    if (itensPendentesMemoria.length > 0) {
        itemAlvoMemoria = itensPendentesMemoria[0];
        document.getElementById("emoji-alvo").textContent = itemAlvoMemoria;
    }
}

function clicarCartaMemoria(carta) {
    if (respondendo || carta.classList.contains("virada")) return;
    carta.classList.add("virada");
    const msgDiv = document.getElementById("mensagem");

    if (carta.dataset.emoji === itemAlvoMemoria) {
        cartasDoJogo.forEach(c => c.classList.remove("pista-ouro"));
        itensPendentesMemoria.shift(); 
        msgDiv.style.color = "#16a34a";
        msgDiv.textContent = "🎉 Encontrou o par!";

        if (itensPendentesMemoria.length > 0) {
            respondendo = true;
            tocarFeedbackAudio("acerto", () => {
                msgDiv.textContent = "";
                definirNovoAlvoMemoria();
                const novaPista = cartasDoJogo.find(c => c.dataset.emoji === itemAlvoMemoria && !c.classList.contains("virada"));
                if (novaPista) novaPista.classList.add("virada", "pista-ouro");
                respondendo = false;
            });
        } else {
            respondendo = true;
            msgDiv.textContent = "🎉 Você encontrou tudo!";
            tocarFeedbackAudio("acerto", () => { setTimeout(proximoDesafio, 1500); });
        }
    } else {
        respondendo = true;
        msgDiv.style.color = "#dc2626";
        msgDiv.textContent = "Ali não está o par! 🤫";
        tocarFeedbackAudio("erro", () => {
            carta.classList.remove("virada");
            msgDiv.textContent = "";
            respondendo = false;
        });
    }
}

// MODO 4: JOGO DA ORDEM
function inicializarJogoOrdem() {
    const tabuleiro = document.getElementById("ordem-tabuleiro");
    const pecasContainer = document.getElementById("ordem-pecas");
    tabuleiro.innerHTML = "";
    pecasContainer.innerHTML = "";
    
    desafioAtual.final.forEach((simbolo) => {
        const slot = document.createElement("div");
        slot.classList.add("slot-ordem");
        slot.dataset.correto = simbolo;
        tabuleiro.appendChild(slot);
    });

    let pecasMisturadas = [...desafioAtual.final];
    emba(pecasMisturadas);
    
    let proximoIndexEsperado = 0;

    pecasMisturadas.forEach((simbolo) => {
        const peca = document.createElement("div");
        peca.classList.add("peca-ordem");
        peca.textContent = simbolo;
        pecasContainer.appendChild(peca);
        
        peca.onclick = () => {
            if (respondendo) return;
            
            if (simbolo === desafioAtual.final[proximoIndexEsperado]) {
                const slotDestino = tabuleiro.children[proximoIndexEsperado];
                slotDestino.appendChild(peca);
                peca.onclick = null; 
                proximoIndexEsperado++; 
                
                if (proximoIndexEsperado === desafioAtual.final.length) {
                    respondendo = true;
                    
                    // 1º: Fala o caractere
                    tocarSomElementoIndividual(simbolo, () => {
                        // 2º: Roda comemoração geral
                        const msgDiv = document.getElementById("mensagem");
                        msgDiv.style.color = "#16a34a";
                        msgDiv.textContent = "🔢 Sequência Perfeita! Parabéns!";
                        
                        tocarFeedbackAudio("acerto", () => {
                            setTimeout(proximoDesafio, 1500);
                        });
                    });
                } else {
                    respondendo = true; 
                    tocarSomElementoIndividual(simbolo, () => {
                        respondendo = false; 
                    });
                }
            } else {
                respondendo = true;
                const msgDiv = document.getElementById("mensagem");
                msgDiv.style.color = "#dc2626";
                msgDiv.textContent = "Siga a ordem certa! 🤔";
                
                tocarFeedbackAudio("erro", () => {
                    msgDiv.textContent = "";
                    respondendo = false;
                });
            }
        };
    });
}