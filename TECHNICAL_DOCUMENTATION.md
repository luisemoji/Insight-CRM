# Documentación Técnica - CRM Dashboard Pro

## 1. Introducción

Este documento proporciona una descripción técnica detallada de la aplicación CRM Dashboard Pro. El objetivo del proyecto es ofrecer una interfaz de usuario rica en datos, modular y estéticamente agradable para la gestión de relaciones con clientes.

## 2. Arquitectura del Software

La aplicación sigue una arquitectura basada en componentes, típica de las aplicaciones de React.

- **Framework Principal:** **React 18** con TypeScript. El uso de TypeScript garantiza la seguridad de tipos y mejora la mantenibilidad del código.
- **Estilos:** **Tailwind CSS**. Se utiliza un enfoque "utility-first" para un desarrollo rápido y un diseño consistente. La configuración base del tema (colores, fuentes) se define en `index.html`.
- **Visualización de Datos:** **Recharts**. Una librería de gráficos declarativa para React, elegida por su facilidad de uso y su buena integración.
- **Gestión de Estado:** El estado de la aplicación es local y se gestiona a través de los hooks de React (`useState`, `useCallback`). Dada la simplicidad de la aplicación, no se requiere una librería de gestión de estado global como Redux o Zustand.

## 3. Desglose de Componentes

### 3.1. Componentes Principales

- **`App.tsx`**: El componente raíz. Define la estructura principal de la página, incluyendo `Navbar`, el contenedor `main` y el `footer`.
- **`Dashboard.tsx`**: Orquesta la visualización de todos los widgets.
  - Mantiene el estado del array de `widgets` (`WidgetConfig[]`).
  - Renderiza los widgets en un `div` con clases de CSS Grid para lograr un diseño responsivo.
  - Proporciona la lógica para reordenar los widgets (`moveWidget`) y la pasa como props al componente `Widget`.
- **`Widget.tsx`**: Un componente contenedor genérico.
  - Proporciona un marco visual consistente (fondo, borde, sombra) para todo el contenido del dashboard.
  - Incluye un encabezado con un título y los botones de control (subir/bajar) para la reordenación.
- **`Navbar.tsx`**: La barra de navegación superior.
  - Es fija (`sticky`) para permanecer visible durante el scroll.
  - Contiene la lógica para mostrar/ocultar el menú móvil (`isMenuOpen` state).
  - Es totalmente responsiva, adaptando su diseño de flexbox en puntos de quiebre de Tailwind.

### 3.2. Componentes de Visualización de Datos

- **`KeyMetrics.tsx`**: Muestra una cuadrícula de tarjetas de métricas. Cada tarjeta tiene un título, un valor, un indicador de cambio porcentual y un icono.
- **`SalesFunnelChart.tsx`**: Renderiza un `FunnelChart` de Recharts para visualizar el embudo de ventas.
- **`LeadSourcePieChart.tsx`**: Renderiza un `PieChart` para mostrar la distribución de las fuentes de leads.
- **`CampaignBarChart.tsx`**: Renderiza un `BarChart` para comparar el rendimiento de diferentes campañas.
- **`ActivityHeatmap.tsx`**: Un componente personalizado que utiliza CSS Grid para crear un mapa de calor. El color de cada celda se determina dinámicamente en función de su valor.
- **`RecentActivity.tsx`**: Un componente de tipo "feed" que mapea una lista de actividades recientes, mostrando el avatar del usuario, la acción y el tiempo transcurrido.

## 4. Flujo de Datos

- **Datos Estáticos:** Toda la información que se muestra en los widgets se obtiene del archivo `src/data/mockData.ts`. Este enfoque centraliza los datos de simulación y facilita su modificación. En una aplicación real, estos datos provendrían de una API, y los componentes se adaptarían para manejar estados de carga y error.
- **Tipado:** El archivo `src/types.ts` define las interfaces para todas las estructuras de datos (`FunnelData`, `PieData`, `RecentActivityItem`, etc.). Esto asegura que los componentes reciban las props con la forma correcta.

## 5. Estilos y Tema

- **Utility-First:** El diseño se construye casi en su totalidad con clases de utilidad de Tailwind CSS. Esto minimiza la necesidad de escribir CSS personalizado.
- **Tema Oscuro:** El tema se define en `tailwind.config` (dentro de `index.html`) y se aplica globalmente en la etiqueta `<body>`. La paleta de colores se centra en `gray-950` para el fondo y `cyan`/`teal` para los acentos.
- **Responsividad:** Se utilizan los prefijos responsivos de Tailwind (ej. `md:`, `lg:`) para ajustar el `grid-template-columns`, `display`, `padding` y otros estilos en diferentes tamaños de pantalla.
- **Fuentes:** Las fuentes 'Montserrat' y 'Roboto' se cargan desde Google Fonts en `index.html` y se configuran como las fuentes predeterminadas en la configuración de Tailwind.
