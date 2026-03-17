const langWrap = document.getElementById('langWrap');
const langDropdown = document.getElementById('langDropdown');
const langLabel = document.getElementById('langLabel');
const CHECK_SRC = 'images/check.svg';

langWrap.addEventListener('click', (e) => {
  e.stopPropagation();
  langDropdown.classList.toggle('open');
});

document.addEventListener('click', () => langDropdown.classList.remove('open'));

langDropdown.querySelectorAll('.lang-item').forEach((item) => {
  item.addEventListener('click', (e) => {
    e.stopPropagation();
    langDropdown.querySelectorAll('.lang-item__check').forEach((c) => c.remove());
    const check = document.createElement('img');
    check.className = 'lang-item__check';
    check.src = CHECK_SRC;
    check.alt = '';
    item.appendChild(check);
    langLabel.textContent = item.dataset.lang;
    langDropdown.classList.remove('open');
  });
});
