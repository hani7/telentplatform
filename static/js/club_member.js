(() => {
  const form = document.getElementById('club-profile-form');
  if (form) window.initSearchableDropdowns(form);
  const choice = document.getElementById('id_function_choice');
  const other = document.getElementById('club-function-other');
  if (choice && other) {
    const update = () => {
      other.hidden = choice.value !== 'other';
      other.querySelector('input').required = !other.hidden;
    };
    choice.addEventListener('change', update);
    update();
  }

  const link = document.getElementById('club-invite-url');
  if (!link) return;
  const status = document.getElementById('club-share-status');

  async function copyLink(forMessenger = false) {
    try {
      await navigator.clipboard.writeText(link.value);
      status.textContent = forMessenger ? 'Lien copié. Collez-le dans votre conversation Messenger.' : 'Lien copié.';
    } catch {
      link.select();
      status.textContent = 'Copiez le lien sélectionné.';
    }
  }

  document.getElementById('club-copy-invite').addEventListener('click', () => copyLink());
  document.getElementById('club-messenger').addEventListener('click', () => copyLink(true));
})();
