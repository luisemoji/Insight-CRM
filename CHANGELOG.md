# Changelog

Todos los cambios notables en este proyecto serán documentados en este archivo.

El formato se basa en [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
y este proyecto se adhiere al [Versionamiento Semántico](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2025-09-30

### Added

- **Barra de Navegación:** Se agregó un componente `Navbar` responsivo y fijo en la parte superior.
  - Incluye el título del dashboard, enlaces de navegación, mensaje de bienvenida y avatar del usuario.
  - Se colapsa en un menú de hamburguesa funcional en dispositivos móviles.
- **Tipografías de Google:** Se integraron las fuentes 'Montserrat' para encabezados y 'Roboto' para el cuerpo del texto para mejorar la legibilidad y la estética.
- **Iconos de Menú:** Se crearon los componentes `MenuIcon` y `CloseIcon` para el menú móvil.

### Changed

- **Tema de la Aplicación:** Se rediseñó por completo la interfaz a un tema oscuro moderno con una paleta de colores basada en negro, gris oscuro, cian y verde azulado (teal).
- **Estilos de Componentes:** Se actualizaron todos los componentes (`Widget`, `KeyMetrics`, gráficos, etc.) para que coincidan con la nueva paleta de colores.
- **Gráficos Actualizados:** Se ajustaron los colores de los gráficos de Recharts (barras, pastel, embudo) y los estilos de los tooltips para alinearlos con el nuevo tema.
- **Mejoras de Responsividad:** Se refinó el diseño de la cuadrícula y los componentes para garantizar una experiencia de usuario fluida en todos los tamaños de pantalla.
- **Scrollbar Personalizado:** Se diseñó una barra de desplazamiento personalizada que complementa el tema oscuro.

## [1.0.0] - 2023-10-26

### Added

- **Creación Inicial del Proyecto:** Se configuró el proyecto inicial con React, TypeScript y Tailwind CSS.
- **Componente Dashboard:** Se implementó el diseño principal de la cuadrícula para los widgets.
- **Sistema de Widgets:** Se creó el componente `Widget` reutilizable con funcionalidad para reordenar.
- **Widgets de Datos:**
  - Se implementó el widget de `KeyMetrics`.
  - Se implementó el gráfico de `SalesFunnelChart`.
  - Se implementó el gráfico de `LeadSourcePieChart`.
  - Se implementó el gráfico de `CampaignBarChart`.
  - Se implementó la visualización de `ActivityHeatmap`.
  - Se implementó el feed de `RecentActivity`.
- **Datos de Simulación:** Se creó el archivo `mockData.ts` con datos iniciales para todos los componentes.
- **Tipos de Datos:** Se definieron las interfaces de TypeScript en `types.ts`.