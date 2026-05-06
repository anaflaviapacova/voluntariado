// Navegação mobile
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle?.addEventListener('click', () => navLinks.classList.toggle('open'));

// Animação suave de entrada das seções
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// =========================
// Uso obrigatório de localStorage
// =========================
const form = document.getElementById('volunteerForm');
const formMessage = document.getElementById('formMessage');
const volunteerCount = document.getElementById('volunteerCount');
const STORAGE_KEY = 'pauloDeTarsoVoluntarios';

function getVolunteers() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

function saveVolunteers(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function updateCounter() {
  const list = getVolunteers();
  volunteerCount.textContent = list.length;
}

// Persistência após recarregar a página
updateCounter();

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const volunteer = {
    nome: data.get('nome')?.toString().trim(),
    idade: data.get('idade')?.toString().trim(),
    email: data.get('email')?.toString().trim().toLowerCase(),
    turma: data.get('turma')?.toString().trim(),
    ajuda: data.get('ajuda')?.toString().trim(),
    criadoEm: new Date().toISOString()
  };

  if (!volunteer.nome || !volunteer.idade || !volunteer.email || !volunteer.turma || !volunteer.ajuda) {
    formMessage.textContent = 'Por favor, preencha todos os campos obrigatórios.';
    formMessage.style.color = '#b00020';
    return;
  }

  const volunteers = getVolunteers();
  const alreadyRegistered = volunteers.some(item => item.email === volunteer.email);

  if (alreadyRegistered) {
    // Mensagem obrigatória quando já existir inscrição
    formMessage.textContent = 'Você já está inscrito como voluntário!';
    formMessage.style.color = '#1357a6';
    return;
  }

  volunteers.push(volunteer);
  saveVolunteers(volunteers);
  updateCounter();

  formMessage.textContent = 'Inscrição enviada com sucesso. Obrigado por fazer a diferença!';
  formMessage.style.color = '#0a7a3a';
  form.reset();
});
