(() => {
  const carousel = document.querySelector('.dashboard-carousel');
  if (!carousel) return;

  const pages = [
    ['Executive Overview', 'assets/images/Executive%20Overview.png'],
    ['Delivery', 'assets/images/Delivery.png'],
    ['Freight', 'assets/images/Freight.png'],
    ['Customers', 'assets/images/Customers.png'],
    ['Sellers', 'assets/images/Sellers.png']
  ];
  const imageButton = carousel.querySelector('.dashboard-image-button');
  const image = imageButton.querySelector('img');
  const dialog = carousel.querySelector('.dashboard-dialog');
  const enlargedImage = dialog.querySelector('img');
  const dots = [...carousel.querySelectorAll('.dashboard-dot')];
  let current = 0;

  function showPage(index) {
    current = (index + pages.length) % pages.length;
    const [name, path] = pages[current];
    const alt = `Olist ${name} dashboard`;
    image.src = path;
    image.alt = alt;
    imageButton.setAttribute('aria-label', `Enlarge ${name} dashboard`);
    enlargedImage.src = path;
    enlargedImage.alt = alt;
    carousel.querySelector('.dashboard-name').textContent = name;
    carousel.querySelector('.dashboard-count').textContent = `${current + 1}/${pages.length}`;
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === current);
      if (i === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }

  carousel.querySelector('.dashboard-previous').addEventListener('click', () => showPage(current - 1));
  carousel.querySelector('.dashboard-next').addEventListener('click', () => showPage(current + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => showPage(i)));
  imageButton.addEventListener('click', () => dialog.showModal());
  carousel.querySelector('.dashboard-close').addEventListener('click', () => dialog.close());
})();
