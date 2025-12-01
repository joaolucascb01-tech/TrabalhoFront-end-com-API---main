const API_URL = "https://dummyjson.com/users";
let users = [];

// =============================================
// AVATAR GEOMÉTRICO PARA TODOS OS USUÁRIOS
// =============================================
function getAvatar(name) {
    return `https://robohash.org/${encodeURIComponent(
        name
    )}.png?set=set5&size=150x150`;
}

// =============================================
// CARREGAR USUÁRIOS (API → localStorage → tela)
// =============================================
async function loadUsers() {
    try {
        const storedUsers = localStorage.getItem("users");

        if (storedUsers) {
            // Se já existe no localStorage (depois do 1º carregamento)
            users = JSON.parse(storedUsers);
        } else {
            // Busca da API (EXATAMENTE COMO ERA NO COMEÇO)
            const response = await fetch(API_URL);
            const data = await response.json();

            // Converte TODOS os usuários para avatar geométrico
            users = data.users.map(u => ({
                firstName: u.firstName,
                lastName: u.lastName,
                email: u.email,
                age: u.age,
                image: getAvatar(u.firstName + u.lastName)
            }));

            // Salva no localStorage para manter estado
            localStorage.setItem("users", JSON.stringify(users));
        }

        renderUsers();
    } catch (error) {
        console.error("Erro ao carregar usuários:", error);
    }
}

// =============================================
// RENDERIZAR CARDS
// =============================================
function renderUsers() {
    const container = document.getElementById("user-list");
    container.innerHTML = "";

    users.forEach((user, index) => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${user.image}" class="avatar-user" />
            <h3>${user.firstName} ${user.lastName}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Idade:</strong> ${user.age}</p>

            <button class="remove-btn" onclick="removeUser(${index})">
                Remover
            </button>
        `;

        container.appendChild(card);
    });
}

// =============================================
// REMOVER USUÁRIO
// =============================================
function removeUser(index) {
    users.splice(index, 1);
    localStorage.setItem("users", JSON.stringify(users));
    renderUsers();
}

// =============================================
// ADICIONAR USUÁRIO MANUAL
// (AVATAR GEOMÉTRICO AUTOMÁTICO)
// =============================================
document.getElementById("add-user-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const sobrenome = document.getElementById("sobrenome").value.trim();
    const email = document.getElementById("email").value.trim();
    const idade = document.getElementById("idade").value.trim();
    const image = document.getElementById("image").value.trim();

    // novo usuário
    const newUser = {
        firstName: nome,
        lastName: sobrenome,
        email,
        age: idade,
        image: image || getAvatar(nome + sobrenome)
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    renderUsers();

    e.target.reset();
});

// Inicializa
loadUsers();








