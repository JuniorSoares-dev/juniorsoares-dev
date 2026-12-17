const whatsappFlutuante = document.querySelector(".whatsapp-flutuante")

function atualizarWhatsappFlutuante() {
  if (!whatsappFlutuante) return;
  whatsappFlutuante.classList.toggle('visivel', window.scrollY > 100 );
}

window.addEventListener('scroll', atualizarWhatsappFlutuante, { passive: true });
atualizarWhatsappFlutuante();