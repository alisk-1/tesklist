// Este arquivo roda no <head>, antes da página aparecer: aplica o tema na hora,
// assim quem usa o modo escuro não vê a tela "piscar" branca ao recarregar.
const raiz = document.documentElement;

let temaSalvo = null;
try {
  temaSalvo = localStorage.getItem('tema'); // 'escuro', 'claro' ou null
} catch {
  // navegador bloqueou o armazenamento: segue sem preferência salva
}

// Sem preferência salva, segue o tema do sistema operacional.
const comecaEscuro = temaSalvo ? temaSalvo === 'escuro' : matchMedia('(prefers-color-scheme: dark)').matches;
raiz.classList.toggle('escuro', comecaEscuro);

// O botão só existe depois que o HTML carrega.
document.addEventListener('DOMContentLoaded', () => {
  const botaoTema = document.querySelector('#botao-tema');
  botaoTema.setAttribute('aria-pressed', raiz.classList.contains('escuro'));

  botaoTema.addEventListener('click', () => {
    const escuro = raiz.classList.toggle('escuro');
    botaoTema.setAttribute('aria-pressed', escuro);
    try {
      localStorage.setItem('tema', escuro ? 'escuro' : 'claro');
    } catch {
      // sem armazenamento o tema troca, só não é lembrado depois
    }
  });
});
