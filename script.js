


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
        imagem: "Imagens/imagens-reais/leao.jpg",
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
        imagem: "Imagens/imagens-reais/lobo.jpg",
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
        imagem: "Imagens/imagens-reais/aguia.jpg",
        descricao: "Ave de rapina de grande porte com visão aguçada e garras potentes para caça em áreas abertas e montanhosas.",
        alimentacao: "Carnívoro (lebres, marmotas, roedores, aves e ocasionalmente carniça).",
        nicho: "Ave de rapina de topo em regiões montanhosas, estepes e bordas florestais.",
        dimorfismo: "Invertido em aves de rapina: fêmeas tendem a ser visivelmente maiores e mais pesadas que os machos.",
        tamanhoMedio: "70–90 cm de comprimento e 1,80–2,30 m de envergadura; peso médio de 3 a 6,5 kg.",
        recorde: "Exemplares maiores podem atingir cerca de 2,34 m de envergadura e passar de 6,5–7 kg.",
        habitos: "Diurno; voa planando em correntes térmicas e costuma caçar sozinha ou em casal territorial."
    },
    oncapintada: {
        nome: "#004 - Onça-pintada",
        cientifico: "Panthera onca",
        imagem: "Imagens/imagens-reais/Onca_Pintada.jpg",
        descricao: "Maior felino das Américas e terceiro maior do mundo, reconhecido pelas rosetas na pelagem e mordida extremamente potente.",
        alimentacao: "Carnívoro (capivaras, jacarés, queixadas, veados, tatus e peixes).",
        nicho: "Predador de topo em florestas tropicais e áreas alagadas como Pantanal e Amazônia.",
        dimorfismo: "Moderado: machos são mais robustos e pesados que as fêmeas, com crânio mais largo.",
        tamanhoMedio: "1,15 m a 1,85 m de comprimento (sem cauda); peso médio de 55–100 kg.",
        recorde: "Machos grandes no Pantanal já foram registrados com mais de 135–150 kg.",
        habitos: "Solitário, territorial e excelente nadador; mais ativo ao amanhecer e ao entardecer."
    },
    loboguara: {
        nome: "#005 - Lobo-guará",
        cientifico: "Chrysocyon brachyurus",
        imagem: "Imagens/imagens-reais/Lobo_Guara.jpg",
        descricao: "Maior canídeo da América do Sul, famoso pelas pernas longas e esguias adaptadas para enxergar acima do capim alto do Cerrado.",
        alimentacao: "Onívoro (lobeira, frutos diversos, roedores, aves, répteis e insetos).",
        nicho: "Importante dispersor de sementes (especialmente da fruta-do-lobo) e controlador de pequenos vertebrados.",
        dimorfismo: "Pouco evidente: machos e fêmeas têm aparência e pelagem alaranjada muito semelhantes, com machos ligeiramente mais pesados.",
        tamanhoMedio: "95 cm a 1,15 m de comprimento e cerca de 90 cm de altura; peso médio de 20–30 kg.",
        recorde: "Indivíduos excepcionais podem alcançar cerca de 34 kg.",
        habitos: "Solitário e predominantemente crepuscular e noturno; comunica-se por vocalizações graves chamadas 'roar-bark'."
    },
    capivara: {
        nome: "#006 - Capivara",
        cientifico: "Hydrochoerus hydrochaeris",
        imagem: "Imagens/imagens-reais/capivara.jpg",
        descricao: "Maior roedor vivo do mundo, de corpo robusto e adaptação semiaquática, sempre próximo a rios, lagos e brejos.",
        alimentacao: "Herbívoro (gramíneas, plantas aquáticas, cascas e vegetação ribeirinha).",
        nicho: "Herbívoro pastador de áreas úmidas e presa fundamental para grandes predadores como onças e sucuris.",
        dimorfismo: "Discreto: machos adultos apresentam uma glândula sebácea proeminente e escura sobre o focinho (morrillo).",
        tamanhoMedio: "1,00 m a 1,30 m de comprimento; peso médio de 35–65 kg.",
        recorde: "Exemplares excepcionais podem ultrapassar 80–90 kg.",
        habitos: "Social, vive em grupos familiares; alterna períodos de pastagem com banhos na água para termorregulação e refúgio."
    },
    "tamandua-bandeira": {
        nome: "#007 - Tamanduá-bandeira",
        cientifico: "Myrmecophaga tridactyla",
        imagem: "Imagens/imagens-reais/tamandua.jpg",
        descricao: "Mamífero desdentado de focinho longo, língua pegajosa e cauda espessa em forma de bandeira, habitante de campos e cerrados.",
        alimentacao: "Insetívoro especializado (formigas e cupins, ingerindo dezenas de milhares por dia).",
        nicho: "Controlador natural de populações de formigas e cupins em savanas e florestas tropicais.",
        dimorfismo: "Pouco acentuado: machos costumam ser ligeiramente maiores e mais musculosos que as fêmeas.",
        tamanhoMedio: "1,80 m a 2,10 m de comprimento total (com a cauda); peso médio de 25–45 kg.",
        recorde: "Indivíduos adultos grandes podem ultrapassar 50 kg.",
        habitos: "Solitário e terrestre; usa as fortes garras dianteiras para abrir cupinzeiros e se defender de predadores."
    },
    ornitorrinco: {
        nome: "#008 - Ornitorrinco",
        cientifico: "Ornithorhynchus anatinus",
        imagem: "Imagens/imagens-reais/ornitorrinco.jpg",
        descricao: "Mamífero semiaquático endêmico da Austrália que põe ovos, possui bico semelhante ao de pato e cauda de castor.",
        alimentacao: "Carnívoro (larvas de insetos, camarões de água doce, vermes e pequenos crustáceos).",
        nicho: "Predador bentônico de riachos e rios de água doce, localizando presas por eletrorrecepção no bico.",
        dimorfismo: "Marcante: machos são maiores e possuem um esporão venenoso nas patas traseiras.",
        tamanhoMedio: "40 a 50 cm de comprimento total; peso médio de 0,7 a 2,4 kg.",
        recorde: "Machos grandes da Tasmânia podem chegar a cerca de 60 cm e passar de 3 kg.",
        habitos: "Noturno e crepuscular; excelente mergulhador que escava tocas nas margens dos rios."
    },
    "tatu-bola-da-caatinga": {
        nome: "#009 - Tatu-bola-da-caatinga",
        cientifico: "Tolypeutes tricinctus",
        imagem: "Imagens/imagens-reais/tatu.jpg",
        descricao: "Tatu endêmico do Brasil capaz de se enrolar completamente em uma esfera fechada para se proteger de predadores.",
        alimentacao: "Onívoro/insetívoro (cupins, formigas, larvas, frutos e raízes).",
        nicho: "Controlador de insetos sociais e aerador superficial do solo na Caatinga e no Cerrado.",
        dimorfismo: "Pouco evidente externamente; machos e fêmeas possuem carapaça articulada com três cintas móveis.",
        tamanhoMedio: "35 a 45 cm de comprimento total; peso médio de 1,2 a 1,8 kg.",
        recorde: "Indivíduos maiores chegam próximo de 2 kg.",
        habitos: "Solitário e principalmente crepuscular ou noturno; diferentemente de outros tatus, não escava tocas profundas."
    },
    "baleia-azul": {
        nome: "#010 - Baleia-azul",
        cientifico: "Balaenoptera musculus",
        imagem: "Imagens/imagens-reais/baleia.jpg",
        descricao: "Maior animal conhecido que já existiu na Terra, um cetáceo marinho de corpo hidrodinâmico e coloração azul-acinzentada.",
        alimentacao: "Carnívoro filtrador (alimenta-se quase exclusivamente de krill, ingerindo toneladas por dia).",
        nicho: "Consumidor primário/secundário de grande escala nos oceanos, ajudando na ciclagem de nutrientes marinhos.",
        dimorfismo: "Invertido: as fêmeas são maiores que os machos da mesma idade.",
        tamanhoMedio: "24 m a 27 m de comprimento; peso médio de 100 a 150 toneladas.",
        recorde: "Fêmeas históricas já registradas atingiram cerca de 29,9 m e aproximadamente 170–190 toneladas.",
        habitos: "Migratório, deslocando-se entre águas polares ricas em alimento e águas tropicais para reprodução; emite sons de baixíssima frequência."
    },
    anta: {
        nome: "#011 - Anta",
        cientifico: "Tapirus terrestris",
        imagem: "Imagens/imagens-reais/anta.jpg",
        descricao: "Maior mamífero terrestre nativo do Brasil, com focinho alongado em pequena tromba flexível e excelente capacidade de natação.",
        alimentacao: "Herbívoro (folhas, brotos, frutos, ramos e plantas aquáticas).",
        nicho: "Conhecida como 'jardineira da floresta', dispersa sementes de dezenas de espécies vegetais por longas distâncias.",
        dimorfismo: "Discreto: fêmeas costumam ser ligeiramente maiores e mais pesadas que os machos.",
        tamanhoMedio: "1,80 m a 2,20 m de comprimento; peso médio de 150 a 250 kg.",
        recorde: "Exemplares excepcionais podem alcançar cerca de 300 kg.",
        habitos: "Solitário, noturno e crepuscular; utiliza trilhas fixas na mata e busca água constantemente."
    },
    "bem-te-vi": {
        nome: "#012 - Bem-te-vi",
        cientifico: "Pitangus sulphuratus",
        imagem: "Imagens/imagens-reais/bem_te_vi.jpg",
        descricao: "Ave passeriforme muito comum nas Américas, facilmente reconhecida pelo ventre amarelo, faixa branca na cabeça e canto característico.",
        alimentacao: "Onívoro oportunista (insetos, frutos, pequenos peixes, girinos, lagartixas e ovos).",
        nicho: "Dispersor de sementes e predador generalista tanto em ambientes naturais quanto urbanos.",
        dimorfismo: "Ausente externamente: machos e fêmeas apresentam plumagem idêntica.",
        tamanhoMedio: "21 a 25 cm de comprimento; peso médio de 50 a 70 g.",
        recorde: "Indivíduos maiores chegam a cerca de 26 cm e 75 g.",
        habitos: "Diurno, ativo e territorial; frequentemente observado empoleirado em locais altos e abertos."
    },
    harpia: {
        nome: "#013 - Harpia (Gavião-real)",
        cientifico: "Harpia harpyja",
        imagem: "Imagens/imagens-reais/harpia.jpg",
        descricao: "Uma das maiores e mais poderosas águias do mundo, habitante das florestas tropicais, com crista dupla de penas e garras enormes.",
        alimentacao: "Carnívoro (preguiças, macacos, quatis, aves grandes e répteis arborícolas).",
        nicho: "Predador de topo do dossel florestal, regulando mamíferos arborícolas de médio porte.",
        dimorfismo: "Invertido e acentuado: fêmeas são bem maiores e até duas vezes mais pesadas que os machos.",
        tamanhoMedio: "90 cm a 1,05 m de comprimento e até 2,00 m de envergadura; peso médio de 4–5 kg (machos) e 6–9 kg (fêmeas).",
        recorde: "Fêmeas excepcionais em cativeiro e na natureza já ultrapassaram 10–12 kg.",
        habitos: "Diurno; caça voando com agilidade entre as copas das árvores e constrói ninhos gigantescos no alto de árvores emergentes."
    },
    "bico-de-sapato": {
        nome: "#014 - Bico-de-sapato",
        cientifico: "Balaeniceps rex",
        imagem: "Imagens/imagens-reais/bico_sapato.jpg",
        descricao: "Ave pernalta africana de aparência pré-histórica, marcada pelo bico largo e maciço em formato de tamanco.",
        alimentacao: "Carnívoro (peixes pulmonados, bagres, tilápias, rãs e pequenos répteis aquáticos).",
        nicho: "Predador de emboscada em pântanos e brejos densos da África Oriental.",
        dimorfismo: "Discreto: machos tendem a ser um pouco maiores e ter o bico ligeiramente mais longo que as fêmeas.",
        tamanhoMedio: "1,10 m a 1,40 m de altura e até 2,30 m de envergadura; peso médio de 4 a 7 kg.",
        recorde: "Machos grandes podem atingir cerca de 1,50 m de altura e 7 kg.",
        habitos: "Solitário e silencioso; permanece imóvel por longos períodos à espreita antes de dar um bote rápido na água."
    },
    jaburu: {
        nome: "#015 - Jaburu",
        cientifico: "Jabiru mycteria",
        imagem: "Imagens/imagens-reais/jabiru.jpg",
        descricao: "Maior ave voadora da América do Sul em envergadura, símbolo do Pantanal, com plumagem branca e pescoço preto com faixa vermelha.",
        alimentacao: "Carnívoro (peixes, moluscos, anfíbios, cobras aquáticas e insetos).",
        nicho: "Predador aquático de áreas alagadas, auxiliando no controle de populações de peixes em lagoas rasas.",
        dimorfismo: "Moderado: machos são visivelmente maiores e possuem bico mais longo e robusto que as fêmeas.",
        tamanhoMedio: "1,20 m a 1,40 m de altura e 2,30 m a 2,80 m de envergadura; peso médio de 4,5 a 8 kg.",
        recorde: "Machos grandes podem chegar a 2,80 m de envergadura e cerca de 8–9 kg.",
        habitos: "Diurno; caminha lentamente em águas rasas tateando presas com o bico e reutiliza grandes ninhos no alto das árvores."
    },
    "arara-azul-grande": {
        nome: "#016 - Arara-azul-grande",
        cientifico: "Anodorhynchus hyacinthinus",
        imagem: "Imagens/imagens-reais/arara.jpg",
        descricao: "Maior espécie de psitacídeo (família dos papagaios e araras) do mundo, com plumagem azul-cobalto vibrante e anel amarelo ao redor dos olhos.",
        alimentacao: "Herbívoro especializado (castanhas e coquinhos de palmeiras como acuri e bocaiuva).",
        nicho: "Dispersora de sementes de palmeiras nativas no Pantanal, Cerrado e Amazônia.",
        dimorfismo: "Ausente externamente: machos e fêmeas têm a mesma coloração e porte semelhante.",
        tamanhoMedio: "95 cm a 1,00 m de comprimento (incluindo a longa cauda); peso médio de 1,2 a 1,7 kg.",
        recorde: "Exemplares maiores ultrapassam 1,00 m de comprimento e 1,7 kg.",
        habitos: "Diurno e social; vive em pares ou pequenos bandos e depende de árvores grandes (como o manduvi) para fazer ninhos."
    },
    "jacare-do-pantanal": {
        nome: "#017 - Jacaré-do-pantanal",
        cientifico: "Caiman yacare",
        imagem: "Imagens/imagens-reais/jacare.jpg",
        descricao: "Crocodiliano sul-americano muito abundante em rios, corixos e baías do Pantanal, com focinho relativamente largo e dentes inferiores visíveis.",
        alimentacao: "Carnívoro (peixes como piranhas, caramujos, crustáceos, aves aquáticas e pequenos mamíferos).",
        nicho: "Predador aquático chave na manutenção do equilíbrio ecológico dos rios e lagoas pantaneiras.",
        dimorfismo: "Acima da média entre répteis: machos adultos são bem maiores e mais pesados que as fêmeas.",
        tamanhoMedio: "1,40 m a 2,50 m de comprimento; peso médio de 30 a 60 kg.",
        recorde: "Machos antigos podem alcançar cerca de 3,00 m de comprimento e superar 80 kg.",
        habitos: "Semiquático; passa horas tomando sol nas margens para regular a temperatura e caça sobretudo à noite."
    },
    "dragao-de-komodo": {
        nome: "#018 - Dragão-de-komodo",
        cientifico: "Varanus komodoensis",
        imagem: "Imagens/imagens-reais/komodo.jpg",
        descricao: "Maior lagarto vivo do planeta, endêmico de ilhas da Indonésia, dotado de garras curvas, cauda musculosa e glândulas de veneno.",
        alimentacao: "Carnívoro (cervos, javalis, búfalos, aves, répteis menores e carniça).",
        nicho: "Predador de topo absoluto e necrófago dominante nas ilhas onde habita.",
        dimorfismo: "Moderado: machos atingem comprimentos e massas corporais maiores que as fêmeas.",
        tamanhoMedio: "2,00 m a 2,60 m de comprimento; peso médio de 70 a 90 kg (machos) e 60–75 kg (fêmeas).",
        recorde: "O maior exemplar selvagem verificado media 3,13 m e pesava 166 kg (com alimento no estômago).",
        habitos: "Diurno e terrestre; usa a língua bifurcada para detectar cheiros a quilômetros de distância."
    },
    "camaleao-comum": {
        nome: "#019 - Camaleão-comum",
        cientifico: "Chamaeleo chamaeleon",
        imagem: "Imagens/imagens-reais/camaleao.jpg",
        descricao: "Lagarto arborícola famoso por mudar de cor conforme humor, luz e temperatura, além de ter olhos independentes e língua projétil.",
        alimentacao: "Insetívoro (gafanhotos, moscas, besouros, borboletas e aranhas).",
        nicho: "Predador arborícola de insetos em arbustos e florestas mediterrâneas.",
        dimorfismo: "Moderado: machos têm base da cauda mais espessa e esporão tarsal; fêmeas grávidas costumam ser mais encorpadas.",
        tamanhoMedio: "20 a 30 cm de comprimento total (incluindo a cauda preênsil); peso médio de 40 a 100 g.",
        recorde: "Exemplares maiores podem atingir cerca de 35–40 cm.",
        habitos: "Diurno, lento e solitário; agarra-se aos galhos com pés em pinça e cauda preênsil."
    },
    carcara: {
        nome: "#020 - Carcará",
        cientifico: "Caracara plancus",
        imagem: "Imagens/imagens-reais/caracara.jpg",
        descricao: "Ave de rapina da família dos falcões muito adaptável, com face avermelhada sem penas, penacho escuro e pernas longas para caminhar no solo.",
        alimentacao: "Onívoro oportunista e carniceiro (insetos, pequenos vertebrados, ovos, frutos e carniça).",
        nicho: "Predador oportunista e limpador ambiental em campos abertos, cerrados e áreas rurais.",
        dimorfismo: "Pouco evidente: fêmeas tendem a ser ligeiramente maiores que os machos, com plumagem igual.",
        tamanhoMedio: "50 a 60 cm de comprimento e cerca de 1,20 m de envergadura; peso médio de 800 g a 1,3 kg.",
        recorde: "Indivíduos maiores chegam a 65 cm e cerca de 1,5 kg.",
        habitos: "Diurno; diferente da maioria dos falcões, passa bastante tempo caminhando no chão à procura de alimento."
    },
    jiboia: {
        nome: "#021 - Jiboia",
        cientifico: "Boa constrictor",
        imagem: "Imagens/imagens-reais/jiboia.jpg",
        descricao: "Serpente constritora não peçonhenta de corpo musculoso e padrões geométricos que garantem excelente camuflagem.",
        alimentacao: "Carnívoro (roedores, aves, lagartos, morcegos e pequenos mamíferos).",
        nicho: "Predador de emboscada em florestas, cerrados e caatingas, controlando populações de roedores.",
        dimorfismo: "Invertido: fêmeas atingem comprimentos e pesos significativamente maiores que os machos.",
        tamanhoMedio: "1,80 m a 3,00 m de comprimento; peso médio de 10 a 15 kg.",
        recorde: "Fêmeas excepcionais já registradas ultrapassaram 4,00 m e 25–30 kg.",
        habitos: "Noturno e crepuscular; jovem é mais arborícola e adulto torna-se predominantemente terrestre."
    },
    "tartaruga-de-couro": {
        nome: "#022 - Tartaruga-de-couro",
        cientifico: "Dermochelys coriacea",
        imagem: "Imagens/imagens-reais/tartaruga.jpg",
        descricao: "Maior tartaruga marinha do mundo, única sem casco ósseo rígido, possuindo carapaça flexível revestida por pele espessa e quilhas longitudinais.",
        alimentacao: "Carnívoro gelatinívoro (águas-vivas, salpas e outros organismos gelatinosos).",
        nicho: "Reguladora das populações de águas-vivas nos oceanos tropicais e temperados.",
        dimorfismo: "Moderado: machos adultos apresentam cauda bem mais longa que a das fêmeas e plastrão levemente côncavo.",
        tamanhoMedio: "1,40 m a 1,80 m de comprimento de carapaça; peso médio de 250 a 500 kg.",
        recorde: "O maior exemplar já registrado media cerca de 2,56 m de comprimento total e pesava 916 kg.",
        habitos: "Pelágico e altamente migratório; realiza mergulhos que ultrapassam 1.000 metros de profundidade."
    },
    "sapo-cururu": {
        nome: "#023 - Sapo-cururu",
        cientifico: "Rhinella marina",
        imagem: "Imagens/imagens-reais/cururu.jpg",
        descricao: "Anfíbio anuro grande e robusto, com pele verrugosa e grandes glândulas parotoides atrás dos olhos que secretam toxinas defensivas.",
        alimentacao: "Carnívoro oportunista (besouros, formigas, baratas, aranhas e pequenos vertebrados).",
        nicho: "Importante controlador de insetos terrestres em ambientes abertos, bordas de mata e áreas urbanas.",
        dimorfismo: "Invertido: fêmeas são maiores que os machos; machos têm pele dorsal mais áspera e vocalizam.",
        tamanhoMedio: "10 a 15 cm de comprimento; peso médio de 300 a 600 g.",
        recorde: "Exemplares gigantes registrados chegaram a mais de 24 cm e ultrapassaram 1,5–2 kg.",
        habitos: "Noturno e terrestre; durante o dia permanece abrigado sob troncos, pedras ou locais úmidos."
    },
    "ra-touro": {
        nome: "#024 - Rã-touro",
        cientifico: "Lithobates catesbeianus",
        imagem: "Imagens/imagens-reais/ra.jpg",
        descricao: "Rã aquática de grande porte nativa da América do Norte, conhecida pelo coaxar grave semelhante ao mugido de um boi.",
        alimentacao: "Carnívoro voraz (insetos, peixes, girinos, outras rãs, cobras pequenas e aves jovens).",
        nicho: "Predador aquático generalista em lagos e brejos; fora de sua área nativa torna-se espécie invasora agressiva.",
        dimorfismo: "Moderado: machos possuem tímpano (disco atrás do olho) maior que o próprio olho e garganta amarelada.",
        tamanhoMedio: "9 a 15 cm de corpo (podendo chegar a 20 cm com as pernas esticadas); peso médio de 300 a 500 g.",
        recorde: "Exemplares excepcionais ultrapassam 20 cm de corpo e 750–800 g.",
        habitos: "Aquático e noturno; passa quase toda a vida na água ou imediatamente às margens de lagoas."
    },
    axolote: {
        nome: "#025 - Axolote",
        cientifico: "Ambystoma mexicanum",
        imagem: "Imagens/imagens-reais/axelote.jpg",
        descricao: "Salamandra mexicana neotênica que mantém brânquias externas plumosas e vida totalmente aquática na fase adulta, famosa pela alta regeneração.",
        alimentacao: "Carnívoro (vermes, larvas de insetos, pequenos crustáceos e peixes diminutos).",
        nicho: "Predador bentônico de lagos de água doce (historicamente endêmico do complexo lacustre de Xochimilco, no México).",
        dimorfismo: "Discreto: machos adultos apresentam cloaca mais inchada e cauda proporcionalmente mais longa.",
        tamanhoMedio: "20 a 25 cm de comprimento; peso médio de 60 a 110 g.",
        recorde: "Indivíduos maiores em cativeiro podem alcançar cerca de 30 cm.",
        habitos: "Totalmente aquático e mais ativo à noite; engole as presas por sucção."
    },
    pirarucu: {
        nome: "#026 - Pirarucu",
        cientifico: "Arapaima gigas",
        imagem: "Imagens/imagens-reais/pirarucu.jpg",
        descricao: "Um dos maiores peixes de água doce com escamas do mundo, nativo da bacia Amazônica, capaz de respirar ar atmosférico.",
        alimentacao: "Carnívoro (peixes diversos, crustáceos e pequenos animais próximos à superfície).",
        nicho: "Predador de topo em lagos de várzea e rios de águas calmas da Amazônia.",
        dimorfismo: "Visível na época reprodutiva: machos desenvolvem coloração avermelhada mais intensa na cabeça e nos flancos.",
        tamanhoMedio: "1,80 m a 2,20 m de comprimento; peso médio de 80 a 120 kg.",
        recorde: "Registros históricos apontam exemplares com cerca de 3,00 m de comprimento e até 200 kg.",
        habitos: "Sobe à superfície a cada 10 a 20 minutos para captar oxigênio através da bexiga natatória modificada."
    },
    "tubarao-branco": {
        nome: "#027 - Tubarão-branco",
        cientifico: "Carcharodon carcharias",
        imagem: "Imagens/imagens-reais/tubarao.jpg",
        descricao: "Grande tubarão lamniforme de águas costeiras e oceânicas temperadas, com olfato apurado e detecção de campos elétricos.",
        alimentacao: "Carnívoro (peixes, raias, tubarões menores, focas, leões-marinhos e carcaças de cetáceos).",
        nicho: "Superpredador marinho essencial para manter o equilíbrio das cadeias alimentares oceânicas.",
        dimorfismo: "Invertido: fêmeas atingem comprimentos e massas bem maiores que os machos; machos possuem clásperes.",
        tamanhoMedio: "3,5 m a 5,0 m de comprimento; peso médio de 680 kg a 1.100 kg.",
        recorde: "Fêmeas excepcionais já documentadas atingiram cerca de 6,0 m e aproximadamente 1.900–2.200 kg.",
        habitos: "Migratório e solitário; mantém temperatura corporal acima da água ao redor para nadar com explosão."
    },
    "peixe-palhaco": {
        nome: "#028 - Peixe-palhaço",
        cientifico: "Amphiprion ocellaris",
        imagem: "Imagens/imagens-reais/palhaco.jpg",
        descricao: "Pequeno peixe recifal alaranjado com faixas brancas que vive em relação mutualística com anêmonas-do-mar.",
        alimentacao: "Onívoro (zooplâncton, pequenas algas, copépodes e restos alimentares da anêmona).",
        nicho: "Habitante de recifes de coral que protege sua anêmona de predadores enquanto recebe abrigo entre seus tentáculos.",
        dimorfismo: "Hermafrodita protândrico: o maior indivíduo do grupo torna-se a fêmea dominante e o segundo maior é o macho reprodutor.",
        tamanhoMedio: "8 a 11 cm de comprimento; peso médio de 15 a 30 g.",
        recorde: "Fêmeas dominantes maiores chegam próximo de 11–12 cm.",
        habitos: "Diurno e sedentário; raramente se afasta mais de alguns centímetros da anêmona hospedeira."
    },
    tilapia: {
        nome: "#029 - Tilápia",
        cientifico: "Oreochromis niloticus",
        imagem: "Imagens/imagens-reais/tilapia.jpg",
        descricao: "Peixe ciclídeo originário da África, de crescimento rápido e alta resistência ambiental, amplamente cultivado no mundo.",
        alimentacao: "Onívoro (fitoplâncton, algas, plantas aquáticas, detritos e pequenos invertebrados).",
        nicho: "Consumidor primário/onívoro de águas doces quentes; fora de sua área original pode competir com peixes nativos.",
        dimorfismo: "Moderado: machos crescem mais rápido, atingem tamanho maior e exibem tons avermelhados nas nadadeiras na reprodução.",
        tamanhoMedio: "25 a 40 cm de comprimento; peso médio de 500 g a 1,5 kg.",
        recorde: "Exemplares antigos podem chegar a 60 cm e ultrapassar 4 kg.",
        habitos: "Diurno; as fêmeas realizam incubação bucal dos ovos e alevinos para protegê-los."
    },
    "piranha-vermelha": {
        nome: "#030 - Piranha-vermelha",
        cientifico: "Pygocentrus nattereri",
        imagem: "Imagens/imagens-reais/piranha.jpg",
        descricao: "Peixe sul-americano de corpo comprimido, ventre avermelhado e dentes triangulares encaixados como lâminas afiadas.",
        alimentacao: "Carnívoro/necrófago (peixes, insetos aquáticos, crustáceos e animais feridos ou mortos).",
        nicho: "Importante agente sanitário dos rios sul-americanos, eliminando peixes doentes e carcaças.",
        dimorfismo: "Pouco evidente externamente; machos costumam apresentar coloração ventral mais intensa durante a desova.",
        tamanhoMedio: "20 a 30 cm de comprimento; peso médio de 400 g a 1,2 kg.",
        recorde: "Exemplares excepcionais podem alcançar cerca de 35–40 cm e perto de 3 kg.",
        habitos: "Diurno e gregário; nada em cardumes principalmente como defesa contra predadores maiores como botos e jacarés."
    },
    "cavalo-marinho-comum": {
        nome: "#031 - Cavalo-marinho-comum",
        cientifico: "Hippocampus guttulatus",
        imagem: "Imagens/imagens-reais/cavalo_marinho.jpg",
        descricao: "Peixe ósseo marinho de postura vertical, cabeça semelhante à de um cavalo, placas ósseas no corpo e cauda preênsil.",
        alimentacao: "Carnívoro (pequenos crustáceos, larvas e zooplâncton sugados pelo focinho tubular).",
        nicho: "Micropredador de pradarias marinhas e fundos rochosos costeiros.",
        dimorfismo: "Invertido no cuidado parental: os machos possuem uma bolsa incubadora ventral onde gestam os filhotes.",
        tamanhoMedio: "12 a 16 cm de comprimento; peso médio de 10 a 20 g.",
        recorde: "Exemplares maiores podem atingir cerca de 18–21 cm.",
        habitos: "Diurno e pouco móvel; ancora-se com a cauda em algas e corais para não ser levado pelas correntes."
    },
    "moreia-pintada": {
        nome: "#032 - Moreia-pintada",
        cientifico: "Muraena helena",
        imagem: "Imagens/imagens-reais/moreia.jpg",
        descricao: "Peixe alongado de corpo serpentiforme, sem escamas e com pele mucosa escura salpicada de manchas amareladas.",
        alimentacao: "Carnívoro (peixes, polvos, lulas, caranguejos e camarões).",
        nicho: "Predador noturno de fendas rochosas e recifes costeiros.",
        dimorfismo: "Pouco evidente externamente; distinção confiável apenas por exame interno ou hormonal.",
        tamanhoMedio: "80 cm a 1,20 m de comprimento; peso médio de 2 a 5 kg.",
        recorde: "Indivíduos antigos podem atingir cerca de 1,50 m e superar 8–10 kg.",
        habitos: "Noturno e recluso; passa o dia escondido em tocas rochosas abrindo e fechando a boca para bombear água pelas brânquias."
    },
    "louva-a-deus": {
        nome: "#033 - Louva-a-deus",
        cientifico: "Mantis religiosa",
        imagem: "Imagens/imagens-reais/louva.jpg",
        descricao: "Inseto predador camuflado em tons de verde ou marrom, com cabeça triangular móvel e patas dianteiras raptoriais dobradas.",
        alimentacao: "Carnívoro (moscas, gafanhotos, mariposas, abelhas, aranhas e outros insetos).",
        nicho: "Predador de emboscada na vegetação, auxiliando no controle natural de insetos.",
        dimorfismo: "Acima da média: fêmeas são bem maiores, mais pesadas e possuem abdômen mais largo que os machos.",
        tamanhoMedio: "5 a 7,5 cm de comprimento; peso médio de 1 a 3 g.",
        recorde: "Fêmeas maiores podem chegar a cerca de 8–9 cm.",
        habitos: "Diurno; permanece imóvel entre folhas e galhos aguardando presas ao alcance de seu bote instantâneo."
    },
    "escorpiao-amarelo": {
        nome: "#034 - Escorpião-amarelo",
        cientifico: "Tityus serrulatus",
        imagem: "Imagens/imagens-reais/escorpiao.jpg",
        descricao: "Aracnídeo brasileiro de tronco escuro e patas e cauda amarelo-claras, considerado o escorpião de maior importância médica no Brasil.",
        alimentacao: "Carnívoro (baratas, grilos, aranhas e outros pequenos invertebrados).",
        nicho: "Predador noturno de invertebrados em frestas, entulhos e redes urbanas.",
        dimorfismo: "Praticamente ausente na natureza, pois a espécie se reproduz principalmente por partenogênese (fêmeas geram clones sem macho).",
        tamanhoMedio: "5 a 7 cm de comprimento total.",
        recorde: "Exemplares maiores atingem cerca de 7,5 cm.",
        habitos: "Noturno e sinantrópico; esconde-se durante o dia em locais escuros e úmidos e pode sobreviver meses sem comer."
    },
    "viuva-negra": {
        nome: "#035 - Viúva-negra",
        cientifico: "Latrodectus mactans",
        imagem: "Imagens/imagens-reais/viuva.jpg",
        descricao: "Aranha peçonhenta de abdômen globoso preto brilhante com uma marca vermelha em forma de ampulheta na face ventral.",
        alimentacao: "Carnívoro (moscas, besouros, gafanhotos, lagartas e outros artrópodes presos na teia).",
        nicho: "Predadora de insetos em teias irregulares próximas ao solo, troncos e frestas.",
        dimorfismo: "Extremo: fêmeas são muito maiores e pretas, enquanto machos são minúsculos e com listras claras.",
        tamanhoMedio: "8 a 13 mm de corpo nas fêmeas (até 3,5 cm com as pernas); machos medem apenas 3 a 4 mm.",
        recorde: "Fêmeas grandes chegam a cerca de 15 mm apenas de corpo.",
        habitos: "Noturna e sedentária; constrói teias de fios extremamente resistentes e só pica se pressionada."
    },
    "lagosta-boxeadora": {
        nome: "#036 - Lagosta-boxeadora",
        cientifico: "Odontodactylus scyllarus",
        imagem: "Imagens/imagens-reais/lagosta.jpg",
        descricao: "Crustáceo estomatópode colorido dos recifes do Indo-Pacífico, famoso pela visão ultracomplexa e pelo golpe mais rápido do reino animal.",
        alimentacao: "Carnívoro (caranguejos, moluscos, caramujos marinhos e pequenos peixes).",
        nicho: "Predador de recifes capaz de quebrar conchas duras com suas patas dianteiras em forma de clava.",
        dimorfismo: "Discreto: machos costumam apresentar coloração verde mais intensa, enquanto fêmeas tendem a tons mais alaranjados.",
        tamanhoMedio: "10 a 15 cm de comprimento; peso médio de 50 a 90 g.",
        recorde: "Exemplares grandes podem atingir cerca de 18 cm.",
        habitos: "Territorial e bentônico; vive em tocas em U no substrato coralino e defende seu território agressivamente."
    },
    "abelha-europeia": {
        nome: "#037 - Abelha-europeia",
        cientifico: "Apis mellifera",
        imagem: "Imagens/imagens-reais/abelha.jpg",
        descricao: "Inseto eussocial produtor de mel e cera, organizado em colônias altamente estruturadas com rainha, operárias e zangões.",
        alimentacao: "Herbívoro (néctar e pólen de flores).",
        nicho: "Um dos principais polinizadores do planeta, essencial para ecossistemas e produção agrícola.",
        dimorfismo: "Castas bem definidas: rainha é maior e fértil; operárias são fêmeas menores com ferrão; zangões são machos sem ferrão com olhos grandes.",
        tamanhoMedio: "1,2 a 1,5 cm (operárias) e até 2,0 cm (rainha); peso médio de cerca de 0,1 g.",
        recorde: "Rainhas fecundadas no auge da postura chegam próximo de 2,2 cm.",
        habitos: "Diurno e altamente social; comunica a localização de fontes de flores por meio da 'dança das abelhas'."
    },
    "formiga-cabo-verde": {
        nome: "#038 - Formiga-cabo-verde",
        cientifico: "Paraponera clavata",
        imagem: "Imagens/imagens-reais/formiga.jpg",
        descricao: "Uma das maiores formigas do mundo, habitante das florestas tropicais sul-americanas, famosa por possuir a ferroada mais dolorosa entre os insetos.",
        alimentacao: "Onívoro (néctar extrafloral, seiva, pequenos artrópodes e presas capturadas).",
        nicho: "Predadora e forrageadora arborícola na base e no dossel das florestas úmidas.",
        dimorfismo: "Moderado: rainhas são maiores que as operárias; machos são menores, alados e semelhantes a vespas.",
        tamanhoMedio: "1,8 a 2,5 cm de comprimento nas operárias.",
        recorde: "Rainhas e operárias maiores podem alcançar cerca de 3,0 cm.",
        habitos: "Constrói ninhos na base de grandes árvores e forrageia individualmente em trilhas sobre os troncos."
    },
    "raposa-do-artico": {
        nome: "#039 - Raposa-do-ártico",
        cientifico: "Vulpes lagopus",
        imagem: "craposa.jpg",
        descricao: "Pequeno canídeo nativo das regiões árticas do hemisfério norte, altamente adaptado ao frio extremo e conhecido por mudar a cor da pelagem conforme as estações.",
        alimentacao: "Carnívoro oportunista (lemingues, roedores, aves marinhas, ovos, peixes e carniça deixada por ursos-polares).",
        nicho: "Predador e necrófago fundamental da tundra ártica, regulando populações de pequenos roedores como os lemingues.",
        dimorfismo: "Discreto: machos costumam ser ligeiramente maiores e mais pesados que as fêmeas, com pelagem sazonal semelhante (branca no inverno e marrom-acinzentada no verão).",
        tamanhoMedio: "46 a 68 cm de comprimento (sem cauda); peso médio de 2,5 a 5 kg.",
        recorde: "Machos grandes no auge do inverno podem ultrapassar 7 a 9 kg.",
        habitos: "Ativa ao longo de todo o ano sem hibernar; possui patas peludas, orelhas curtas para reter calor e audição capaz de localizar presas sob a neve."
    },
    "polvo-comum": {
        nome: "#040 - Polvo-comum",
        cientifico: "Octopus vulgaris",
        imagem: "Imagens/imagens-reais/polvo.jpg",
        descricao: "Molusco cefalópode de corpo mole, oito braços com ventosas, três corações e alta inteligência, capaz de mudar rapidamente de cor e textura.",
        alimentacao: "Carnívoro (caranguejos, lagostas, mariscos, caramujos e pequenos peixes).",
        nicho: "Predador bentônico inteligente de fundos rochosos e recifes costeiros.",
        dimorfismo: "Discreto: o terceiro braço direito dos machos (hectocótilo) tem ponta modificada sem ventosas na extremidade para transferência de espermatóforos.",
        tamanhoMedio: "60 cm a 1,00 m de envergadura dos braços; peso médio de 2 a 5 kg.",
        recorde: "Exemplares excepcionais podem ultrapassar 1,30 m e pesar até 9–10 kg.",
        habitos: "Solitário e principalmente noturno; esconde-se em tocas rochosas e solta nuvem de tinta para escapar de predadores."
    },
    "agua-viva-da-lua": {
        nome: "#041 - Água-viva-da-lua",
        cientifico: "Aurelia aurita",
        imagem: "Imagens/imagens-reais/agua.jpg",
        descricao: "Cnidário marinho translúcido em forma de sino achatado, facilmente identificado pelas quatro gônadas em formato de ferradura visíveis no centro.",
        alimentacao: "Carnívoro planctônico (zooplâncton, pequenos crustáceos, larvas de moluscos e ovos de peixes).",
        nicho: "Consumidor pelágico de plâncton em águas costeiras temperadas e tropicais.",
        dimorfismo: "Ausente externamente; machos e fêmeas têm morfologia semelhante, distinguindo-se apenas pela análise das gônadas.",
        tamanhoMedio: "15 a 30 cm de diâmetro de umbrela; peso médio de 100 a 500 g.",
        recorde: "Indivíduos maiores podem atingir cerca de 40 cm de diâmetro.",
        habitos: "Pelágico e de natação suave; desloca-se por pulsações rítmicas da umbrela e acompanha as correntes marinhas."
    },
    "estrela-do-mar-comum": {
        nome: "#042 - Estrela-do-mar-comum",
        cientifico: "Asterias rubens",
        imagem: "Imagens/imagens-reais/estrela.jpg",
        descricao: "Equinodermo marinho de simetria pentarradial (cinco braços), coloração alaranjada a acastanhada e grande capacidade de regenerar braços perdidos.",
        alimentacao: "Carnívoro (mexilhões, ostras, caramujos, cracas e pequenos crustáceos).",
        nicho: "Predadora bentônica fundamental na regulação de bancos de moluscos em fundos rochosos e arenosos.",
        dimorfismo: "Ausente externamente: machos e fêmeas são indistinguíveis sem exame interno das gônadas.",
        tamanhoMedio: "10 a 30 cm de diâmetro.",
        recorde: "Exemplares grandes em águas profundas podem chegar a cerca de 50 cm de diâmetro.",
        habitos: "Bentônico e lento; locomove-se por pés ambulacrários e projeta o estômago para digerir moluscos fora do corpo."
    },
    "mico-leao-dourado": {
        nome: "#043 - Mico-leão-dourado",
        cientifico: "Leontopithecus rosalia",
        imagem: "Imagens/imagens-reais/mico.jpg",
        descricao: "Pequeno primata endêmico da Mata Atlântica brasileira, famoso pela pelagem longo-sedosa dourado-alaranjada que forma uma juba ao redor da face.",
        alimentacao: "Onívoro (frutos doces, néctar, insetos, aranhas, pequenos lagartos e ovos de aves).",
        nicho: "Dispersor de sementes e predador de artrópodes nas florestas costeiras do estado do Rio de Janeiro.",
        dimorfismo: "Praticamente ausente: machos e fêmeas apresentam o mesmo porte e pelagem idêntica.",
        tamanhoMedio: "20 a 26 cm de corpo (mais 30 a 40 cm de cauda); peso médio de 500 a 700 g.",
        recorde: "Indivíduos maiores podem chegar próximo de 800 g.",
        habitos: "Diurno e arborícola; vive em pequenos grupos familiares cooperativos e dorme em ocos de árvores."
    },
    "raposa-vermelha": {
        nome: "#044 - Raposa-vermelha",
        cientifico: "Vulpes vulpes",
        imagem: "Imagens/imagens-reais/rapos_vermelha.jpg",
        descricao: "Canídeo mais amplamente distribuído do planeta, reconhecido pela pelagem avermelhada, orelhas pontudas escuras e longa cauda felpuda com ponta branca.",
        alimentacao: "Onívoro oportunista (roedores, coelhos, aves, insetos, minhocas, frutos e restos alimentares).",
        nicho: "Mesopredador adaptável que regula populações de pequenos roedores em florestas, campos e áreas periurbanas.",
        dimorfismo: "Discreto: machos são ligeiramente maiores e mais pesados que as fêmeas, com focinho um pouco mais largo.",
        tamanhoMedio: "58 a 90 cm de comprimento (sem cauda); peso médio de 4 a 8 kg.",
        recorde: "Machos grandes na Europa e América do Norte já foram registrados com mais de 14–17 kg.",
        habitos: "Predominantemente crepuscular e noturno; possui audição extremamente apurada para detectar presas sob a vegetação ou neve."
    },
    guepardo: {
        nome: "#045 - Guepardo",
        cientifico: "Acinonyx jubatus",
        imagem: "Imagens/imagens-reais/guepardo.jpg",
        descricao: "Animal terrestre mais rápido do mundo, de corpo esguio, pernas longas, garras semirretráteis e marcas negras em forma de lágrima no rosto.",
        alimentacao: "Carnívoro (gazelas, impalas, lebres e filhotes de antílopes).",
        nicho: "Predador corredor especializado em savanas e planícies abertas da África.",
        dimorfismo: "Pouco evidente: machos são ligeiramente maiores e têm cabeça um pouco mais robusta que as fêmeas.",
        tamanhoMedio: "1,10 m a 1,50 m de comprimento (sem cauda); peso médio de 35 a 60 kg.",
        recorde: "Machos excepcionais podem alcançar cerca de 72 kg; atinge picos de velocidade superiores a 100–110 km/h em tiros curtos.",
        habitos: "Diurno (evitando competição noturna com leões e hienas); caça por perseguição visual em alta velocidade."
    },
    "elefante-africano-da-savana": {
        nome: "#046 - Elefante-africano-da-savana",
        cientifico: "Loxodonta africana",
        imagem: "Imagens/imagens-reais/elefante.jpg",
        descricao: "Maior animal terrestre vivo, dotado de tromba musculosa, orelhas grandes para dissipar calor e longas presas de marfim.",
        alimentacao: "Herbívoro (gramíneas, folhas, cascas de árvores, raízes e frutos, consumindo mais de 150 kg por dia).",
        nicho: "Engenheiro de ecossistemas: abre trilhas, derruba árvores, dispersa sementes e escava poços d'água na seca.",
        dimorfismo: "Marcante: machos adultos são muito maiores, mais altos e pesados que as fêmeas, com presas mais espessas.",
        tamanhoMedio: "3,0 a 3,5 m de altura no ombro; peso médio de 4,5 a 6 toneladas (machos) e 2,5 a 3,5 toneladas (fêmeas).",
        recorde: "O maior exemplar registrado atingiu quase 4,0 m de altura e cerca de 10,4 toneladas.",
        habitos: "Social e matriarcal; fêmeas e filhotes vivem em manadas lideradas por uma fêmea mais velha, enquanto machos adultos vivem sozinhos ou em pequenos grupos."
    },
    "pinguim-imperador": {
        nome: "#047 - Pinguim-imperador",
        cientifico: "Aptenodytes forsteri",
        imagem: "Imagens/imagens-reais/pinguim.jpg",
        descricao: "Maior e mais pesado de todos os pinguins, endêmico da Antártida, adaptado a temperaturas extremas e mergulhos profundos.",
        alimentacao: "Carnívoro (peixes antárticos, krill e lulas).",
        nicho: "Predador marinho de topo intermediário nos mares antárticos.",
        dimorfismo: "Praticamente ausente na aparência; machos são ligeiramente maiores e têm vocalizações com frequência distinta.",
        tamanhoMedio: "1,10 m a 1,20 m de altura; peso médio de 22 a 45 kg (varia muito conforme a estação reprodutiva).",
        recorde: "Indivíduos no início da temporada podem ultrapassar 45 kg.",
        habitos: "Social e migratório; os machos incubam o único ovo sobre os pés durante o rigoroso inverno antártico agrupando-se para conservar calor."
    },
    "coruja-buraqueira": {
        nome: "#048 - Coruja-buraqueira",
        cientifico: "Athene cunicularia",
        imagem: "Imagens/imagens-reais/coruja.jpg",
        descricao: "Coruja de pequeno porte e pernas longas que vive em campos abertos e nidifica em tocas escavadas no solo.",
        alimentacao: "Carnívoro (besouros, gafanhotos, escorpiões, pequenos roedores, lagartixas e rãs).",
        nicho: "Controladora de insetos e pequenos roedores em pastagens, cerrados, restingas e áreas urbanas.",
        dimorfismo: "Pouco evidente: machos costumam ter plumagem ligeiramente mais clara devido à maior exposição ao sol enquanto vigiam a toca.",
        tamanhoMedio: "21 a 26 cm de comprimento; peso médio de 150 a 220 g.",
        recorde: "Exemplares maiores atingem cerca de 28 cm e 250 g.",
        habitos: "Ativa tanto de dia quanto à noite; utiliza tocas abandonadas por tatus ou escava seus próprios túneis no chão."
    },
    "beija-flor-tesoura": {
        nome: "#049 - Beija-flor-tesoura",
        cientifico: "Eupetomena macroura",
        imagem: "Imagens/imagens-reais/beija_flor_tesoura.jpg",
        descricao: "Um dos maiores beija-flores do Brasil, facilmente reconhecido pela cabeça e peito azul-violeta metálicos e pela longa cauda bifurcada.",
        alimentacao: "Nectarívoro e insetívoro (néctar de flores e pequenos insetos e aranhas capturados em voo).",
        nicho: "Importante polinizador de diversas plantas nativas e ornamentais em áreas abertas, cerrados e cidades.",
        dimorfismo: "Moderado: machos são maiores, têm cores metálicas mais intensas e cauda bem mais longa que as fêmeas.",
        tamanhoMedio: "15 a 19 cm de comprimento (incluindo a longa cauda); peso médio de 7 a 9 g.",
        recorde: "Machos grandes podem chegar a cerca de 19 cm e 10 g.",
        habitos: "Diurno e muito territorial; defende agressivamente suas fontes de flores contra outros beija-flores e até aves maiores."
    },
    cascavel: {
        nome: "#050 - Cascavel",
        cientifico: "Crotalus durissus",
        imagem: "Imagens/imagens-reais/cascavel.jpg",
        descricao: "Serpente peçonhenta da família dos viperídeos, de corpo robusto, fosseta loreal e um chocalho na ponta da cauda que vibra como alerta.",
        alimentacao: "Carnívoro (pequenos roedores, como ratos e preás, e ocasionalmente pequenas aves).",
        nicho: "Predadora terrestre de emboscada em cerrados, caatingas e campos abertos, controlando roedores.",
        dimorfismo: "Moderado: machos tendem a atingir comprimentos ligeiramente maiores e possuem cauda mais longa que as fêmeas.",
        tamanhoMedio: "1,00 m a 1,40 m de comprimento; peso médio de 1 a 2 kg.",
        recorde: "Exemplares excepcionais podem alcançar cerca de 1,80 m e ultrapassar 3–4 kg.",
        habitos: "Crepuscular e noturna; evita confrontos usando o som do guizo como aviso antes de dar o bote."
    },
    "iguana-verde": {
        nome: "#051 - Iguana-verde",
        cientifico: "Iguana iguana",
        imagem: "Imagens/imagens-reais/iguana.jpg",
        descricao: "Grande lagarto arborícola das Américas tropicais, com crista dorsal de espinhos, barbela desenvolvida sob o queixo e longa cauda.",
        alimentacao: "Herbívoro (folhas, brotos, flores e frutos maduros).",
        nicho: "Herbívoro do dossel florestal e dispersor de sementes próximo a rios e manguezais.",
        dimorfismo: "Marcante: machos adultos têm cabeça mais larga, barbela maior, crista dorsal mais alta e poros femorais bem desenvolvidos.",
        tamanhoMedio: "1,20 m a 1,70 m de comprimento total (mais da metade é cauda); peso médio de 3 a 5 kg.",
        recorde: "Machos antigos podem atingir cerca de 2,00 m de comprimento total e pesar até 8–9 kg.",
        habitos: "Diurno e arborícola; excelente nadador que costuma se jogar na água para fugir de predadores."
    },
    "salamandra-de-fogo": {
        nome: "#052 - Salamandra-de-fogo",
        cientifico: "Salamandra salamandra",
        imagem: "Imagens/imagens-reais/salamandra.jpg",
        descricao: "Anfíbio urodelo europeu de pele negra brilhante com manchas ou listras amarelo-alaranjadas vibrantes que alertam sobre suas toxinas cutâneas.",
        alimentacao: "Carnívoro (minhocas, lesmas, besouros, aranhas e centopeias).",
        nicho: "Predadora de invertebrados da serrapilheira em florestas úmidas decíduas.",
        dimorfismo: "Discreto: fêmeas costumam ser ligeiramente maiores e mais encorpadas; machos têm cloaca mais saliente na época reprodutiva.",
        tamanhoMedio: "15 a 25 cm de comprimento total; peso médio de 25 a 45 g.",
        recorde: "Exemplares excepcionais podem chegar a cerca de 30–32 cm.",
        habitos: "Noturna e terrestre; permanece escondida sob troncos caídos, musgos e pedras durante o dia."
    },
    "raia-jamanta": {
        nome: "#053 - Raia-jamanta",
        cientifico: "Mobula birostris",
        imagem: "Imagens/imagens-reais/raia.jpg",
        descricao: "Maior espécie de raia do mundo, peixe cartilaginoso pelágico com nadadeiras peitorais triangulares gigantes e lobos cefálicos junto à boca.",
        alimentacao: "Carnívoro filtrador (zooplâncton, pequenos crustáceos e larvas de peixes filtrados pelas brânquias).",
        nicho: "Filtradora pelágica de grande porte em oceanos tropicais e subtropicais, sem ferrão venenoso na cauda.",
        dimorfismo: "Invertido: fêmeas atingem envergaduras maiores que os machos; machos possuem clásperes nas nadadeiras pélvicas.",
        tamanhoMedio: "4,0 m a 5,5 m de envergadura; peso médio de 1.000 a 1.600 kg.",
        recorde: "Fêmeas excepcionais já registradas atingiram cerca de 7,0 m de envergadura e mais de 2.000–3.000 kg.",
        habitos: "Pelágico e migratório; nada continuamente com movimentos graciosos semelhantes a um voo subaquático."
    },
    "morcego-frugivoro-da-jamaica": {
        nome: "#054 - Morcego-frugívoro-da-jamaica",
        cientifico: "Artibeus jamaicensis",
        imagem: "Imagens/imagens-reais/morcego.jpg",
        descricao: "Morcego neotropical de porte médio da família dos filostomídeos, com folha nasal proeminente, sem cauda visível e listras faciais claras discretas.",
        alimentacao: "Frugívoro (figos, goiabas, mangas, frutos de embaúba, além de pólen, néctar e ocasionais insetos).",
        nicho: "Um dos mais importantes dispersores de sementes e regeneradores de florestas tropicais nas Américas.",
        dimorfismo: "Discreto: fêmeas tendem a ser ligeiramente maiores e mais pesadas que os machos.",
        tamanhoMedio: "7,5 a 9,5 cm de corpo e até 40 cm de envergadura; peso médio de 35 a 55 g.",
        recorde: "Indivíduos maiores chegam a cerca de 60 g.",
        habitos: "Noturno e social; abriga-se durante o dia em cavernas, ocos de árvores e 'tendas' feitas com grandes folhas dobradas."
    }
};

const gradeAnimais = document.querySelector("#animais .row.g-4");

function obterColunasAnimais() {
    if (!gradeAnimais) return [];
    return [...gradeAnimais.children].filter((col) =>
        Boolean(col.querySelector(".animal-card"))
    );
}

function fecharJanelaAnimal() {
    if (!gradeAnimais) return;

    const janelaAberta = gradeAnimais.querySelector(".janela-detalhe-animal");
    if (janelaAberta) {
        janelaAberta.remove();
    }

    obterColunasAnimais().forEach((col) => {
        col.style.order = "";
        delete col.dataset.janelaAberta;
    });
}

function criarJanelaAnimal(chave, alturaUmCard) {
    const info = dadosAnimais[chave];
    if (!info) return null;

    // Ocupa em altura o equivalente a 2 blocos de animais + espaçamento da linha (g-4 = 24px)
    const alturaDoisBlocos = alturaUmCard
        ? `${Math.round(alturaUmCard * 2 + 24)}px`
        : "780px";

    const colunaJanela = document.createElement("div");
    colunaJanela.className = "col-12 col-lg-8 janela-detalhe-animal";

    colunaJanela.innerHTML = `
        <div class="card shadow border-warning painel-dois-blocos" style="min-height: ${alturaDoisBlocos};">
            <div class="card-header bg-dark text-white d-flex justify-content-between align-items-center">
                <div>
                    <h4 class="mb-0">${info.nome}</h4>
                    <small class="fst-italic text-warning">${info.cientifico}</small>
                </div>
                <button type="button" class="btn btn-sm btn-outline-light fechar-janela-animal" aria-label="Fechar janela de detalhes">✕</button>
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

    colunaJanela
        .querySelector(".fechar-janela-animal")
        ?.addEventListener("click", fecharJanelaAnimal);

    return colunaJanela;
}

document.querySelectorAll(".animal-card").forEach((card) => {
    const botaoConhecer = card.querySelector(".btn-danger");
    const chave = card.getAttribute("data-animal");
    const colunaCard = card.closest('[class*="col-"]');

    botaoConhecer?.addEventListener("click", () => {
        if (!gradeAnimais || !colunaCard || !chave) return;

        const jaEstaAberta = colunaCard.dataset.janelaAberta === "true";
        const alturaCard = colunaCard.getBoundingClientRect().height;

        fecharJanelaAnimal();

        if (jaEstaAberta) return;

        const colunas = obterColunasAnimais();
        const indice = colunas.indexOf(colunaCard);
        if (indice === -1) return;

        const colsPorLinha =
            window.innerWidth >= 992 ? 3 : window.innerWidth >= 768 ? 2 : 1;
        const inicioDaLinha = Math.floor(indice / colsPorLinha) * colsPorLinha;

        // Mantém a ordem numérica original de todos os cards
        colunas.forEach((col, i) => {
            col.style.order = String(i * 10);
        });

        const janela = criarJanelaAnimal(chave, alturaCard);
        if (!janela) return;

        // Coloca o card selecionado e a janela de 2 colunas na mesma linha, empurrando os demais cards daquela linha
        colunaCard.style.order = String(inicioDaLinha * 10 - 2);
        janela.style.order = String(inicioDaLinha * 10 - 1);
        colunaCard.dataset.janelaAberta = "true";

        gradeAnimais.appendChild(janela);
    });
});