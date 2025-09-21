# CyberSec Pro

Panel de análisis de vulnerabilidades inspirado en la suite de monitoreo multi-plataforma descrita por el usuario. La aplicación es una SPA ligera construida con HTML, CSS y JavaScript puro que simula un entorno de gestión de seguridad empresarial.

## Características

- **Dashboard Ejecutivo:** tarjetas de estado, tabla de escaneos recientes y visualizaciones estilizadas de riesgo.
- **Centro de Escaneo:** formulario interactivo para definir objetivos, perfiles y opciones avanzadas con recordatorios programados.
- **Plantillas Reutilizables:** catálogo de configuraciones predefinidas para distintos niveles de análisis.
- **Base de Datos de Vulnerabilidades:** resumen por severidad, filtros dinámicos y panel detallado con evidencias y referencias.
- **Reportes e Historial:** línea de tiempo de entregables programados y distribución por equipos.
- **Configuración Integral:** pestañas para personalizar parámetros generales, seguridad, escaneos, alertas e integraciones.

## Cómo ejecutar

No se requieren dependencias externas. Para servir la aplicación localmente puedes usar cualquier servidor HTTP estático. Por ejemplo, con Python 3:

```bash
python3 -m http.server 4173
```

Luego abre [http://localhost:4173](http://localhost:4173) en tu navegador para explorar la interfaz.

## Estructura del Proyecto

```
CyberSecPro/
├── index.html      # Maquetación principal de la SPA
├── styles.css      # Estilos y tema visual inspirados en la UI de referencia
├── script.js       # Lógica de interacción y datos simulados
└── README.md       # Esta documentación
```

## Licencia

MIT
