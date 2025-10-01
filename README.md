# CRM Dashboard Pro

Un dashboard de CRM moderno, atractivo y completamente funcional construido con React, TypeScript y Tailwind CSS. Muestra métricas clave en tiempo real para ventas, interacción con clientes y rendimiento de campañas de marketing, todo en una interfaz personalizable y responsiva.

![Placeholder para Screenshot del Dashboard](https://via.placeholder.com/1200x600.png?text=CRM+Dashboard+Pro+UI)

---

## ✨ Características Principales

- **Widgets Interactivos:** Un diseño modular basado en widgets que el usuario puede reordenar.
- **Visualización de Datos:** Gráficos interactivos y visualizaciones de datos clave:
  - **Métricas Clave:** Tarjetas de resumen para ingresos, nuevos clientes, tasa de conversión y proyectos.
  - **Embudo de Conversión:** Visualiza el viaje del cliente desde visitante hasta el cierre.
  - **Fuentes de Leads:** Un gráfico de pastel que muestra el origen de los prospectos.
  - **Rendimiento de Campañas:** Gráfico de barras comparando clics vs. conversiones.
  - **Mapa de Actividad Semanal:** Un mapa de calor que muestra las horas de mayor actividad.
  - **Actividad Reciente:** Un feed en tiempo real de las últimas acciones de los usuarios.
- **Diseño Responsivo:** Totalmente adaptable a cualquier tamaño de pantalla, desde móviles hasta monitores de escritorio grandes.
- **Tema Moderno:** Un tema oscuro elegante con una paleta de colores negro y azul-verde (cyan/teal) para una excelente legibilidad y estética.
- **Tipografía Profesional:** Usa las fuentes Montserrat para encabezados y Roboto para el cuerpo del texto, importadas desde Google Fonts.

---

## 🚀 Pila Tecnológica

- **Framework:** [React](https://reactjs.org/)
- **Lenguaje:** [TypeScript](https://www.typescriptlang.org/)
- **Estilos:** [Tailwind CSS](https://tailwindcss.com/)
- **Gráficos:** [Recharts](https://recharts.org/)
- **Módulo Bundler:** Vite (implícito en el entorno de desarrollo)

---

## 📁 Estructura de Archivos

El proyecto está organizado de la siguiente manera para facilitar la mantenibilidad:

```
/
├── public/
├── src/
│   ├── components/
│   │   ├── charts/
│   │   ├── icons/
│   │   ├── ActivityHeatmap.tsx
│   │   ├── Dashboard.tsx
│   │   ├── KeyMetrics.tsx
│   │   ├── Navbar.tsx
│   │   ├── RecentActivity.tsx
│   │   └── Widget.tsx
│   ├── data/
│   │   └── mockData.ts   # Datos de simulación para los gráficos y widgets
│   ├── App.tsx           # Componente raíz de la aplicación
│   ├── index.tsx         # Punto de entrada de React
│   └── types.ts          # Definiciones de tipos de TypeScript
├── index.html            # HTML principal
└── metadata.json         # Metadatos de la aplicación
```

---

## 🎨 Personalización

### Cambiar Datos
Todos los datos de simulación se encuentran en `src/data/mockData.ts`. Puedes modificar este archivo para alimentar los widgets con tus propios datos. Las interfaces están definidas en `src/types.ts`.

### Modificar el Tema
El tema principal y las fuentes se configuran directamente en `index.html` dentro del script de configuración de Tailwind CSS y las importaciones de Google Fonts. Los colores específicos de los componentes se aplican mediante clases de Tailwind en cada archivo de componente.

---

## 🤖 Prompt para Recrear y Personalizar

Usa el siguiente prompt con una IA de desarrollo de frontend para generar un dashboard similar:

> "Actúa como un ingeniero frontend senior de clase mundial. Tu tarea es crear una aplicación de dashboard de CRM moderna, completamente funcional y visualmente atractiva.
>
> **Pila Tecnológica:**
> - Usa React con TypeScript.
> - Para los estilos, utiliza Tailwind CSS.
> - Para los gráficos, implementa la librería Recharts.
>
> **Características y Componentes:**
> 1.  Un componente `Dashboard` principal que organice los widgets en una cuadrícula responsiva.
> 2.  Un componente `Widget` reutilizable que sirva como contenedor, con un encabezado, un título y controles para permitir al usuario reordenar los widgets.
> 3.  Crea los siguientes widgets:
>     - **Métricas Clave:** Muestra 4 métricas importantes en tarjetas separadas.
>     - **Embudo de Conversión:** Usa un `FunnelChart` de Recharts.
>     - **Fuentes de Leads:** Usa un `PieChart` de Recharts.
>     - **Rendimiento de Campañas:** Usa un `BarChart` de Recharts.
>     - **Mapa de Actividad Semanal:** Crea una visualización tipo mapa de calor para la actividad.
>     - **Actividad Reciente:** Una lista de las últimas interacciones de los usuarios.
> 4.  Todos los datos deben ser de simulación, centralizados en un archivo `mockData.ts`.
>
> **Diseño UI/UX y Tema:**
> - Implementa un tema oscuro moderno. Usa un fondo negro o gris muy oscuro (ej. `#030712`).
> - Como colores de acento, utiliza una combinación vibrante de cian y verde azulado (teal).
> - Usa la fuente 'Montserrat' para encabezados y 'Roboto' para el texto del cuerpo, importadas desde Google Fonts.
> - El diseño debe ser completamente responsivo.
> - Agrega una barra de navegación superior (`Navbar`) que sea fija (`sticky`). Debe incluir el título del dashboard, enlaces de navegación y un avatar de usuario. En pantallas móviles, debe colapsar en un menú de hamburguesa.
>
> **Toques Finales:**
> Asegúrate de que todos los componentes tengan efectos `hover` suaves, buenas prácticas de accesibilidad y una apariencia limpia y profesional."
