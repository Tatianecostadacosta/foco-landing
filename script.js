const hamburguer = document.getElementById('hamburguer');
const navLinks = document.querySelector('.nav-links');

hamburguer.addEventListener('click', () => {
  navLinks.classList.toggle('aberto');
});

const elementos = document.querySelectorAll('.card, .hero, .cta');

const observador = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visivel');
    }
  });
});

elementos.forEach((el, index) => {
  el.style.transitionDelay = index * 0.15 + 's';
  observador.observe(el);
});

function abrirModal() {
  document.getElementById('modal').classList.add('aberto');
}

function fecharModal() {
  document.getElementById('modal').classList.remove('aberto');
}

function cadastrar() {
  const email = document.getElementById('email').value;
  if (email) {
    document.querySelector('.modal').innerHTML = `
      <div style="padding: 1rem 0; text-align: center;">
        <div style="font-size: 48px; margin-bottom: 1rem;">🎉</div>
        <h3 style="font-size: 22px; font-weight: 700; color: #1a1a1a; margin-bottom: 0.5rem;">Você está na lista!</h3>
        <p style="color: #666; margin-bottom: 1.5rem;">Avisaremos <strong>${email}</strong> quando o Foco estiver pronto.</p>
        <button class="modal-btn" onclick="fecharModal()" style="background: #7F77DD; color: white; border: none; padding: 14px; border-radius: 8px; font-size: 15px; font-weight: 700; cursor: pointer; width: 100%;">Fechar</button>
      </div>
    `;
  } else {
    document.getElementById('email').style.border = '2px solid red';
    document.getElementById('email').placeholder = 'Digite seu email!';
  }
}