


//Pesquisa dos animais


const campoPesquisa = document.getElementById("campoPesquisa");
const botaoPesquisar = document.getElementById("botaoPesquisar");
const botaoFavoritos = document.getElementById("botaoFavoritos");

const animais = document.querySelectorAll(".animal-card");

let modoFavoritos = false;


// Recupera os favoritos do usuário conectado
function obterFavoritos() {

    const usuario = localStorage.getItem("usuarioLogado");

    if (!usuario) {
        return [];
    }

    const chave = "favoritos_" + usuario;

    return JSON.parse(localStorage.getItem(chave)) || [];

}


// Atualiza os animais exibidos
function atualizarAnimais() {

    const pesquisa = campoPesquisa? campoPesquisa.value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim() : "";

    const favoritos = obterFavoritos();

    animais.forEach(function(card) {

        const nomeAnimal = card.textContent.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

        const identificador = card.dataset.animal;

        const correspondePesquisa = nomeAnimal.includes(pesquisa);

        const correspondeFavorito = !modoFavoritos || favoritos.includes(identificador);

        const coluna = card.closest(".col-12");

        if (correspondePesquisa && correspondeFavorito) {
            coluna.style.display = "";
        } else {
            coluna.style.display = "none";
        }

    });

}


// Pesquisa enquanto digita
if (campoPesquisa) {
    campoPesquisa.addEventListener("input", atualizarAnimais);
}

if (botaoPesquisar) {
    botaoPesquisar.addEventListener("click", atualizarAnimais);
}



// BOTÃO DE FAVORITOS


if (botaoFavoritos) {

    botaoFavoritos.addEventListener("click", function() {

        const usuario = localStorage.getItem("usuarioLogado");

        if (!usuario) {

            alert("Faça login para visualizar seus favoritos!");

            window.location.href = "login.html";

            return;

        }

        modoFavoritos = !modoFavoritos;

        if (modoFavoritos) {
            botaoFavoritos.textContent = "🏠 Ver todos";
        } else {
            botaoFavoritos.textContent = "⭐ Favoritos";
        }

        atualizarAnimais();

    });

}



// FAVORITAR E DESFAVORITAR


const botoesFavoritar = document.querySelectorAll(".btn-favoritar");

botoesFavoritar.forEach(function(botao) {

    const animal = botao.dataset.animal;

    // Atualiza a aparência dos botões ao carregar a página
    if (obterFavoritos().includes(animal)) {

        botao.textContent = "★ Favoritado";

        botao.classList.remove("btn-outline-warning");
        botao.classList.add("btn-warning");

    }

    botao.addEventListener("click", function() {

        const usuario = localStorage.getItem("usuarioLogado");

        if (!usuario) {

            alert("Faça login para favoritar animais!");

            window.location.href = "login.html";

            return;

        }

        const chave = "favoritos_" + usuario;

        let favoritos = obterFavoritos();

        if (favoritos.includes(animal)) {

            favoritos = favoritos.filter(function(item) {
                return item !== animal;
            });

            botao.textContent = "☆ Favoritar";

            botao.classList.remove("btn-warning");
            botao.classList.add("btn-outline-warning");

        } else {

            favoritos.push(animal);

            botao.textContent = "★ Favoritado";

            botao.classList.remove("btn-outline-warning");
            botao.classList.add("btn-warning");

        }

        localStorage.setItem(chave, JSON.stringify(favoritos));

        atualizarAnimais();

    });

});


// CADASTRO DE USUÁRIOS


const formCadastro = document.getElementById("formCadastro");

if (formCadastro) {

    formCadastro.addEventListener("submit", function(event) {

        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;
        const confirmarSenha = document.getElementById("confirmarSenha").value;

        if (senha !== confirmarSenha) {
            alert("As senhas não coincidem!");
            return;
        }

        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        const emailExiste = usuarios.some(usuario => usuario.email.toLowerCase() === email.toLowerCase());

        if (emailExiste) {
            alert("Este email já está cadastrado!");
            return;
        }

        const novoUsuario = { nome: nome, email: email, senha: senha};

        usuarios.push(novoUsuario);

        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        alert("Cadastro realizado com sucesso!");

        formCadastro.reset();

        window.location.href = "login.html"

    });

}

// LOGIN DE USUÁRIOS


const formLogin = document.getElementById("formLogin");

if (formLogin) {

    formLogin.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("emailLogin").value.trim();
        const senha = document.getElementById("senhaLogin").value;

        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        const usuarioEncontrado = usuarios.find(usuario => usuario.email.toLowerCase() === email.toLowerCase() && usuario.senha === senha);

        if (usuarioEncontrado) {
            localStorage.setItem("usuarioLogado", usuarioEncontrado.email);
            
            alert("Login realizado com sucesso!");
            window.location.href = "index.html";

        } else {

            alert("Email ou senha incorretos!");

        }

    });

}

// JANELA PARA EXIBIR INFORMAÇÕES DOS ANIMAIS

const dadosAnimais = {
    leao: {
        nome: "#001 - Leão",
        cientifico: "Panthera leo",
        imagem: "Imagens/imagens-reais/leao.jpeg",
        descricao: "Grande felino social das savanas e pastagens abertas, conhecido pela juba nos machos adultos.",
        alimentacao: "Carnívoro (zebras, gnus, búfalos e presas de médio/grande porte).",
        nicho: "Predador de topo em savanas e áreas abertas, regulando populações de herbívoros.",
        dimorfismo: "Marcante: machos são maiores, mais pesados e possuem juba escura; fêmeas são menores e sem juba.",
        tamanhoMedio: "1,70 m a 2,50 m de comprimento (sem cauda); peso médio de 120–190 kg (machos) e 110–140 kg (fêmeas).",
        recorde: "Machos selvagens excepcionais ultrapassam 250 kg (e há registros históricos em cativeiro ainda maiores).",
        habitos: "Crepuscular e noturno com longos períodos de descanso; caça frequentemente em grupo (especialmente fêmeas)."
    },
    lobo: {
        nome: "#002 - Lobo",
        cientifico: "Canis lupus",
        imagem: "",
        descricao: "Canídeo altamente social e resistente, adaptado a florestas, tundras, montanhas e estepes.",
        alimentacao: "Carnívoro (cervídeos, alces, castores, lebres e pequenos vertebrados).",
        nicho: "Predador de topo e dispersor/regulador ecológico em ecossistemas temperados e boreais.",
        dimorfismo: "Moderado: machos costumam ser um pouco mais altos e pesados que as fêmeas, com pelagem densa semelhante.",
        tamanhoMedio: "1,05 m a 1,60 m de comprimento (sem cauda); peso médio de 30–50 kg (varia bastante por subespécie).",
        recorde: "Indivíduos na América do Norte e Eurásia já passaram de 70–80 kg em registros documentados.",
        habitos: "Ativo ao amanhecer, entardecer e à noite; vive e caça em alcateias com forte comunicação vocal e corporal."
    },
    aguia: {
        nome: "#003 - Águia",
        cientifico: "Aquila chrysaetos",
        imagem: "",
        descricao: "Ave de rapina de grande porte com visão aguçada e garras potentes para caça em áreas abertas e montanhosas.",
        alimentacao: "Carnívoro (lebres, marmotas, roedores, aves e ocasionalmente carniça).",
        nicho: "Ave de rapina de topo em regiões montanhosas, estepes e bordas florestais.",
        dimorfismo: "Invertido em aves de rapina: fêmeas tendem a ser visivelmente maiores e mais pesadas que os machos.",
        tamanhoMedio: "70–90 cm de comprimento e 1,80–2,30 m de envergadura; peso médio de 3 a 6,5 kg.",
        recorde: "Exemplares maiores podem atingir cerca de 2,34 m de envergadura e passar de 6,5–7 kg.",
        habitos: "Diurno; voa planando em correntes térmicas e costuma caçar sozinha ou em casal territorial."
    }
};

const gradePrincipal = document.querySelector("#animais .row.g-4");

function restaurarGrade() {
    const painel = document.querySelector(".painel-detalhe-animal");
    const filaBaixo = document.querySelector(".fila-cards-abaixo");

    if (filaBaixo && gradePrincipal) {
        [...filaBaixo.children].forEach((col) => {
            gradePrincipal.appendChild(col);
        });
        filaBaixo.remove();
    }

    if (painel) {
        painel.remove();
    }
}

function criarPainelDetalhe(chave, alturaUmCard) {
    const info = dadosAnimais[chave];
    if (!info) return null;

    // Altura equivalente a 2 blocos de animais + gap da linha (g-4 = 1.5rem)
    const alturaDoisBlocos = alturaUmCard ? `${alturaUmCard * 2 + 24}px` : "760px";

    const col = document.createElement("div");
    col.className = "col-12 col-lg-8 painel-detalhe-animal";

    col.innerHTML = `
        <div class="card shadow border-warning painel-dois-blocos" style="min-height: ${alturaDoisBlocos};">
            <div class="card-header bg-dark text-white d-flex justify-content-between align-items-center">
                <div>
                    <h4 class="mb-0">${info.nome}</h4>
                    <small class="fst-italic text-warning">${info.cientifico}</small>
                </div>
                <button type="button" class="btn btn-sm btn-outline-light fechar-detalhe" aria-label="Fechar detalhes">✕</button>
            </div>
            <div class="card-body d-flex flex-column justify-content-center">
                <div class="row g-4 align-items-center">
                    <div class="col-md-5">
                        <img src="${info.imagem}" alt="${info.nome}" class="img-fluid rounded w-100 foto-detalhe">
                    </div>
                    <div class="col-md-7">
                        <p class="mb-3">${info.descricao}</p>
                        <ul class="list-unstyled mb-0">
                            <li class="mb-2"><strong>Alimentação:</strong> ${info.alimentacao}</li>
                            <li class="mb-2"><strong>Nicho ecológico:</strong> ${info.nicho}</li>
                            <li class="mb-2"><strong>Machos e fêmeas:</strong> ${info.dimorfismo}</li>
                            <li class="mb-2"><strong>Tamanho e peso médios:</strong> ${info.tamanhoMedio}</li>
                            <li class="mb-2"><strong>Maior já encontrado:</strong> ${info.recorde}</li>
                            <li><strong>Hábitos:</strong> ${info.habitos}</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `;

    col.querySelector(".fechar-detalhe").addEventListener("click", restaurarGrade);
    return col;
}

document.querySelectorAll(".animal-card").forEach((card) => {
    const botaoConhecer = card.querySelector(".btn-danger");
    const chave = card.getAttribute("data-animal");
    const colunaCard = card.closest('[class*="col-"]');

    botaoConhecer?.addEventListener("click", () => {
        const jaAbertoNesteCard = colunaCard?.dataset.detalheAberto === "true";
        const alturaCard = colunaCard ? colunaCard.getBoundingClientRect().height : 0;

        restaurarGrade();

        if (jaAbertoNesteCard || !gradePrincipal || !colunaCard) {
            if (colunaCard) delete colunaCard.dataset.detalheAberto;
            return;
        }

        document.querySelectorAll('[data-detalhe-aberto="true"]').forEach((el) => {
            delete el.dataset.detalheAberto;
        });
        colunaCard.dataset.detalheAberto = "true";

        // Move os outros cards para uma linha logo abaixo para que apenas este card + painel fiquem na linha superior
        const outrasColunas = [...gradePrincipal.children].filter((c) => c !== colunaCard);
        const painel = criarPainelDetalhe(chave, alturaCard);

        if (painel) {
            gradePrincipal.appendChild(painel);
        }

        if (outrasColunas.length > 0) {
            const filaBaixo = document.createElement("div");
            filaBaixo.className = "row g-4 mt-2 fila-cards-abaixo";
            outrasColunas.forEach((c) => filaBaixo.appendChild(c));
            gradePrincipal.insertAdjacentElement("afterend", filaBaixo);
        }
    });
});