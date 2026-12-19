(() => {
  // Add galleries here and connect a card with its data-certificates key.
  const galleries = {
    national: [
      { title: 'Computer Systems Servicing National Certificate II', issuer: 'TESDA', image: 'assets/images/CSS.png' },
      { title: 'Visual Graphic Design National Certificate III', issuer: 'TESDA', image: 'assets/images/VGD.png' },
      { title: 'Content Creation (Social Media) Level III', issuer: 'Uptitude Training Corp.', image: 'assets/images/content_creation.jpg' },
      { title: 'Cyber Threat Monitoring Level I', issuer: 'Uptitude Training Corp.', image: 'assets/images/cyber_threat.jpg' }
    ],
    looker: [
      { title: 'Basic Google Looker Studio Dashboarding and Data Visualization', issuer: 'GAL220 Business Support Services', image: 'assets/images/Looker Studio.png' }
    ],
    excel: [
      { title: 'EXCELerate Smarter', issuer: 'Integrated Office Solutions, Inc.', image: 'assets/images/EXCELerate Smarter.png' },
      { title: 'Microsoft Excel and Google Sheets Data Analytics Training', issuer: 'GAL220 Business Support Services', image: 'assets/images/MS Excel Google Sheets Data Analytics Training.png' }
    ]
  };

  const dialog = document.querySelector('.certificate-dialog');
  if (!dialog) return;
  const title = dialog.querySelector('#certificate-title');
  const issuer = dialog.querySelector('#certificate-issuer');
  const image = dialog.querySelector('.certificate-image');
  const navigation = dialog.querySelector('.certificate-navigation');
  const count = dialog.querySelector('.certificate-count');
  const closeButton = dialog.querySelector('.certificate-close');
  let gallery = [];
  let current = 0;
  let opener;
  let previousOverflow;
  let closing = false;

  function showCertificate(index) {
    current = (index + gallery.length) % gallery.length;
    const certificate = gallery[current];
    title.textContent = certificate.title;
    issuer.textContent = certificate.issuer;
    image.src = certificate.image;
    image.alt = `${certificate.title} certificate issued by ${certificate.issuer}`;
    navigation.hidden = gallery.length < 2;
    count.textContent = `${current + 1} of ${gallery.length}`;
  }

  function closeDialog() {
    if (!dialog.open || closing) return;
    closing = true;
    dialog.classList.add('is-closing');
    const finish = () => {
      dialog.classList.remove('is-closing');
      dialog.close();
      document.body.style.overflow = previousOverflow;
      closing = false;
      opener?.focus();
    };
    dialog.addEventListener('animationend', finish, { once: true });
  }

  document.querySelectorAll('[data-certificates]').forEach(button => {
    button.addEventListener('click', () => {
      gallery = galleries[button.dataset.certificates];
      if (!gallery?.length) return;
      opener = button;
      showCertificate(0);
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      dialog.showModal();
      closeButton.focus();
    });
  });
  closeButton.addEventListener('click', closeDialog);
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeDialog(); });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) closeDialog();
  });
  dialog.querySelector('.certificate-previous').addEventListener('click', () => showCertificate(current - 1));
  dialog.querySelector('.certificate-next').addEventListener('click', () => showCertificate(current + 1));
  dialog.addEventListener('keydown', event => {
    if (gallery.length < 2 || closing) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showCertificate(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
})();
