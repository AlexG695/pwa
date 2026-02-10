# Control de gastos diarios

Aplicación web tipo móvil desarrollada con React y Vite que permite registrar gastos del día, ver la lista de gastos y el total acumulado.

## Características

- Agregar gastos con:
  - Monto
  - Categoría (Comida, Transporte, Entretenimiento, Otros)
  - Nota opcional
- Ver la lista de gastos registrados.
- Ver el total de los gastos del día.
- Eliminar gastos individuales.
- Limpiar todos los gastos.
- Persistencia en `localStorage` (si recargas la página, los datos se mantienen).

## Tecnologías utilizadas

- React
- Vite
- HTML5
- CSS3
- JavaScript

## Estructura básica

- `src/App.jsx`: componente principal, maneja el estado de los gastos y el total.
- `src/components/GastoForm.jsx`: formulario para agregar nuevos gastos.
- `src/components/GastoList.jsx`: lista de gastos y botón para borrar.
- `src/styles.css`: estilos de la interfaz con diseño tipo app móvil.

## Cómo ejecutar el proyecto en local

1. Clonar este repositorio:

```bash
git clone https://github.com/AlexG695/pwa.git
cd pwa
```