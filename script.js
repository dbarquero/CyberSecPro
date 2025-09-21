const sections = {
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Resumen ejecutivo de la postura de seguridad'
  },
  'scan-center': {
    title: 'Centro de Escaneo',
    subtitle: 'Orquesta auditorías completas y monitorea su progreso'
  },
  templates: {
    title: 'Plantillas de Escaneo',
    subtitle: 'Modelos reutilizables optimizados para distintos escenarios'
  },
  vulnerabilities: {
    title: 'Vulnerabilidades',
    subtitle: 'Prioriza, analiza y coordina la remediación de hallazgos'
  },
  reports: {
    title: 'Reportes e Historial',
    subtitle: 'Documenta hallazgos y cumple con auditorías regulatorias'
  },
  configuration: {
    title: 'Configuración del Sistema',
    subtitle: 'Personaliza las políticas, perfiles e integraciones operativas'
  }
};

const recentScans = [
  {
    name: 'Auditoría Completa - DataCenter Norte',
    type: 'Vulnerabilidades',
    target: '10.10.12.0/24',
    duration: '02h 14m',
    findings: '3 críticas / 7 altas'
  },
  {
    name: 'Exploración Sigilosa - Segmento DMZ',
    type: 'Sigiloso',
    target: '172.16.5.0/26',
    duration: '45m',
    findings: '2 medias / 5 bajas'
  },
  {
    name: 'Monitoreo Continuo - Aplicativos SaaS',
    type: 'Continuo',
    target: 'api.empresa.com',
    duration: 'En curso',
    findings: 'Actualizando...'
  }
];

const templates = [
  {
    title: 'Escaneo de Red Básico',
    level: 'Básico',
    duration: '15 - 45 min',
    profile: 'Descubrimiento',
    characteristics: ['Detección de hosts', 'Mapa de puertos TCP', 'Inventario inicial']
  },
  {
    title: 'Auditoría Completa de Host',
    level: 'Intermedio',
    duration: '30 - 60 min',
    profile: 'Credenciales',
    characteristics: [
      'Detección de servicios',
      'Validación de parches',
      'Comprobación de políticas locales'
    ]
  },
  {
    title: 'Escaneo Sigiloso',
    level: 'Intermedio',
    duration: '45 - 90 min',
    profile: 'Sin credenciales',
    characteristics: ['Timing evasivo', 'Escaneo UDP opcional', 'Fingerprint de SO']
  },
  {
    title: 'Análisis de Vulnerabilidades Web',
    level: 'Avanzado',
    duration: '60 - 120 min',
    profile: 'Aplicaciones',
    characteristics: ['Inyección SQL', 'XSS', 'CSRF', 'Exposición de información']
  },
  {
    title: 'Compliance PCI-DSS',
    level: 'Avanzado',
    duration: '90 - 150 min',
    profile: 'Cumplimiento',
    characteristics: ['Revisión de cifrado', 'Validación de puertos', 'Revisión de políticas']
  }
];

const vulnerabilitySummary = [
  { label: 'Críticas', value: 8, meta: '4 con exploit activo', severity: 'critical' },
  { label: 'Altas', value: 17, meta: '1 priorizada', severity: 'high' },
  { label: 'Medias', value: 26, meta: '10 en monitoreo', severity: 'medium' },
  { label: 'Resueltas Hoy', value: 12, meta: 'Desde las 00:00', severity: 'low' }
];

const vulnerabilities = [
  {
    id: 'CVE-2024-0001',
    severity: 'critical',
    asset: 'Apache HTTP Server',
    cvss: 9.8,
    status: 'open',
    description: 'Remote Code Execution en Apache HTTP Server < 2.4.52',
    remediation: 'Actualizar a la versión 2.4.52 o superior y reiniciar servicios.',
    evidence: ['PoC pública confirmada', 'Log detecta explotación parcial'],
    references: ['https://nvd.nist.gov/vuln/detail/CVE-2024-0001']
  },
  {
    id: 'CVE-2023-4521',
    severity: 'high',
    asset: 'Fortinet VPN Gateway',
    cvss: 8.6,
    status: 'in-progress',
    description: 'Autenticación omitida permitiendo acceso a panel administrativo.',
    remediation: 'Aplicar hotfix provisto por el fabricante y rotar credenciales.',
    evidence: ['Escaneo detecta versión vulnerable', 'No se detectan parches aplicados'],
    references: ['https://fortinet.com/security-advisory']
  },
  {
    id: 'CVE-2022-1908',
    severity: 'medium',
    asset: 'Windows Server 2019',
    cvss: 6.5,
    status: 'open',
    description: 'Privilegio elevado a través del servicio de spooler de impresión.',
    remediation: 'Deshabilitar spooler donde no sea necesario y aplicar KB5015555.',
    evidence: ['Servicio spooler expuesto en red', 'No se detecta mitigación recomendada'],
    references: ['https://msrc.microsoft.com/update-guide']
  },
  {
    id: 'CVE-2021-3145',
    severity: 'low',
    asset: 'Linux Kernel 5.10',
    cvss: 4.2,
    status: 'resolved',
    description: 'Información potencialmente sensible en interfaz procfs.',
    remediation: 'Actualizar kernel a la versión 5.10.12 con parche oficial.',
    evidence: ['Parche aplicado el 18 Sep 2024', 'Validación automática exitosa'],
    references: ['https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2021-3145']
  },
  {
    id: 'CVE-2024-1020',
    severity: 'critical',
    asset: 'Exchange Server 2019',
    cvss: 9.1,
    status: 'open',
    description: 'Deserialización insegura permite ejecución remota.',
    remediation: 'Implementar mitigación temporal y aplicar parche acumulativo.',
    evidence: ['Exploit detectado en honeypot', 'Servicio expuesto en internet'],
    references: ['https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2024-1020']
  }
];

const reportsTimeline = [
  {
    title: 'Reporte Ejecutivo Semanal',
    description: 'Resumen ejecutivo enviado a la gerencia de TI.',
    schedule: 'Todos los lunes - 08:00 AM'
  },
  {
    title: 'Informe Técnico Mensual',
    description: 'Detalle técnico de vulnerabilidades y mitigaciones.',
    schedule: '1er día del mes - 09:30 AM'
  },
  {
    title: 'Reporte PCI-DSS',
    description: 'Checklist de cumplimiento y evidencias adjuntas.',
    schedule: 'Último jueves del mes - 10:00 AM'
  }
];

const deliverableDistribution = [
  { label: 'Dirección de Seguridad', value: '35%', status: 'Entregado' },
  { label: 'Operaciones TI', value: '28%', status: 'Pendiente de aprobación' },
  { label: 'Equipo DevSecOps', value: '22%', status: 'Entregado' },
  { label: 'Auditoría Interna', value: '15%', status: 'Programado' }
];

const toast = document.getElementById('toast');
const sectionTitle = document.getElementById('section-title');
const sectionSubtitle = document.getElementById('section-subtitle');

function showToast(message, type = 'success') {
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  if (type === 'warning') {
    toast.style.background = 'rgba(245, 158, 11, 0.18)';
    toast.style.borderColor = 'rgba(245, 158, 11, 0.35)';
  } else if (type === 'danger') {
    toast.style.background = 'rgba(239, 68, 68, 0.18)';
    toast.style.borderColor = 'rgba(239, 68, 68, 0.35)';
  } else {
    toast.style.background = 'rgba(34, 197, 94, 0.18)';
    toast.style.borderColor = 'rgba(34, 197, 94, 0.4)';
  }

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

function navigateTo(target) {
  document.querySelectorAll('.page').forEach((page) => {
    page.classList.toggle('active', page.id === target);
  });

  document.querySelectorAll('.nav-link').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.target === target);
  });

  if (sections[target]) {
    sectionTitle.textContent = sections[target].title;
    sectionSubtitle.textContent = sections[target].subtitle;
  }
}

function populateRecentScans() {
  const tbody = document.getElementById('recent-scans-body');
  tbody.innerHTML = '';
  recentScans.forEach((scan) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${scan.name}</td>
      <td>${scan.type}</td>
      <td>${scan.target}</td>
      <td>${scan.duration}</td>
      <td>${scan.findings}</td>
    `;
    tbody.appendChild(row);
  });
}

function populateTemplates() {
  const container = document.getElementById('templates-grid');
  container.innerHTML = '';
  templates.forEach((template) => {
    const card = document.createElement('article');
    card.className = 'template-card';
    card.innerHTML = `
      <header>
        <h4>${template.title}</h4>
        <span class="badge badge-neutral">${template.level}</span>
      </header>
      <p>Duración estimada: <strong>${template.duration}</strong></p>
      <p>Perfil recomendado: <strong>${template.profile}</strong></p>
      <ul>
        ${template.characteristics.map((item) => `<li>${item}</li>`).join('')}
      </ul>
      <button class="ghost-button" data-template="${template.title}">Usar Plantilla</button>
    `;
    container.appendChild(card);
  });
}

function renderVulnerabilitySummary() {
  const container = document.getElementById('vuln-summary');
  container.innerHTML = '';
  vulnerabilitySummary.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <h4>${item.label}</h4>
      <p class="metric">${item.value}</p>
      <p class="meta">${item.meta}</p>
    `;
    container.appendChild(card);
  });
}

function severityPill(severity) {
  const map = {
    critical: 'Crítica',
    high: 'Alta',
    medium: 'Media',
    low: 'Baja'
  };
  return `<span class="severity-pill severity-${severity}">${map[severity] || severity}</span>`;
}

function statusPill(status) {
  const map = {
    open: 'Abierta',
    'in-progress': 'En progreso',
    resolved: 'Resuelta'
  };
  return `<span class="status-pill status-${status}">${map[status] || status}</span>`;
}

function renderVulnerabilityTable() {
  const severityFilter = document.getElementById('severity-filter').value;
  const statusFilter = document.getElementById('status-filter').value;
  const tbody = document.getElementById('vuln-table-body');
  tbody.innerHTML = '';

  vulnerabilities
    .filter((vuln) => severityFilter === 'all' || vuln.severity === severityFilter)
    .filter((vuln) => statusFilter === 'all' || vuln.status === statusFilter)
    .forEach((vuln) => {
      const row = document.createElement('tr');
      row.dataset.vulnId = vuln.id;
      row.innerHTML = `
        <td>${vuln.id}</td>
        <td>${severityPill(vuln.severity)}</td>
        <td>${vuln.asset}</td>
        <td>${vuln.cvss.toFixed(1)}</td>
        <td>${statusPill(vuln.status)}</td>
      `;
      tbody.appendChild(row);
    });
}

function renderVulnerabilityDetails(vulnerability) {
  const container = document.getElementById('vuln-details');
  if (!vulnerability) {
    container.innerHTML = `
      <h4>Detalles de la Vulnerabilidad</h4>
      <p class="muted">Selecciona una vulnerabilidad para ver la información completa.</p>
    `;
    return;
  }

  container.innerHTML = `
    <h4>${vulnerability.id}</h4>
    <p class="meta">Recurso afectado: <strong>${vulnerability.asset}</strong></p>
    <p class="meta">Severidad: ${severityPill(vulnerability.severity)} · CVSS ${
    vulnerability.cvss
  }</p>
    <h5>Descripción</h5>
    <p>${vulnerability.description}</p>
    <h5>Recomendaciones</h5>
    <p>${vulnerability.remediation}</p>
    <h5>Evidencia</h5>
    <ul>${vulnerability.evidence.map((item) => `<li>${item}</li>`).join('')}</ul>
    <h5>Referencias</h5>
    <ul>${vulnerability.references
      .map((ref) => `<li><a href="${ref}" target="_blank" rel="noopener">${ref}</a></li>`)
      .join('')}</ul>
    <button class="primary-button" data-action="assign-${vulnerability.id}">Asignar Responsable</button>
  `;
}

function renderReportsTimeline() {
  const timeline = document.getElementById('reports-timeline');
  timeline.innerHTML = '';
  reportsTimeline.forEach((item) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${item.title}</strong><br />
      ${item.description}<br />
      <span class="muted">${item.schedule}</span>
    `;
    timeline.appendChild(li);
  });
}

function renderDistribution() {
  const container = document.getElementById('distribution-grid');
  container.innerHTML = '';
  deliverableDistribution.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'distribution-item';
    row.innerHTML = `
      <span>${item.label}</span>
      <span><strong>${item.value}</strong> · ${item.status}</span>
    `;
    container.appendChild(row);
  });
}

function bindEvents() {
  document.querySelectorAll('.nav-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigateTo(btn.dataset.target);
    });
  });

  document.getElementById('new-scan-btn').addEventListener('click', () => {
    navigateTo('scan-center');
    showToast('Configurando nuevo escaneo en el centro de escaneo');
  });

  document.getElementById('start-scan-btn').addEventListener('click', () => {
    const scanName = document.getElementById('scan-name').value || 'Escaneo personalizado';
    showToast(`Escaneo "${scanName}" en cola de ejecución`);
  });

  document.getElementById('create-template-btn').addEventListener('click', () => {
    showToast('Asistente para nueva plantilla iniciado');
  });

  document.getElementById('generate-report-btn').addEventListener('click', () => {
    showToast('Generando reporte consolidado de vulnerabilidades');
  });

  document.getElementById('save-config-btn').addEventListener('click', () => {
    showToast('Configuración actualizada correctamente');
  });

  document.getElementById('reset-config-btn').addEventListener('click', () => {
    const confirmReset = window.confirm('¿Deseas restablecer la configuración a los valores por defecto?');
    if (confirmReset) {
      showToast('Configuración restablecida a valores predeterminados', 'warning');
    }
  });

  document.querySelectorAll('.config-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.config;
      document.querySelectorAll('.config-tab').forEach((btn) =>
        btn.classList.toggle('active', btn.dataset.config === target)
      );
      document.querySelectorAll('.config-panel').forEach((panel) =>
        panel.classList.toggle('active', panel.id === `config-${target}`)
      );
    });
  });

  document.getElementById('severity-filter').addEventListener('change', renderVulnerabilityTable);
  document.getElementById('status-filter').addEventListener('change', renderVulnerabilityTable);

  document.getElementById('vuln-table-body').addEventListener('click', (event) => {
    const row = event.target.closest('tr');
    if (!row) return;
    const vulnerability = vulnerabilities.find((item) => item.id === row.dataset.vulnId);
    renderVulnerabilityDetails(vulnerability);
  });

  document.getElementById('templates-grid').addEventListener('click', (event) => {
    const button = event.target.closest('button[data-template]');
    if (!button) return;
    const templateName = button.dataset.template;
    navigateTo('scan-center');
    document.getElementById('scan-name').value = templateName;
    showToast(`Plantilla "${templateName}" aplicada al formulario de escaneo`);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  populateRecentScans();
  populateTemplates();
  renderVulnerabilitySummary();
  renderVulnerabilityTable();
  renderVulnerabilityDetails(null);
  renderReportsTimeline();
  renderDistribution();
  bindEvents();
});
