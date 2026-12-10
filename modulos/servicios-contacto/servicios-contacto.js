(() => {
  'use strict';

  const root = document.getElementById('tcj-servicios-root');
  if (!root) return;

  const contactCard = root.querySelector('#tcj-contacto-card');
  const topicWrap = root.querySelector('#tcj-contacto-topic');
  const topicName = root.querySelector('#tcj-contacto-topic-name');
  const consultBtns = root.querySelectorAll('[data-scroll-contact]');

  const triggerConsultation = (topic) => {
    if (!contactCard) return;

    if (topicWrap && topicName && topic) {
      topicName.textContent = topic;
      topicWrap.hidden = true;
      void topicWrap.offsetWidth;
      topicWrap.hidden = false;
    }

    contactCard.scrollIntoView({ behavior: 'smooth', block: 'center' });

    contactCard.classList.remove('is-flashing');
    void contactCard.offsetWidth;
    contactCard.classList.add('is-flashing');
  };

  consultBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cardTitle =
        btn.getAttribute('data-service') ||
        btn.closest('.tcj-servicios__card')?.querySelector('.tcj-servicios__card-title')?.textContent.trim() ||
        '';
      triggerConsultation(cardTitle);
    });
  });

  const urlTopic = new URLSearchParams(window.location.search).get('consulta');
  if (urlTopic) {
    requestAnimationFrame(() => triggerConsultation(urlTopic));
  }
})();
