// Quad Cortex Preset Recommender - Main App Logic

document.addEventListener('DOMContentLoaded', () => {
  const songInput = document.getElementById('songInput');
  const searchBtn = document.getElementById('searchBtn');
  const suggestionsEl = document.getElementById('suggestions');
  const resultsSection = document.getElementById('resultsSection');
  const songInfoEl = document.getElementById('songInfo');
  const signalChainEl = document.getElementById('signalChain');
  const nodeDetailEl = document.getElementById('nodeDetail');
  const detailTitleEl = document.getElementById('detailTitle');
  const detailBodyEl = document.getElementById('detailBody');
  const closeDetailBtn = document.getElementById('closeDetail');
  const presetNotesEl = document.getElementById('presetNotes');
  const tabs = document.querySelectorAll('.tab');

  let currentPreset = null;
  let currentInstrument = 'guitar';
  let activeNodeIndex = -1;

  // Search and autocomplete
  songInput.addEventListener('input', () => {
    const query = songInput.value.trim();
    if (query.length < 2) {
      suggestionsEl.classList.remove('visible');
      return;
    }
    const results = searchPresets(query);
    if (results.length === 0) {
      suggestionsEl.classList.remove('visible');
      return;
    }
    suggestionsEl.innerHTML = results.map((p, i) => `
      <div class="suggestion-item" data-index="${i}">
        <div class="song-name">${highlight(p.song, query)} - ${highlight(p.artist, query)}</div>
        <div class="artist-name">${p.genre} &bull; ${p.year}</div>
      </div>
    `).join('');
    suggestionsEl.classList.add('visible');

    // Store search results for click handling
    suggestionsEl._results = results;
  });

  suggestionsEl.addEventListener('click', (e) => {
    const item = e.target.closest('.suggestion-item');
    if (!item) return;
    const idx = parseInt(item.dataset.index);
    const preset = suggestionsEl._results[idx];
    selectPreset(preset);
  });

  searchBtn.addEventListener('click', () => {
    const results = searchPresets(songInput.value);
    if (results.length > 0) {
      selectPreset(results[0]);
    }
  });

  songInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const results = searchPresets(songInput.value);
      if (results.length > 0) {
        selectPreset(results[0]);
      }
    }
  });

  // Close suggestions on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-section')) {
      suggestionsEl.classList.remove('visible');
    }
  });

  // Instrument tabs
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentInstrument = tab.dataset.instrument;
      activeNodeIndex = -1;
      nodeDetailEl.style.display = 'none';
      renderSignalChain();
      renderNotes();
    });
  });

  // Close detail panel
  closeDetailBtn.addEventListener('click', () => {
    nodeDetailEl.style.display = 'none';
    activeNodeIndex = -1;
    document.querySelectorAll('.node').forEach(n => n.classList.remove('active'));
  });

  function selectPreset(preset) {
    currentPreset = preset;
    currentInstrument = 'guitar';
    activeNodeIndex = -1;
    songInput.value = `${preset.song} - ${preset.artist}`;
    suggestionsEl.classList.remove('visible');

    // Reset tabs
    tabs.forEach(t => t.classList.remove('active'));
    tabs[0].classList.add('active');

    renderSongInfo();
    renderSignalChain();
    renderNotes();
    nodeDetailEl.style.display = 'none';
    resultsSection.style.display = 'block';

    // Smooth scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderSongInfo() {
    const p = currentPreset;
    songInfoEl.innerHTML = `
      <h2>${p.song}</h2>
      <div class="meta">
        <span>🎤 ${p.artist}</span>
        <span>🎵 ${p.genre}</span>
        <span>📅 ${p.year}</span>
      </div>
      <p class="tone-desc">${p.toneDescription}</p>
    `;
  }

  function renderSignalChain() {
    const chain = currentPreset[currentInstrument];
    if (!chain) return;

    signalChainEl.innerHTML = '';

    // Add input node
    const inputNode = createNodeElement({ type: 'input', name: 'Input', model: currentInstrument === 'guitar' ? 'Guitar In' : 'Bass In', icon: '🎸' }, -1, false);
    signalChainEl.appendChild(inputNode);

    chain.nodes.forEach((node, i) => {
      // Arrow
      const arrow = document.createElement('div');
      arrow.className = 'chain-arrow';
      signalChainEl.appendChild(arrow);

      // Node
      const nodeEl = createNodeElement(node, i, true);
      signalChainEl.appendChild(nodeEl);
    });

    // Arrow to output
    const outArrow = document.createElement('div');
    outArrow.className = 'chain-arrow';
    signalChainEl.appendChild(outArrow);

    // Output node
    const outputNode = createNodeElement({ type: 'output', name: 'Output', model: 'Main Out', icon: '🔊' }, -2, false);
    signalChainEl.appendChild(outputNode);
  }

  function createNodeElement(node, index, clickable) {
    const el = document.createElement('div');
    el.className = 'node';
    if (index === activeNodeIndex) el.classList.add('active');

    el.innerHTML = `
      <div class="node-icon ${node.type}">${node.icon}</div>
      <div class="node-name">${node.name}</div>
      <div class="node-model">${node.model}</div>
    `;

    if (clickable && node.params) {
      el.addEventListener('click', () => {
        activeNodeIndex = index;
        document.querySelectorAll('.node').forEach(n => n.classList.remove('active'));
        el.classList.add('active');
        showNodeDetail(node);
      });
    }

    return el;
  }

  function showNodeDetail(node) {
    detailTitleEl.textContent = `${node.name} — ${node.model}`;

    const params = node.params;
    detailBodyEl.innerHTML = '';

    Object.entries(params).forEach(([key, value]) => {
      if (typeof value === 'string') {
        // Text/toggle parameter
        const div = document.createElement('div');
        div.className = 'toggle-param';
        const isOn = value.toLowerCase() === 'on';
        const isOff = value.toLowerCase() === 'off';
        if (isOn || isOff) {
          div.innerHTML = `
            <div class="toggle-indicator ${isOn ? 'on' : 'off'}">${value}</div>
            <div class="knob-label">${key}</div>
          `;
        } else {
          div.innerHTML = `
            <div class="toggle-indicator on">${value}</div>
            <div class="knob-label">${key}</div>
          `;
        }
        detailBodyEl.appendChild(div);
      } else {
        // Numeric knob parameter
        const div = document.createElement('div');
        div.className = 'knob-group';
        const normalizedValue = Math.min(100, Math.max(0, typeof value === 'number' ? (value < 0 ? (value + 10) / 20 * 100 : value) : 50));

        div.innerHTML = `
          <div class="knob">
            ${createKnobSVG(normalizedValue, getKnobColor(node.type))}
          </div>
          <div class="knob-label">${key}</div>
          <div class="knob-label-value">${value}${typeof value === 'number' && Math.abs(value) <= 10 && key !== 'Threshold' && key !== 'Ratio' && !key.includes('Hz') ? ' dB' : ''}</div>
        `;
        detailBodyEl.appendChild(div);
      }
    });

    nodeDetailEl.style.display = 'block';
    nodeDetailEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function createKnobSVG(value, color) {
    // SVG arc knob - value 0-100
    const radius = 24;
    const cx = 32;
    const cy = 32;
    const startAngle = 135;
    const endAngle = 405;
    const range = endAngle - startAngle;
    const valueAngle = startAngle + (value / 100) * range;

    const trackPath = describeArc(cx, cy, radius, startAngle, endAngle);
    const valuePath = describeArc(cx, cy, radius, startAngle, valueAngle);

    const trackLen = arcLength(radius, startAngle, endAngle);
    const valueLen = arcLength(radius, startAngle, valueAngle);

    return `
      <svg viewBox="0 0 64 64">
        <path d="${trackPath}" class="knob-track" stroke-dasharray="${trackLen}" stroke-dashoffset="0" />
        <path d="${valuePath}" class="knob-value" stroke="${color}" stroke-dasharray="${valueLen}" stroke-dashoffset="0" />
        <text x="${cx}" y="${cy}" class="knob-text">${Math.round(value)}</text>
      </svg>
    `;
  }

  function describeArc(cx, cy, r, startAngle, endAngle) {
    const start = polarToCartesian(cx, cy, r, endAngle);
    const end = polarToCartesian(cx, cy, r, startAngle);
    const largeArc = endAngle - startAngle > 180 ? 1 : 0;
    return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
  }

  function polarToCartesian(cx, cy, r, angleDeg) {
    const rad = (angleDeg - 90) * Math.PI / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad)
    };
  }

  function arcLength(r, startAngle, endAngle) {
    return (Math.abs(endAngle - startAngle) / 360) * 2 * Math.PI * r;
  }

  function getKnobColor(type) {
    const colors = {
      gate: '#ce93d8',
      compressor: '#ffd54f',
      drive: '#ef5350',
      amp: '#ff9800',
      cab: '#42a5f5',
      eq: '#26c6da',
      mod: '#ab47bc',
      delay: '#80cbc4',
      reverb: '#7986cb',
      wah: '#cddc39',
      chorus: '#4fc3f7',
      flanger: '#f48fb1',
      phaser: '#a5d6a7',
      tremolo: '#ffab91',
      octave: '#b39ddb',
      pitch: '#80cbc4'
    };
    return colors[type] || '#0070ff';
  }

  function renderNotes() {
    const chain = currentPreset[currentInstrument];
    if (!chain || !chain.notes) return;

    presetNotesEl.innerHTML = `
      <h4>Tone Tips & Notes</h4>
      <ul>
        ${chain.notes.map(n => `<li>${n}</li>`).join('')}
      </ul>
    `;
  }

  function highlight(text, query) {
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return text;
    return text.slice(0, idx) + '<strong>' + text.slice(idx, idx + query.length) + '</strong>' + text.slice(idx + query.length);
  }
});
