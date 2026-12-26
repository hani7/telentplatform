(() => {
  const form = document.getElementById('club-profile-form');
  const {club_name: name, logo_url: logo, logo_image: upload, league, country} = form.elements;
  const preview = document.getElementById('club-logo-preview');
  const uploadField = document.getElementById('club-logo-upload');
  const flag = document.getElementById('club-country-flag');
  const countryCodes = JSON.parse(document.getElementById('club-country-codes').textContent);
  const results = document.getElementById('club-search-results');
  const status = document.getElementById('club-search-status');
  let timer;
  let revision = 0;
  let previewUrl;

  function showClubLogo(url) {
    preview.hidden = !url;
    if (url) preview.src = url;
    else preview.removeAttribute('src');
  }

  function setImage(image, url) {
    if (!/^https?:\/\//i.test(url || '')) {
      image.hidden = true;
      image.removeAttribute('src');
      return;
    }
    image.src = url;
    image.hidden = false;
  }

  async function lookup(endpoint, params) {
    const response = await fetch(endpoint + '?' + new URLSearchParams(params));
    if (!response.ok) throw new Error('Club lookup failed');
    return response.json();
  }

  function updateFlag() {
    const key = country.value.trim().toLowerCase().replace(/-/g, ' ');
    const normalized = key.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const code = countryCodes[key] || countryCodes[normalized] || key;
    setImage(flag, /^[a-z]{2}$/.test(code) ? `https://flagcdn.com/w40/${code}.png` : '');
  }

  async function selectClub(club) {
    const selection = ++revision;
    results.replaceChildren();
    status.textContent = '';
    name.value = club.name;
    country.value = club.country || '';
    updateFlag();
    logo.value = club.logo || '';
    league.value = club.division || '';
    upload.value = '';
    uploadField.hidden = Boolean(logo.value);
    showClubLogo(logo.value);
    if (league.value || !club.id) return;

    status.textContent = 'Recherche du championnat…';
    try {
      const data = await lookup(form.dataset.leagueUrl, {team_id: club.id});
      if (selection !== revision) return;
      if (!league.value) league.value = data.division || '';
      status.textContent = league.value ? '' : 'Vous pouvez saisir le championnat.';
    } catch {
      if (selection === revision) status.textContent = 'Vous pouvez saisir le championnat.';
    }
  }

  name.addEventListener('input', () => {
    const search = ++revision;
    clearTimeout(timer);
    results.replaceChildren();
    status.textContent = '';
    logo.value = '';
    uploadField.hidden = false;
    if (!upload.files.length) showClubLogo('');
    const query = name.value.trim();
    if (query.length < 3) return;

    timer = setTimeout(async () => {
      try {
        const data = await lookup(form.dataset.searchUrl, {q: query});
        if (search !== revision) return;
        const clubs = data.results || [];
        status.textContent = clubs.length ? '' : 'Aucun club trouvé. Vous pouvez saisir les informations.';
        for (const club of clubs) {
          const button = document.createElement('button');
          const image = document.createElement('img');
          button.type = 'button';
          button.className = 'form-control-custom';
          image.alt = '';
          setImage(image, club.logo);
          button.append(image, [club.name, club.country].filter(Boolean).join(' · '));
          button.addEventListener('click', () => selectClub(club));
          results.append(button);
        }
      } catch {
        if (search === revision) status.textContent = 'Recherche indisponible. Vous pouvez saisir les informations.';
      }
    }, 300);
  });

  preview.addEventListener('error', () => { preview.hidden = true; });
  upload.addEventListener('change', () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const file = upload.files[0];
    previewUrl = file ? URL.createObjectURL(file) : '';
    showClubLogo(previewUrl);
  });
  flag.addEventListener('error', () => { flag.hidden = true; });
  country.addEventListener('input', updateFlag);
  updateFlag();
  showClubLogo(logo.value || preview.dataset.uploadedLogo);
})();
