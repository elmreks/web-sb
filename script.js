// Landing page: subtle entrance animation for character cards
document.addEventListener('DOMContentLoaded', function () {
  const cards = document.querySelectorAll('.character-card');
  if (!cards.length) return;

  cards.forEach(function (card, i) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

    setTimeout(function () {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 150 + i * 100);
  });
});
