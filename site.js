for (const link of document.querySelectorAll('[data-role]')) {
  link.addEventListener('click', () => { document.querySelector('#join-form select').value = link.dataset.role; });
}

document.getElementById('join-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `Name: ${f.get('name')}\nI am a: ${f.get('role')}\nCountry: ${f.get('country')}\n\nPlease add me to the first members' list.`;
  location.href = `mailto:info@hotelier.lk?subject=${encodeURIComponent('Join Hotelier Global')}&body=${encodeURIComponent(body)}`;
  document.getElementById('done').textContent = 'Your email app should now be open. Press send there to join. If nothing opened, write to info@hotelier.lk.';
});
