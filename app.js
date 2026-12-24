// =====================================================
// 1. CONFIGURATION
// =====================================================
const API_URL = 'PASTE_YOUR_APPS_SCRIPT_EXEC_URL_HERE'; // ends with /exec
const MEETING_TITLE = 'NMCP Office Retreat';
const MEETING_VENUE = 'John Obey';

// =====================================================
// 2. 70 INVITEES — STARTS WITH "Ishaka Sheriff"
//    Replace remaining 69 names with your real list.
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

// =====================================================
// 3. DOM REFERENCES
// =====================================================
const qrBox         = document.getElementById('qrBox');
const inviteeSelect = document.getElementById('inviteeSelect');
const inviteeNameEl = document.getElementById('inviteeName');
const checkInBtn    = document.getElementById('checkInBtn');
const checkInStatus = document.getElementById('checkInStatus');

let currentInvitee = INVITEES[0];

// =====================================================
// 4. INITIALIZE INVITEE DROPDOWN (70 entries)
// =====================================================
INVITEES.forEach((name, i) => {
  const opt = document.createElement('option');
  opt.value = name;
  opt.textContent = `${String(i + 1).padStart(2, '0')} · ${name}`;
  inviteeSelect.appendChild(opt);
});
inviteeSelect.value = INVITEES[0];

// =====================================================
// 5. BUILD PERSONAL INVITATION URL FOR QR CODE
//    Scanning opens: currentPageURL?invitee=Ishaka%20Sheriff
// =====================================================
function getInviteeFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get('invitee');
}

function buildInviteeURL(name) {
  const base = window.location.origin + window.location.pathname;
  return `${base}?invitee=${encodeURIComponent(name)}`;
}

// =====================================================
// 6. RENDER QR CODE
// =====================================================
function renderQR(name) {
  qrBox.innerHTML = '';
  if (typeof QRCode !== 'undefined') {
    new QRCode(qrBox, {
      text: buildInviteeURL(name),
      width: 108,
      height: 108,
      colorDark: '#0f2b4c',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M
    });
  } else {
    // Fallback if CDN blocked
    qrBox.textContent = 'QR unavailable';
  }
}

// =====================================================
// 7. APPLY INVITEE TO PAGE
// =====================================================
function applyInvitee(name) {
  currentInvitee = name;
  inviteeNameEl.textContent = name;
  inviteeSelect.value = name;
  checkInStatus.textContent = '';
  checkInStatus.className = 'checkin-status';
  checkInBtn.disabled = false;
  renderQR(name);
}

// =====================================================
// 8. CHECK-IN SUBMISSION TO GOOGLE SHEET
//    Matches Digital Attendance Code.gs expectations:
//    first_name, last_name, email, phone, organization,
//    meeting_title, meeting_venue
// =====================================================
async function submitCheckIn() {
  const fullName = currentInvitee.trim();
  const parts = fullName.split(/\s+/);
  const firstName = parts[0] || '';
  const lastName  = parts.slice(1).join(' ') || '';

  const payload = {
    timestamp: new Date().toISOString(),
    first_name: firstName,
    last_name: lastName,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase().replace(/\s+/g,'')}@noreply.local`,
    phone: 'INVITE-QR',
    organization: 'NMCP-MoH',
    meeting_title: MEETING_TITLE,
    meeting_venue: MEETING_VENUE
  };

  checkInBtn.disabled = true;
  checkInStatus.textContent = 'Confirming...';
  checkInStatus.className = 'checkin-status';

  try {
    await fetch(API_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(payload)
    });
    checkInStatus.textContent = '✓ Attendance confirmed for ' + fullName;
    checkInStatus.className = 'checkin-status ok';
  } catch (err) {
    console.error(err);
    checkInStatus.textContent = 'Submission failed. Try again.';
    checkInStatus.className = 'checkin-status err';
    checkInBtn.disabled = false;
  }
}

// =====================================================
// 9. EVENTS
// =====================================================
inviteeSelect.addEventListener('change', () => {
  applyInvitee(inviteeSelect.value);
});

checkInBtn.addEventListener('click', submitCheckIn);

// =====================================================
// 10. BOOT: URL ?invitee=... OR default Ishaka Sheriff
// =====================================================
const urlInvitee = getInviteeFromURL();
const initialName = (urlInvitee && INVITEES.includes(urlInvitee))
  ? urlInvitee
  : INVITEES[0];

applyInvitee(initialName);
