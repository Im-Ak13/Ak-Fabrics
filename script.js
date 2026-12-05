const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? '×' : '☰';
  });
}
const filterButtons = document.querySelectorAll('.filter');
const productCards = document.querySelectorAll('.product-card');
const searchInput = document.getElementById('productSearch');
const noResults = document.getElementById('noResults');
let activeFilter = 'all';
function updateProducts() {
  const query = (searchInput?.value || '').trim().toLowerCase();
  let visible = 0;
  productCards.forEach(card => {
    const categoryMatch = activeFilter === 'all' || card.dataset.category === activeFilter;
    const searchMatch = (card.dataset.name || '').includes(query);
    const show = categoryMatch && searchMatch;
    card.hidden = !show;
    if (show) visible++;
  });
  if (noResults) noResults.hidden = visible !== 0;
}
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  activeFilter = button.dataset.filter;
  updateProducts();
}));
searchInput?.addEventListener('input', updateProducts);
