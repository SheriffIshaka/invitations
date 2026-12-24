// =====================================================
// 1. 70 INVITEES — STARTS WITH "Ishaka Sheriff"
// =====================================================
const INVITEES = [
  "Ishaka Sheriff",
  "Dr. Abdul Mac Falama",
  "Mr. Philip Brewah",
  "Mr. John Seppeh",
  "Mr. Stanley Kenneth Ansumana",
  "Mariama Bangura",
  // --- Replace the remaining placeholders below with your actual invitees ---
  "Invitee 07", "Invitee 08", "Invitee 09", "Invitee 10",
  "Invitee 11", "Invitee 12", "Invitee 13", "Invitee 14", "Invitee 15",
  "Invitee 16", "Invitee 17", "Invitee 18", "Invitee 19", "Invitee 20",
  "Invitee 21", "Invitee 22", "Invitee 23", "Invitee 24", "Invitee 25",
  "Invitee 26", "Invitee 27", "Invitee 28", "Invitee 29", "Invitee 30",
  "Invitee 31", "Invitee 32", "Invitee 33", "Invitee 34", "Invitee 35",
  "Invitee 36", "Invitee 37", "Invitee 38", "Invitee 39", "Invitee 40",
  "Invitee 41", "Invitee 42", "Invitee 43", "Invitee 44", "Invitee 45",
  "Invitee 46", "Invitee 47", "Invitee 48", "Invitee 49", "Invitee 50",
  "Invitee 51", "Invitee 52", "Invitee 53", "Invitee 54", "Invitee 55",
  "Invitee 56", "Invitee 57", "Invitee 58", "Invitee 59", "Invitee 60",
  "Invitee 61", "Invitee 62", "Invitee 63", "Invitee 64", "Invitee 65",
  "Invitee 66", "Invitee 67", "Invitee 68", "Invitee 69", "Invitee 70"
];

const qrBox = document.getElementById('qrBox');
const inviteeNameEl = document.getElementById('inviteeName');
const inviteeSelect = document.getElementById('inviteeSelect');

function getInviteeFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get('invitee');
}

function buildInviteeURL(name) {
  const inviteURL = new URL('index.html', window.location.href);
  inviteURL.searchParams.set('invitee', name);
  return inviteURL.toString();
}

function renderQR(name) {
  qrBox.innerHTML = '';
  if (typeof QRCode !== 'undefined') {
    new QRCode(qrBox, {
      text: buildInviteeURL(name),
      width: 180,
      height: 180,
      colorDark: '#0f2b4c',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M
    });
  } else {
    qrBox.textContent = 'QR unavailable';
  }
}

function applyInvitee(name) {
  inviteeNameEl.textContent = name;
  renderQR(name);
}

if (inviteeSelect) {
  INVITEES.forEach((name, i) => {
    const option = document.createElement('option');
    option.value = name;
    option.textContent = `${String(i + 1).padStart(2, '0')} · ${name}`;
    inviteeSelect.appendChild(option);
  });
  inviteeSelect.addEventListener('change', () => applyInvitee(inviteeSelect.value));
}

const urlInvitee = getInviteeFromURL();
const initialName = (urlInvitee && INVITEES.includes(urlInvitee))
  ? urlInvitee
  : INVITEES[0];

if (inviteeSelect) inviteeSelect.value = initialName;
applyInvitee(initialName);
