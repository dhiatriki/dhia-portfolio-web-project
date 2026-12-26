'use strict';

const pageName = document.body.dataset.page;
const activeLink = document.querySelector(`[data-nav="${pageName}"]`);
if (activeLink) activeLink.setAttribute('aria-current', 'page');

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    siteNav.classList.toggle('is-open', !isOpen);
  });

  siteNav.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      siteNav.classList.remove('is-open');
    }
  });
}

const quizForm = document.querySelector('#web-quiz');
if (quizForm) {
  const answers = {
    q1: { value: 'main', text: '<main>' },
    q2: { value: 'css', text: 'CSS' },
    q3: { value: 'a', text: '<a>' },
    q4: { value: 'alt', text: 'alt' },
    q5: { value: 'script', text: '<script>' },
    q6: { value: 'nav', text: '<nav>' },
    q7: { value: 'elements', text: 'Elements in a layout' },
    q8: { value: 'getElementById', text: 'document.getElementById()' },
    q9: { value: 'email', text: 'type="email"' },
    q10: { value: 'article', text: '<article>' },
  };
  const results = document.querySelector('#quiz-results');
  const scoreHeading = document.querySelector('#quiz-score');
  const scoreMessage = document.querySelector('#quiz-message');
  const answerList = document.querySelector('#answer-list');

  quizForm.addEventListener('submit', (event) => {
    event.preventDefault();
    let score = 0;
    answerList.replaceChildren();

    Object.entries(answers).forEach(([questionName, answer], index) => {
      const selected = quizForm.querySelector(`input[name="${questionName}"]:checked`);
      const isCorrect = selected?.value === answer.value;
      if (isCorrect) score += 1;

      const item = document.createElement('li');
      item.classList.toggle('is-wrong', !isCorrect);
      item.textContent = `Question ${index + 1}: ${answer.text}${isCorrect ? ' — correct' : ` — your answer: ${selected ? selected.parentElement.textContent.trim() : 'not answered'}`}`;
      answerList.append(item);
    });

    const percentage = score * 10;
    scoreHeading.textContent = `${score} / ${Object.keys(answers).length} (${percentage}%)`;
    scoreMessage.textContent = score === 10
      ? 'Perfect score—excellent work!'
      : score >= 7
        ? 'Great job. Review any missed answers below.'
        : 'Thanks for taking the quiz. Review the answers below and give it another try.';
    results.hidden = false;
    results.focus();
  });

  quizForm.addEventListener('reset', () => {
    results.hidden = true;
    answerList.replaceChildren();
  });
}

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const subject = encodeURIComponent(`Website message from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    const recipient = contactForm.dataset.email;

    if (!recipient || !name || !email || !message) return;
    document.querySelector('#contact-status').textContent = 'Your Gmail draft is opening. Review it and click Send in Gmail.';
    window.location.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${subject}&body=${body}`;
  });
}
