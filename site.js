const questions = {
  'Front office': ['How do you brief a new team before a full-house weekend?', 'What do you offer when a guest arrives early and no room is ready?', 'How do you hand over a difficult shift?'],
  'Housekeeping': ['What linen par level works for a 20-room property?', 'How do you train room attendants on a new checklist?', 'How do you plan rooms on a high check-out day?'],
  'Kitchen': ['How do you cut buffet waste without cutting choice?', 'What makes an allergy card that servers really use?', 'How do you keep food cost steady when prices move?'],
  'Careers': ['What should you ask before moving to a resort job?', 'How do you go from supervisor to department head?', 'What do hotels look for in a first interview?']
};
const tabs = document.getElementById('tabs');
const list = document.getElementById('questions');
function show(name) {
  for (const b of tabs.children) b.setAttribute('aria-pressed', b.textContent === name);
  list.replaceChildren(...questions[name].map(q => Object.assign(document.createElement('li'), { textContent: q })));
}
for (const name of Object.keys(questions)) {
  const b = Object.assign(document.createElement('button'), { type: 'button', textContent: name });
  b.onclick = () => show(name);
  tabs.append(b);
}
show('Front office');

document.getElementById('join-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `Name: ${f.get('name')}\nI am a: ${f.get('role')}\nCountry: ${f.get('country')}\n\nPlease add me to the first members' list.`;
  location.href = `mailto:info@hotelier.lk?subject=${encodeURIComponent('Join Hotelier Global')}&body=${encodeURIComponent(body)}`;
  document.getElementById('done').textContent = 'Your email app should now be open. Press send there to join. If nothing opened, write to info@hotelier.lk.';
});
