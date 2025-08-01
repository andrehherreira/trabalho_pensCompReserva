document.addEventListener("DOMContentLoaded", function () {
  const userInfo = document.getElementById("user-info");
  const userActions = document.getElementById("user-actions");
  const sidebar = document.getElementById("sidebar");
  const sidebarUser = document.getElementById("sidebar-user-name");

  const usuarioLogado = localStorage.getItem("usuarioLogado");

  if (usuarioLogado) {
    const dados = JSON.parse(usuarioLogado);
    userInfo.textContent = dados.email;
    sidebarUser.textContent = dados.email;

    userInfo.onclick = () => {
      sidebar.classList.toggle("hidden");
    };
  } else {
    userActions.classList.remove("hidden");
  }
});

// Abrir menu lateral ao clicar no nome do usuário
document.getElementById('usuario-logado')?.addEventListener('click', () => {
  document.getElementById('menu-lateral').classList.add('mostrar');
});

// Fechar menu lateral
document.getElementById('fechar-menu')?.addEventListener('click', () => {
  document.getElementById('menu-lateral').classList.remove('mostrar');
});

  window.addEventListener("DOMContentLoaded", () => {
    const usuarioLogado = localStorage.getItem("usuarioLogado");
    const divUsuario = document.getElementById("usuario-logado");
    const divBotoes = document.getElementById("botoes-header");
    const nomeUsuario = document.getElementById("nome-usuario");

    if (usuarioLogado) {
      nomeUsuario.textContent = usuarioLogado;
      divUsuario.style.display = "flex";
      divBotoes.style.display = "none";
    } else {
      divUsuario.style.display = "none";
      divBotoes.style.display = "flex";
    }
  });

  function toggleSidebar() {
    document.querySelector(".sidebar").classList.toggle("open");
  }
