/**
 * SovereignGrid 2045 — Core Application Engine
 * Digital Public Infrastructure (DPI), Verifiable Trust,
 * High-Scale Payments (AetherRail), and AI-Resilient Cybersecurity.
 */

// Global Application State
const state = {
  theme: localStorage.getItem('sgrid_theme') || 'light',
  audioEnabled: false,
  activeTab: 'overview',
  underAttack: false,
  tps: 420000,
  tpsHistory: [380000, 395000, 410000, 420000, 415000, 425000, 420000],
  walletBalance: 12450.80,
  
  // Preloaded Citizens in DPI Registry
  citizens: [
    { did: 'did:sgrid:2045:c_892F1A', name: 'Dr. Aris Thorne', region: 'IN-South (Bengaluru)', trustScore: 99.8, status: 'Verified', type: 'Human (Biological)' },
    { did: 'did:sgrid:2045:c_774C3B', name: 'Mira Chen-Vance', region: 'IN-North (New Delhi)', trustScore: 99.4, status: 'Verified', type: 'Human (Biological)' },
    { did: 'did:sgrid:2045:c_551E9D', name: 'Kaelen Rao', region: 'IN-West (Mumbai)', trustScore: 98.9, status: 'Verified', type: 'Human (Biological)' },
    { did: 'did:sgrid:2045:c_339A84', name: 'Autonomous Sentinel Unit #09', region: 'Orbital Constellation', trustScore: 99.9, status: 'AI-Sovereign Node', type: 'Sanctioned Agent' },
    { did: 'did:sgrid:2045:c_102D77', name: 'Zara Al-Mansoor', region: 'IN-East (Kolkata)', trustScore: 99.1, status: 'Verified', type: 'Human (Biological)' }
  ],

  // Sovereign Cloud Nodes
  nodes: [
    { id: 'node-orbit-1', name: 'Orbital Constellation Alpha', tier: 'Orbital (LEO)', latency: '1.2 ms', entropy: '99.9%', status: 'Healthy', airGapped: false },
    { id: 'node-in-north', name: 'New Delhi National Core', tier: 'Terrestrial Micro-Grid', latency: '0.4 ms', entropy: '99.4%', status: 'Healthy', airGapped: false },
    { id: 'node-in-south', name: 'Bengaluru Synaptic Vault', tier: 'Terrestrial Micro-Grid', latency: '0.3 ms', entropy: '99.8%', status: 'Healthy', airGapped: false },
    { id: 'node-in-west', name: 'Mumbai Financial Rail', tier: 'Terrestrial Micro-Grid', latency: '0.5 ms', entropy: '99.2%', status: 'Healthy', airGapped: false },
    { id: 'node-subsea-1', name: 'Andaman Deep Ocean Vault', tier: 'Subsea Geothermal', latency: '2.1 ms', entropy: '100.0%', status: 'Healthy', airGapped: false }
  ],

  // Cybersecurity Firewall Rules
  firewallRules: [
    { id: 'FW-801', target: 'Synthetic Swarm Proxy 194.22.8.0/24', action: 'Quarantined', threatLevel: 'Critical', hits: 48910 },
    { id: 'FW-802', target: 'Deepfake Cognitive Injection Filter', action: 'Active Inspection', threatLevel: 'High', hits: 12400 },
    { id: 'FW-803', target: 'Unauthorized Quantum Key Exchange', action: 'Drop & Alert', threatLevel: 'Critical', hits: 890 },
    { id: 'FW-804', target: 'Autonomous Bot-Burst Rate Limiter', action: 'Throttled (500k/s)', threatLevel: 'Medium', hits: 312000 }
  ]
};

/* -------------------------------------------------------------
   Web Audio API Synthesis (Sci-Fi procedural chimes & alerts)
------------------------------------------------------------- */
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

function playSound(type) {
  if (!state.audioEnabled) return;
  initAudio();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  if (type === 'click') {
    osc.frequency.setValueAtTime(600, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.start(now);
    osc.stop(now + 0.05);
  } else if (type === 'success') {
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.2); // G5
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.start(now);
    osc.stop(now + 0.35);
  } else if (type === 'danger') {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.setValueAtTime(260, now + 0.15);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.start(now);
    osc.stop(now + 0.35);
  } else if (type === 'scan') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.linearRampToValueAtTime(880, now + 0.25);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.start(now);
    osc.stop(now + 0.3);
  }
}

function toggleAudio() {
  state.audioEnabled = !state.audioEnabled;
  if (state.audioEnabled) {
    initAudio();
    playSound('success');
  }
  const btn = document.getElementById('audioToggleBtn');
  btn.innerHTML = state.audioEnabled ? '<span>🔊</span> Sound: ON' : '<span>🔇</span> Sound: OFF';
}

/* -------------------------------------------------------------
   Theme Management (Light default with Dark support)
------------------------------------------------------------- */
function initTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  updateThemeButton();
}

function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('sgrid_theme', state.theme);
  document.documentElement.setAttribute('data-theme', state.theme);
  updateThemeButton();
  playSound('click');
}

function updateThemeButton() {
  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.innerHTML = state.theme === 'light' ? '<span>🌙</span> Dark' : '<span>☀️</span> Light';
  }
}

/* -------------------------------------------------------------
   Tab Navigation
------------------------------------------------------------- */
function switchTab(tabId) {
  state.activeTab = tabId;
  playSound('click');

  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));

  const activeBtn = document.querySelector(`[data-tab="${tabId}"]`);
  if (activeBtn) activeBtn.classList.add('active');

  const activePanel = document.getElementById(`panel-${tabId}`);
  if (activePanel) activePanel.classList.add('active');
}

/* -------------------------------------------------------------
   DPI & Ghost-ID Module (Verifiable Trust Layer)
------------------------------------------------------------- */
let isScanning = false;

function renderCitizensTable(filterText = '') {
  const tbody = document.getElementById('citizenTableBody');
  if (!tbody) return;

  const filtered = state.citizens.filter(c => 
    c.name.toLowerCase().includes(filterText.toLowerCase()) ||
    c.did.toLowerCase().includes(filterText.toLowerCase()) ||
    c.region.toLowerCase().includes(filterText.toLowerCase())
  );

  tbody.innerHTML = '';
  filtered.forEach(c => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${c.name}</strong></td>
      <td><code style="font-size:12px; color:var(--primary);">${c.did}</code></td>
      <td>${c.region}</td>
      <td><span class="badge ${c.status === 'Verified' ? 'success' : 'primary'}">${c.status}</span></td>
      <td>${c.trustScore}%</td>
      <td>
        <button class="btn btn-secondary btn-sm" onclick="selectCitizenForScan('${c.did}')">Inspect DID</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function selectCitizenForScan(did) {
  const c = state.citizens.find(item => item.did === did);
  if (!c) return;
  document.getElementById('scanCitizenName').value = c.name;
  switchTab('dpi');
  playSound('click');
}

function runIdentityScan(mode) {
  if (isScanning) return;
  isScanning = true;
  playSound('scan');

  const reticle = document.getElementById('scanReticle');
  const title = document.getElementById('scanResultTitle');
  const desc = document.getElementById('scanResultDesc');
  const output = document.getElementById('credentialJsonOutput');
  const nameInput = document.getElementById('scanCitizenName').value || 'Citizen Candidate';

  reticle.className = 'reticle-circle scanning';
  title.textContent = 'ANALYZING NEURAL & BIOMETRIC TEMPLATE...';
  desc.textContent = 'Computing zero-knowledge biological micro-pulse and quantum lattice proofs...';
  output.textContent = '// Establishing zero-knowledge quantum channel...\n// Handshake with National Trust Anchor in progress...';

  setTimeout(() => {
    isScanning = false;
    if (mode === 'human') {
      reticle.className = 'reticle-circle success';
      title.textContent = '✔ VERIFIED LIVING CITIZEN (HUMAN)';
      title.style.color = 'var(--success)';
      desc.textContent = `Zero-knowledge attestation confirmed for ${nameInput}. 0.00% synthetic anomaly detected.`;
      playSound('success');

      const did = 'did:sgrid:2045:c_' + Math.random().toString(36).substring(2, 8).toUpperCase();
      const vc = {
        "@context": ["https://www.w3.org/2018/credentials/v1", "https://sgrid2045.org/trust/v1"],
        "id": "urn:uuid:" + crypto.randomUUID(),
        "type": ["VerifiableCredential", "SovereignCitizenTrustCredential"],
        "issuer": "did:sgrid:2045:authority:national-dpi-core",
        "issuanceDate": new Date().toISOString(),
        "credentialSubject": {
          "id": did,
          "name": nameInput,
          "livenessVerified": true,
          "biologicalPulse": "Confirmed (Normal human synaptic cadence)",
          "syntheticAnomalyScore": 0.0002,
          "civicEntitlements": ["Universal Civic Voting", "AetherRail Instant Payments", "National Sovereign Cloud Vault"]
        },
        "proof": {
          "type": "PostQuantumDilithium5",
          "created": new Date().toISOString(),
          "verificationMethod": "did:sgrid:2045:authority#key-1",
          "proofValue": "zk-SNARK-0x" + Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join('')
        }
      };

      output.textContent = JSON.stringify(vc, null, 2);
      logEvent('overviewLog', 'success', `Ghost-ID issued for ${nameInput} (${did})`);
    } else {
      reticle.className = 'reticle-circle danger';
      title.textContent = '⛔ ROGUE SYNTHETIC DEEPFAKE DETECTED';
      title.style.color = 'var(--danger)';
      desc.textContent = 'CRITICAL: Micro-flicker latency variance is 0.0001ms (Mechanical clock). Generative AI bot quarantined.';
      playSound('danger');

      const rogueAlert = {
        "securityAlert": "SGRID-AI-IMPOSTOR-403",
        "targetAttempt": nameInput,
        "classification": "Autonomous Deepfake Cognitive Clone",
        "timestamp": new Date().toISOString(),
        "detectionDetails": {
          "biologicalMicroPulse": "ABSENT",
          "synapticFlickerRate": "Mechanical Synthetic",
          "originProxy": "Adversarial Cluster (Quarantined)"
        },
        "mitigationAction": "Credentials revoked. Node isolated in Sentinel Honeypot."
      };

      output.textContent = JSON.stringify(rogueAlert, null, 2);
      logEvent('overviewLog', 'danger', `[INTERCEPT] Synthetic clone breach attempt blocked on DPI gateway.`);
      logEvent('sentinelLog', 'danger', `[QUARANTINE] Rogue AI bot quarantined: ${nameInput}`);
    }
  }, 2000);
}

function handleNewCitizenSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('newCitizenName').value.trim();
  const region = document.getElementById('newCitizenRegion').value;
  const bioType = document.getElementById('newCitizenBio').value;

  if (!name) return;

  const newCitizen = {
    did: 'did:sgrid:2045:c_' + Math.random().toString(36).substring(2, 8).toUpperCase(),
    name: name,
    region: region,
    trustScore: 99.5,
    status: 'Verified',
    type: bioType
  };

  state.citizens.unshift(newCitizen);
  renderCitizensTable();
  playSound('success');
  alert(`✅ Citizen Credential minted successfully!\nDID: ${newCitizen.did}`);
  e.target.reset();
}

function downloadVerifiableCredential() {
  const content = document.getElementById('credentialJsonOutput').textContent;
  const blob = new Blob([content], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `sgrid-credential-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  playSound('click');
}

/* -------------------------------------------------------------
   AetherRail High-Scale Payments Module
------------------------------------------------------------- */
function handlePaymentSubmit(e) {
  e.preventDefault();
  const recipient = document.getElementById('payRecipient').value.trim();
  const amount = parseFloat(document.getElementById('payAmount').value);
  const purpose = document.getElementById('payPurpose').value;

  if (amount <= 0 || isNaN(amount)) {
    alert('Please enter a valid payment amount.');
    return;
  }

  if (amount > state.walletBalance) {
    alert('Insufficient Sovereign Credits.');
    return;
  }

  state.walletBalance -= amount;
  document.getElementById('walletBalanceDisplay').textContent = state.walletBalance.toFixed(2) + ' SC';

  const txId = '0x' + Array.from({length: 16}, () => Math.floor(Math.random()*16).toString(16)).join('');
  const time = new Date().toTimeString().slice(0, 8);

  const receipt = `[${time}] Instant Settlement: ${amount.toFixed(4)} SC -> ${recipient} (${purpose}) | TxHash: ${txId} | Finality: 0.004ms`;
  logEvent('paymentsLog', 'success', receipt);
  playSound('success');

  alert(`✅ Payment settled in 0.004 ms!\nTxID: ${txId}\nAmount: ${amount.toFixed(4)} SC\nRecipient: ${recipient}`);
  e.target.reset();
}

function updateTpsSlider(val) {
  state.tps = parseInt(val);
  document.getElementById('tpsValueDisplay').textContent = state.tps.toLocaleString() + ' tx/s';
  document.getElementById('kpiTps').textContent = (state.tps / 1000).toFixed(1) + 'K';
}

function triggerM2MBurst() {
  playSound('click');
  const categories = [
    'Autonomous Drone Corridor Fee',
    'Geothermal Battery Micro-Trading',
    'Hospital Oxygen Rail Clearance',
    'Orbital Laser Telemetry Bandwidth',
    'EV Inductive Fast-Charge Settlement'
  ];
  for (let i = 0; i < 3; i++) {
    const cat = categories[Math.floor(Math.random() * categories.length)];
    const amt = (Math.random() * 0.05).toFixed(5);
    const id = 'did:sgrid:2045:node-' + Math.floor(Math.random() * 900 + 100);
    logEvent('paymentsLog', 'info', `[M2M-BURST] Sub-cent settlement of ${amt} SC routed to ${id} (${cat})`);
  }
}

/* -------------------------------------------------------------
   AI Cybersecurity & Sentinel-IX Module
------------------------------------------------------------- */
function renderFirewallTable() {
  const tbody = document.getElementById('firewallTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';

  state.firewallRules.forEach(rule => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${rule.id}</strong></td>
      <td><code>${rule.target}</code></td>
      <td><span class="badge ${rule.action === 'Quarantined' ? 'danger' : (rule.action === 'Active Inspection' ? 'primary' : 'warning')}">${rule.action}</span></td>
      <td><span class="badge ${rule.threatLevel === 'Critical' ? 'danger' : 'warning'}">${rule.threatLevel}</span></td>
      <td>${rule.hits.toLocaleString()}</td>
      <td>
        <button class="btn btn-secondary btn-sm" onclick="removeFirewallRule('${rule.id}')">Dismiss</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function removeFirewallRule(id) {
  state.firewallRules = state.firewallRules.filter(r => r.id !== id);
  renderFirewallTable();
  playSound('click');
}

function addCustomFirewallRule(e) {
  e.preventDefault();
  const target = document.getElementById('newRuleTarget').value.trim();
  const action = document.getElementById('newRuleAction').value;
  const threat = document.getElementById('newRuleThreat').value;

  if (!target) return;

  const newRule = {
    id: 'FW-' + Math.floor(Math.random() * 900 + 100),
    target: target,
    action: action,
    threatLevel: threat,
    hits: 0
  };

  state.firewallRules.unshift(newRule);
  renderFirewallTable();
  playSound('success');
  e.target.reset();
}

function triggerSimulatedAttack() {
  state.underAttack = true;
  playSound('danger');

  document.getElementById('incidentAlert').style.display = 'flex';
  document.getElementById('statusBadgeText').textContent = 'DEFENSE ENGAGED // LEVEL-5 ATTACK';
  document.getElementById('statusBadge').style.borderColor = 'var(--danger-border)';
  document.getElementById('statusBadge').style.background = 'var(--danger-light)';
  document.getElementById('statusBadge').style.color = 'var(--danger)';

  logEvent('overviewLog', 'danger', 'CRITICAL: Level-5 synthetic bot swarm detected across 12 sectors.');
  logEvent('sentinelLog', 'danger', 'INTRUSION: 840,000 rogue quantum decryption attempts inbound.');

  const kpiAttacks = document.getElementById('kpiAttacks');
  kpiAttacks.textContent = (parseInt(kpiAttacks.textContent.replace(',', '')) + 2410).toLocaleString();
}

function resolveIncident() {
  state.underAttack = false;
  playSound('success');

  document.getElementById('incidentAlert').style.display = 'none';
  document.getElementById('statusBadgeText').textContent = 'SOVEREIGN MESH ONLINE';
  document.getElementById('statusBadge').style.borderColor = 'var(--success-border)';
  document.getElementById('statusBadge').style.background = 'var(--success-light)';
  document.getElementById('statusBadge').style.color = 'var(--success)';

  logEvent('overviewLog', 'success', 'Threat neutralized. Counter-Sentinels completed lattice rotation.');
  logEvent('sentinelLog', 'success', 'All rogue bot signatures incinerated. Network air-gap integrity: 100%.');
}

function runKeyRotation() {
  playSound('click');
  const bar = document.getElementById('keyRotationProgress');
  bar.style.width = '0%';
  let progress = 0;
  const interval = setInterval(() => {
    progress += 25;
    bar.style.width = progress + '%';
    if (progress >= 100) {
      clearInterval(interval);
      playSound('success');
      logEvent('sentinelLog', 'success', `[CRYPTO] 4096-bit Kyber post-quantum lattice keys rotated successfully.`);
      document.getElementById('keyRotationTimestamp').textContent = 'Last rotated: Just now';
    }
  }, 200);
}

/* -------------------------------------------------------------
   Sovereign Cloud & Nodes Manager
------------------------------------------------------------- */
function renderNodesList() {
  const container = document.getElementById('nodesListContainer');
  if (!container) return;
  container.innerHTML = '';

  state.nodes.forEach(n => {
    const card = document.createElement('div');
    card.style.cssText = 'background:var(--bg-surface-alt); border:1px solid var(--border-subtle); padding:14px; border-radius:var(--radius-md); display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;';
    card.innerHTML = `
      <div>
        <div style="font-weight:700; font-size:14px;">${n.name}</div>
        <div style="font-size:12px; color:var(--text-muted);">${n.tier} · Latency: ${n.latency} · Entropy: ${n.entropy}</div>
      </div>
      <div style="display:flex; align-items:center; gap:10px;">
        <span class="badge ${n.airGapped ? 'warning' : 'success'}">${n.airGapped ? 'Air-Gapped' : 'Online'}</span>
        <button class="btn btn-secondary btn-sm" onclick="toggleAirGap('${n.id}')">
          ${n.airGapped ? 'Re-Connect' : 'Air-Gap Node'}
        </button>
      </div>
    `;
    container.appendChild(card);
  });
}

function toggleAirGap(id) {
  const node = state.nodes.find(n => n.id === id);
  if (!node) return;
  node.airGapped = !node.airGapped;
  renderNodesList();
  playSound('click');
  logEvent('overviewLog', 'warn', `[TOPOLOGY] ${node.name} air-gap status changed to: ${node.airGapped ? 'ISOLATED' : 'RECONNECTED'}`);
}

/* -------------------------------------------------------------
   Logging Utilities
------------------------------------------------------------- */
function logEvent(elementId, type, msg) {
  const container = document.getElementById(elementId);
  if (!container) return;
  const time = new Date().toTimeString().slice(0, 8);
  const div = document.createElement('div');
  div.className = `stream-item ${type}`;
  div.innerHTML = `<span class="stream-time">[${time}]</span> <span>${msg}</span>`;
  container.prepend(div);
  if (container.children.length > 50) container.removeChild(container.lastChild);
}

/* -------------------------------------------------------------
   Canvas Animations: Topology & TPS Curve
------------------------------------------------------------- */
function initTopologyCanvas() {
  const canvas = document.getElementById('topologyCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = 260;
  }
  resize();
  window.addEventListener('resize', resize);

  const canvasNodes = [
    { label: 'Orbital Constellation Alpha', x: 0.25, y: 0.22, color: '#7c3aed' },
    { label: 'Orbital Constellation Beta', x: 0.75, y: 0.20, color: '#7c3aed' },
    { label: 'New Delhi National Core', x: 0.35, y: 0.58, color: '#2563eb' },
    { label: 'Mumbai Financial Rail', x: 0.50, y: 0.62, color: '#2563eb' },
    { label: 'Bengaluru Synaptic Vault', x: 0.65, y: 0.60, color: '#2563eb' },
    { label: 'Andaman Deep Ocean Vault', x: 0.50, y: 0.88, color: '#0284c7' }
  ];

  let frame = 0;
  function animate() {
    frame += 0.02;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Beams
    for (let i = 0; i < canvasNodes.length; i++) {
      for (let j = i + 1; j < canvasNodes.length; j++) {
        const n1 = canvasNodes[i];
        const n2 = canvasNodes[j];
        const x1 = n1.x * canvas.width;
        const y1 = n1.y * canvas.height;
        const x2 = n2.x * canvas.width;
        const y2 = n2.y * canvas.height;

        ctx.strokeStyle = state.underAttack ? 'rgba(220, 38, 38, 0.25)' : 'rgba(37, 99, 235, 0.12)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Data Pulse Packet
        const progress = (frame * 0.5 + i * 0.4 + j * 0.2) % 1;
        const px = x1 + (x2 - x1) * progress;
        const py = y1 + (y2 - y1) * progress;
        ctx.fillStyle = state.underAttack ? '#dc2626' : '#2563eb';
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Nodes
    canvasNodes.forEach((n, idx) => {
      const nx = n.x * canvas.width;
      const ny = n.y * canvas.height;
      const col = state.underAttack ? '#dc2626' : n.color;

      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(nx, ny, 6, 0, Math.PI * 2);
      ctx.fill();

      // Outer Pulse
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(nx, ny, 8 + Math.sin(frame * 3 + idx) * 3, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = state.theme === 'light' ? '#334155' : '#cbd5e1';
      ctx.font = '11px Inter, sans-serif';
      ctx.fillText(n.label, nx - 30, ny + 18);
    });

    requestAnimationFrame(animate);
  }
  animate();
}

/* -------------------------------------------------------------
   Application Bootstrap
------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderCitizensTable();
  renderFirewallTable();
  renderNodesList();
  initTopologyCanvas();

  // Search filter listener
  const searchInput = document.getElementById('citizenSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => renderCitizensTable(e.target.value));
  }

  // Pre-seed logs
  logEvent('overviewLog', 'info', 'SovereignGrid 2045 Kernel initialized in Light Mode.');
  logEvent('overviewLog', 'success', 'Zero-Knowledge Identity Vault synced with 1.418B citizens.');
  logEvent('overviewLog', 'info', 'AetherRail operational at 420K tx/s with post-quantum finality.');

  logEvent('paymentsLog', 'info', '[PAY-001] Autonomous delivery drone renewed corridor pass for 0.002 SC.');
  logEvent('paymentsLog', 'success', '[PAY-002] EV inductive grid auto-settled 18.4 kWh power transfer.');

  logEvent('sentinelLog', 'info', 'Sentinel-IX AI defenses running continuous quantum lattice verification.');
});

