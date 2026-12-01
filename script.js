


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