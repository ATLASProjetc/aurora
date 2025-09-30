// Seleciona elementos principais
const continuarBtn = document.getElementById('continuarBtn');
const container = document.querySelector('.container');
const perfilModal = document.getElementById('perfilModal');
const closeModal = perfilModal.querySelector('.close');
const perfis = perfilModal.querySelectorAll('.perfil');
const modalContinuarBtn = perfilModal.querySelector('.continuar');

// Seleciona telas extras
const loadingScreen = document.getElementById('loadingScreen');
const senhaScreen = document.getElementById('senhaScreen');
const senhaMensagem = document.getElementById('senhaMensagem');
const loadingClose = document.querySelector('.loading-close');
const loadingDots = document.querySelectorAll('.loading-dots .dot');


let perfilSelecionado = null;

// Abrir modal ao clicar em "Continuar"
continuarBtn.addEventListener('click', () => {
  perfilModal.classList.add('show');
});

// Fechar modal
closeModal.addEventListener('click', () => {
  perfilModal.classList.remove('show');
});

// Selecionar perfil
perfis.forEach(perfil => {
  perfil.addEventListener('click', () => {
    if (perfilSelecionado) perfilSelecionado.classList.remove('selected');
    perfilSelecionado = perfil;
    perfilSelecionado.classList.add('selected');

    const nome = perfil.querySelector('.nome').innerText;
    modalContinuarBtn.innerText = `Continuar com ${nome}`;
  });
});

// Fechar tela de carregamento (caso queira permitir isso)
loadingClose.addEventListener('click', () => {
  loadingScreen.style.display = 'none';
  container.style.display = 'flex'; // volta à tela inicial se cancelar
});

// Animação dos pontinhos
let dotIndex = 0;
setInterval(() => {
  loadingDots.forEach((dot, i) => {
    dot.classList.toggle('active', i === dotIndex);
  });
  dotIndex = (dotIndex + 1) % loadingDots.length;
}, 500);

// Ao clicar em "Continuar com [nome]"
modalContinuarBtn.addEventListener('click', () => {
  if (!perfilSelecionado) {
    alert("Selecione um perfil para continuar.");
    return;
  }

  const nome = perfilSelecionado.querySelector('.nome').innerText;

  // Esconde tela inicial e modal
  container.style.display = 'none';
  perfilModal.classList.remove('show');

  // Mostra tela de carregamento
  loadingScreen.style.display = 'flex';

  // Depois de 3 segundos, mostra tela de senha
  setTimeout(() => {
    loadingScreen.style.display = 'none';
    senhaMensagem.innerText = `Olá ${nome}, insira o código de acesso:`;
    senhaScreen.style.display = 'flex';
  }, 3000); // tempo ajustável
  
});


const continueBtnsSenha = document.getElementsByClassName('btn-senha');

for (let btn of continueBtnsSenha) {
  btn.addEventListener('click', () => {
    window.location.href = './html/localizacaoPermissao.html';
  });
}