// ============================================================
//  PlantIA – script.js
//  Identificación con Claude Vision + cuidados locales/Wikipedia
// ============================================================

const CUIDADOS_LOCAL = {
  'cactus':      { riego: 'Cada 10-15 días en verano, cada 25-30 en invierno. Dejar secar completamente el sustrato entre riegos.', luz: 'Sol directo o luz muy brillante (mínimo 4-6h de sol)', suelo: 'Sustrato especial para cactus con arena gruesa o perlita (70% drenante)', temperatura: '15-35°C', humedad: 'Muy baja. No rociar.', fertilizacion: 'Fertilizante para cactus diluido 2 veces en verano', toxicidad: 'No tóxico (espinas pueden causar heridas)', floracion: 'Primavera-verano según especie', plagas: 'Cochinilla algodonosa, araña roja', diasV: 14, diasI: 28 },
  'aloe':        { riego: 'Cada 10-14 días en verano, cada 20-25 en invierno. Regar profundo y dejar secar.', luz: 'Luz brillante o sol directo moderado (evitar sol del mediodía)', suelo: 'Sustrato para cactus o universal con 30% perlita', temperatura: '18-28°C', humedad: 'Baja. Tolera sequedad ambiental.', fertilizacion: 'Fertilizante líquido diluido una vez al mes en primavera-verano', toxicidad: 'Gel no tóxico para humanos. Tóxico para perros y gatos.', floracion: 'Invierno-primavera', plagas: 'Cochinilla, mosca del sustrato', diasV: 12, diasI: 22 },
  'echeveria':   { riego: 'Cada 7-10 días en verano, cada 14-20 en invierno. Riego en la base, no mojar hojas.', luz: 'Luz brillante directa (4-5h de sol)', suelo: 'Mezcla cactus + perlita al 50%', temperatura: '10-26°C', humedad: 'Muy baja.', fertilizacion: 'Fertilizante suculentas diluido a la mitad, una vez al mes en verano', toxicidad: 'No tóxico', floracion: 'Primavera', plagas: 'Cochinilla, pudrición por exceso de agua', diasV: 9, diasI: 17 },
  'suculenta':   { riego: 'Cada 7-10 días en verano, cada 14-21 en invierno. Dejar secar completamente entre riegos.', luz: 'Luz brillante directa o semidirecta', suelo: 'Sustrato para cactus con mucha perlita', temperatura: '10-28°C', humedad: 'Baja.', fertilizacion: 'Fertilizante suculentas diluido, una vez al mes en verano', toxicidad: 'Varía por especie', floracion: 'Variable', plagas: 'Cochinilla, pudrición radicular', diasV: 9, diasI: 18 },
  'monstera':    { riego: 'Cada 7-10 días. Mantener sustrato ligeramente húmedo pero nunca encharcado.', luz: 'Luz brillante indirecta (evitar sol directo)', suelo: 'Sustrato universal con perlita y corteza de pino', temperatura: '18-27°C (no menos de 12°C)', humedad: 'Alta (60-80%). Pulverizar hojas o usar humidificador.', fertilizacion: 'Fertilizante líquido cada 2 semanas en primavera-verano', toxicidad: 'Tóxica para mascotas y puede irritar piel humana', floracion: 'Rara en interior', plagas: 'Araña roja, trips, cochinilla', diasV: 8, diasI: 14 },
  'pothos':      { riego: 'Cada 7-10 días. Dejar que los 2-3 cm superiores del suelo se sequen.', luz: 'Luz baja a media indirecta.', suelo: 'Sustrato universal bien drenante', temperatura: '15-30°C', humedad: 'Media. Bastante tolerante.', fertilizacion: 'Fertilizante líquido mensual en primavera-verano', toxicidad: 'Tóxico para mascotas y niños', floracion: 'No florece en interior', plagas: 'Araña roja, cochinilla', diasV: 8, diasI: 14 },
  'sansevieria': { riego: 'Cada 2-3 semanas en verano, cada 4-6 semanas en invierno. Muy resistente a la sequía.', luz: 'Desde luz baja hasta sol directo (muy adaptable)', suelo: 'Sustrato universal con perlita o arena', temperatura: '15-30°C', humedad: 'Muy tolerante. Prefiere ambientes secos.', fertilizacion: 'Fertilizante líquido 2-3 veces al año', toxicidad: 'Tóxica para mascotas', floracion: 'Infrecuente en interior', plagas: 'Muy resistente. Ocasionalmente cochinilla.', diasV: 18, diasI: 35 },
  'dracena':     { riego: 'Cada 10-14 días. No tolera el exceso de agua ni la cal.', luz: 'Luz brillante indirecta', suelo: 'Sustrato universal con buen drenaje', temperatura: '18-25°C', humedad: 'Media. Pulverizar hojas.', fertilizacion: 'Fertilizante líquido cada 2 semanas en verano', toxicidad: 'Tóxica para mascotas', floracion: 'Rara en interior', plagas: 'Araña roja, cochinilla', diasV: 12, diasI: 20 },
  'ficus':       { riego: 'Cada 7-10 días. Humedad constante sin encharcar. Sensible a cambios.', luz: 'Luz brillante indirecta. No mover de lugar.', suelo: 'Sustrato rico y bien drenado', temperatura: '18-24°C (evitar corrientes de aire)', humedad: 'Media-alta. Pulverizar hojas.', fertilizacion: 'Fertilizante líquido cada 2 semanas en primavera-verano', toxicidad: 'Savia puede irritar piel. Tóxico para mascotas.', floracion: 'No en interior', plagas: 'Araña roja, cochinilla, trips', diasV: 8, diasI: 14 },
  'orquidea':    { riego: 'Cada 7-10 días. Sumergir maceta 15 min y escurrir bien.', luz: 'Luz brillante indirecta. Nunca sol directo.', suelo: 'Sustrato específico para orquídeas (corteza de pino)', temperatura: '18-25°C', humedad: 'Alta (60-70%).', fertilizacion: 'Fertilizante para orquídeas diluido al 50% cada 2 semanas', toxicidad: 'No tóxica', floracion: 'Varía por especie (1-3 meses al año)', plagas: 'Cochinilla, araña roja, hongos', diasV: 8, diasI: 12 },
  'helecho':     { riego: 'Cada 3-5 días. Mantener el sustrato siempre ligeramente húmedo.', luz: 'Sombra o luz muy suave indirecta.', suelo: 'Sustrato rico en materia orgánica y ácido', temperatura: '15-22°C', humedad: 'Muy alta (70-90%). Pulverizar a diario.', fertilizacion: 'Fertilizante nitrogenado diluido mensual', toxicidad: 'No tóxico', floracion: 'No florece', plagas: 'Araña roja (por baja humedad), mosca del sustrato', diasV: 4, diasI: 7 },
  'lavanda':     { riego: 'Cada 10-14 días. Prefiere sequía a exceso de agua.', luz: 'Sol directo mínimo 6 horas.', suelo: 'Sustrato arenoso, alcalino y muy drenante', temperatura: '10-25°C', humedad: 'Baja.', fertilizacion: 'Poco fertilizante (exceso produce más hojas y menos flores)', toxicidad: 'No tóxica.', floracion: 'Primavera-verano (junio-agosto)', plagas: 'Muy resistente. Ocasionalmente pulgón.', diasV: 12, diasI: 20 },
  'rosa':        { riego: 'Cada 3-5 días en verano. Regar en la base, no mojar hojas.', luz: 'Sol directo mínimo 6 horas diarias', suelo: 'Sustrato rico, fértil con buen drenaje', temperatura: '15-25°C', humedad: 'Media. Buena ventilación.', fertilizacion: 'Fertilizante para rosas cada 2-3 semanas', toxicidad: 'No tóxica (espinas causan heridas)', floracion: 'Primavera-otoño', plagas: 'Pulgón, oídio, araña roja, mancha negra', diasV: 4, diasI: 8 },
  'tomate':      { riego: 'Cada 2-3 días en verano. Riego regular y constante para evitar pudrición apical.', luz: 'Sol directo mínimo 6-8 horas', suelo: 'Sustrato rico, fértil con mucha materia orgánica', temperatura: '18-28°C', humedad: 'Media.', fertilizacion: 'Fertilizante rico en potasio y fósforo cada semana en fructificación', toxicidad: 'Hojas y tallos tóxicos. El fruto es comestible.', floracion: 'Todo el año en condiciones favorables', plagas: 'Mosca blanca, araña roja, tizón tardío, pulgón', diasV: 3, diasI: 5 },
  'lechuga':     { riego: 'Cada 2-3 días. Mantener suelo húmedo constante.', luz: 'Luz brillante o sol moderado', suelo: 'Sustrato suelto, rico en nitrógeno', temperatura: '10-20°C', humedad: 'Media-alta', fertilizacion: 'Fertilizante nitrogenado cada 2 semanas', toxicidad: 'No tóxica', floracion: 'Se espiga en verano (fin del ciclo)', plagas: 'Babosas, pulgón, mosca blanca', diasV: 2, diasI: 4 },
  'albahaca':    { riego: 'Cada 2-3 días. No dejar secar. Regar en la mañana.', luz: 'Sol directo mínimo 6 horas o luz muy brillante', suelo: 'Sustrato rico, bien drenado', temperatura: '18-30°C (muy sensible al frío)', humedad: 'Media.', fertilizacion: 'Fertilizante nitrogenado diluido cada 2 semanas', toxicidad: 'No tóxica, comestible', floracion: 'Verano (podar flores para mantener hojas)', plagas: 'Pulgón, mosca blanca, botrytis', diasV: 2, diasI: 4 },
  'girasol':     { riego: 'Cada 3-4 días. Riego profundo y espaciado una vez establecido.', luz: 'Sol directo todo el día (heliotropismo)', suelo: 'Sustrato profundo, fértil y bien drenado', temperatura: '18-30°C', humedad: 'Baja-media.', fertilizacion: 'Fertilizante bajo en nitrógeno, rico en fósforo', toxicidad: 'No tóxico. Semillas comestibles.', floracion: 'Verano-otoño', plagas: 'Pulgón, pájaros en semillas, botrytis', diasV: 4, diasI: 7 },
  'bambú':       { riego: 'Cada 5-7 días. Mantener suelo húmedo pero no encharcado.', luz: 'Sol parcial a pleno sol', suelo: 'Sustrato rico, ácido y bien drenado', temperatura: '15-30°C', humedad: 'Media-alta.', fertilizacion: 'Fertilizante nitrogenado cada mes en primavera-verano', toxicidad: 'No tóxico', floracion: 'Muy rara (cada décadas en muchas especies)', plagas: 'Pulgón, araña roja', diasV: 6, diasI: 10 },
  'menta':       { riego: 'Cada 2-3 días. Mantener suelo húmedo constante.', luz: 'Sol parcial o luz brillante indirecta', suelo: 'Sustrato rico en materia orgánica', temperatura: '15-25°C', humedad: 'Media-alta.', fertilizacion: 'Fertilizante nitrogenado mensual', toxicidad: 'No tóxica para humanos. Cuidado con gatos.', floracion: 'Verano', plagas: 'Pulgón, araña roja, roya', diasV: 3, diasI: 5 },
};

let imagenFile   = null;
let imagenBase64 = null;

document.addEventListener('DOMContentLoaded', () => {
  const input       = document.getElementById('imageInput');
  const dropZone    = document.getElementById('dropZone');
  const removeBtn   = document.getElementById('removeBtn');
  const previewWrap = document.getElementById('previewWrap');
  const dropContent = document.getElementById('dropContent');
  const previewImg  = document.getElementById('previewImg');

  input.addEventListener('change', (e) => { if (e.target.files[0]) cargarImagen(e.target.files[0]); });

  dropZone.addEventListener('dragover',  (e) => { e.preventDefault(); dropZone.classList.add('drag-over'); });
  dropZone.addEventListener('dragleave', ()  => { dropZone.classList.remove('drag-over'); });
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault(); dropZone.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) cargarImagen(file);
  });

  removeBtn.addEventListener('click', (e) => {
    e.stopPropagation(); e.preventDefault();
    imagenFile = null; imagenBase64 = null;
    previewImg.src = '';
    previewWrap.style.display = 'none';
    dropContent.style.display = 'block';
    input.value = '';
  });
});

function cargarImagen(file) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    mostrarError('Formato no válido. Usa JPG, PNG o WEBP.'); return;
  }
  if (file.size > 5 * 1024 * 1024) { mostrarError('La imagen supera los 5 MB.'); return; }
  imagenFile = file;
  const reader = new FileReader();
  reader.onload = (e) => {
    imagenBase64 = e.target.result;
    document.getElementById('previewImg').src = imagenBase64;
    document.getElementById('previewWrap').style.display = 'block';
    document.getElementById('dropContent').style.display = 'none';
  };
  reader.readAsDataURL(file);
}

function setPlant(nombre) { document.getElementById('plantSearch').value = nombre; }

async function analizarPlanta() {
  const busqueda  = document.getElementById('plantSearch').value.trim();
  const resultDiv = document.getElementById('result');

  if (!imagenFile && !busqueda) {
    resultDiv.innerHTML = `<div class="error-state fade-up"><div class="error-icon">🪴</div>
      <p><strong>Necesito más información</strong><br>Sube una foto o escribe el nombre de tu planta.</p></div>`;
    return;
  }

  mostrarLoading(true);
  resultDiv.innerHTML = '';

  try {
    let nombreComun      = busqueda;
    let nombreCientifico = '';
    let confianza        = 'Alta';
    let porFoto          = false;

    // ── Identificar con Claude si hay foto ──
    if (imagenFile) {
      const base64 = imagenBase64.split(',')[1];
      const resp = await fetch('/api/identificar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64, mimeType: imagenFile.type })
      });

      if (!resp.ok) throw new Error('Error al conectar con el servidor');
      const data = await resp.json();

      if (data.error) throw new Error(data.error);
      if (!data.esPlanta) { mostrarLoading(false); mostrarNoIdentificada(); return; }

      nombreComun      = data.nombre;
      nombreCientifico = data.cientifico;
      confianza        = data.confianza;
      porFoto          = true;
    }

    if (!nombreComun) { mostrarLoading(false); mostrarNoIdentificada(); return; }

    const cuidados = await obtenerCuidados(nombreComun, nombreCientifico);
    mostrarLoading(false);
    mostrarResultado({ nombre: nombreComun, cientifico: nombreCientifico, confianza, porFoto, ...cuidados });

  } catch (err) {
    console.error('Error:', err);
    mostrarLoading(false);
    mostrarErrorConexion(err.message);
  }
}

async function obtenerCuidados(nombre, cientifico) {
  const n = (nombre + ' ' + cientifico).toLowerCase();
  for (const [clave, datos] of Object.entries(CUIDADOS_LOCAL)) {
    if (n.includes(clave)) return { emoji: getEmoji(nombre), descripcion: null, ...datos };
  }
  const descripcion = await buscarWikipedia(cientifico || nombre);
  return { emoji: getEmoji(nombre), descripcion, ...generarCuidadosGenericos() };
}

async function buscarWikipedia(termino) {
  try {
    let url = `https://es.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(termino)}`;
    let resp = await fetch(url);
    if (resp.ok) { const d = await resp.json(); if (d.extract) return d.extract.split('.').slice(0,2).join('.')+'.'; }
    url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(termino)}`;
    resp = await fetch(url);
    if (resp.ok) { const d = await resp.json(); if (d.extract) return d.extract.split('.').slice(0,2).join('.')+'.'; }
    return null;
  } catch { return null; }
}

function generarCuidadosGenericos() {
  return {
    riego: 'Cada 7-10 días. Verificar humedad del suelo antes de regar.',
    luz: 'Luz brillante indirecta. Consulta las características específicas de esta especie.',
    suelo: 'Sustrato universal con buen drenaje. Añadir perlita para mejorar aireación.',
    temperatura: '15-25°C (temperatura ambiente de interior)',
    humedad: 'Media. Observa si las hojas se enrollan (falta agua) o se amarillan (exceso).',
    fertilizacion: 'Fertilizante líquido equilibrado una vez al mes en primavera-verano.',
    toxicidad: 'No verificado. Mantener fuera del alcance de niños y mascotas por precaución.',
    floracion: 'Variable según especie y condiciones.',
    plagas: 'Inspeccionar regularmente. Las más comunes: araña roja, cochinilla, pulgón.',
    diasV: 8, diasI: 14
  };
}

function mostrarResultado(p) {
  const confianzaLabel = { 'Alta': '✅ Alta confianza', 'Media': '⚠️ Confianza media', 'Baja': '🔍 Baja confianza' }[p.confianza] || p.confianza;
  const metodoLabel = p.porFoto ? '📸 Identificada por foto (Claude IA)' : '🔍 Buscada por nombre';

  document.getElementById('result').innerHTML = `
    <div class="fade-up">
      <div class="result-header">
        <div class="plant-emoji-big">${p.emoji || '🌱'}</div>
        <div>
          <div class="plant-name">${escHtml(p.nombre)}</div>
          ${p.cientifico ? `<div class="plant-sci-name"><em>${escHtml(p.cientifico)}</em></div>` : ''}
          <div class="confidence-pill">✦ ${confianzaLabel} · ${metodoLabel}</div>
        </div>
      </div>
      ${p.descripcion ? `<p style="color:var(--muted);font-size:.93rem;margin-bottom:20px;line-height:1.7;background:var(--green-mist);padding:14px;border-radius:10px">${escHtml(p.descripcion)}</p>` : ''}
      <div class="care-grid">
        <div class="care-item"><div class="care-icon">💧</div><div class="care-label">Riego</div><div class="care-value">${escHtml(p.riego)}</div></div>
        <div class="care-item"><div class="care-icon">☀️</div><div class="care-label">Luz</div><div class="care-value">${escHtml(p.luz)}</div></div>
        <div class="care-item"><div class="care-icon">🪨</div><div class="care-label">Suelo</div><div class="care-value">${escHtml(p.suelo)}</div></div>
        <div class="care-item"><div class="care-icon">🌡️</div><div class="care-label">Temperatura</div><div class="care-value">${escHtml(p.temperatura)}</div></div>
      </div>
      <div class="detail-block">
        <h4>📋 Información completa</h4>
        <div class="detail-list">
          ${p.humedad       ? `<div class="detail-row"><strong>💨 Humedad</strong><span>${escHtml(p.humedad)}</span></div>` : ''}
          ${p.fertilizacion ? `<div class="detail-row"><strong>🧪 Fertilización</strong><span>${escHtml(p.fertilizacion)}</span></div>` : ''}
          ${p.toxicidad     ? `<div class="detail-row"><strong>⚠️ Toxicidad</strong><span>${escHtml(p.toxicidad)}</span></div>` : ''}
          ${p.floracion     ? `<div class="detail-row"><strong>🌸 Floración</strong><span>${escHtml(p.floracion)}</span></div>` : ''}
          ${p.plagas        ? `<div class="detail-row"><strong>🐛 Plagas comunes</strong><span>${escHtml(p.plagas)}</span></div>` : ''}
        </div>
      </div>
      <div class="water-checker">
        <h4>💧 Verificador de riego</h4>
        <p style="color:var(--muted);font-size:.85rem;margin-bottom:12px">¿Cuándo regaste por última vez?</p>
        <div class="water-input-row">
          <input type="date" id="fechaRiego" class="water-date">
          <button class="water-btn" onclick="verificarRiego(${p.diasV||8},${p.diasI||14})">💧 Verificar</button>
        </div>
        <div id="waterResult"></div>
      </div>
      <div style="margin-top:16px;padding:12px 16px;background:#f0f4ff;border-radius:10px;font-size:.8rem;color:#5c6bc0">
        🤖 Identificación con <strong>Claude IA (Anthropic)</strong> · Cuidados de base especializada y Wikipedia
      </div>
    </div>`;
}

function verificarRiego(diasV, diasI) {
  const input = document.getElementById('fechaRiego');
  const resultDiv = document.getElementById('waterResult');
  if (!input.value) { resultDiv.innerHTML = `<div class="water-alert warning">📅 Selecciona la fecha del último riego</div>`; return; }
  const dias = Math.floor((new Date() - new Date(input.value)) / 86400000);
  const esV = new Date().getMonth() >= 4 && new Date().getMonth() <= 9;
  const needed = esV ? diasV : diasI;
  if (dias < 0) { resultDiv.innerHTML = `<div class="water-alert warning">📅 La fecha no puede ser en el futuro</div>`; return; }
  const pct = (dias / needed) * 100;
  if      (pct < 70)  resultDiv.innerHTML = `<div class="water-alert ok">✅ Todo bien · Riega en aproximadamente ${needed - dias} días</div>`;
  else if (pct < 100) resultDiv.innerHTML = `<div class="water-alert warning">⚠️ Pronto necesitará agua · Riega en ${needed - dias} día(s)</div>`;
  else                resultDiv.innerHTML = `<div class="water-alert urgent">🚨 ¡Necesita agua ahora! Han pasado ${dias} días (recomendado: cada ${needed})</div>`;
}

function getEmoji(nombre) {
  const n = nombre.toLowerCase();
  if (n.includes('cactus') || n.includes('cacto'))     return '🌵';
  if (n.includes('rosa')   || n.includes('rose'))      return '🌹';
  if (n.includes('orquídea') || n.includes('orchid'))  return '🌸';
  if (n.includes('tomate') || n.includes('tomato'))    return '🍅';
  if (n.includes('lechuga') || n.includes('lettuce'))  return '🥬';
  if (n.includes('albahaca') || n.includes('basil'))   return '🌿';
  if (n.includes('lavanda') || n.includes('lavender')) return '💜';
  if (n.includes('monstera'))                          return '🍃';
  if (n.includes('aloe')   || n.includes('sábila'))    return '🌱';
  if (n.includes('helecho') || n.includes('fern'))     return '🌿';
  if (n.includes('girasol') || n.includes('sunflower'))return '🌻';
  if (n.includes('tulipán') || n.includes('tulip'))    return '🌷';
  if (n.includes('bambú')  || n.includes('bamboo'))    return '🎋';
  if (n.includes('menta')  || n.includes('mint'))      return '🌿';
  return '🌱';
}

function mostrarNoIdentificada() {
  document.getElementById('result').innerHTML = `
    <div class="error-state fade-up"><div class="error-icon">🔍</div>
    <p><strong>No pude identificar la planta</strong><br><br>
    Prueba con una foto más clara y bien iluminada, o escribe el nombre en el campo de búsqueda.</p></div>`;
}

function mostrarError(msg) {
  document.getElementById('result').innerHTML = `
    <div class="error-state fade-up"><div class="error-icon">⚠️</div>
    <p><strong>Atención</strong><br>${escHtml(msg)}</p></div>`;
}

function mostrarErrorConexion(detalle) {
  document.getElementById('result').innerHTML = `
    <div class="error-state fade-up"><div class="error-icon">🌐</div>
    <p><strong>Error de conexión</strong><br>Verifica que el servidor esté corriendo.<br>
    ${detalle ? `<small style="color:#999">${escHtml(detalle)}</small>` : ''}</p></div>`;
}

function mostrarLoading(visible) {
  const wrap = document.getElementById('loadingWrap');
  const fill = document.getElementById('loadingFill');
  const btn  = document.getElementById('analyzeBtn');
  if (visible) {
    wrap.style.display = 'block'; btn.disabled = true; btn.style.opacity = '.6';
    if (fill) { fill.style.animation = 'none'; fill.offsetHeight; fill.style.animation = ''; }
  } else {
    wrap.style.display = 'none'; btn.disabled = false; btn.style.opacity = '1';
  }
}

function escHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
