# Proyecto Angular: Plataforma de Especies de Chile

## Descripción

Este proyecto consiste en una aplicación web desarrollada con Angular, orientada a la visualización de especies de flora y fauna de Chile.

La aplicación permite explorar distintas especies, visualizar su información en detalle y organizar el contenido mediante distintas opciones. Además, incorpora un formulario de contacto funcional y una estructura modular basada en buenas prácticas de desarrollo.

---

## Funcionalidades

### Página de inicio

* Navegación principal mediante barra superior (navbar)
* Acceso a las distintas secciones de la aplicación

### Página de especies

* Visualización de especies en formato de tarjetas
* Carrusel automático con especies destacadas
* Opciones de organización:

  * Orden alfabético
  * Orden por categoría (Flora y Fauna)

### Detalle de especie

* Vista individual de cada especie
* Información detallada:

  * Nombre
  * Categoría
  * Descripción
  * Imagen

### Catálogo

* Visualización estructurada de elementos disponibles
* Integración con servicios de productos

### Carrito

* Gestión de elementos seleccionados
* Uso de modelo `carrito-item`

### Página de contacto

* Formulario desarrollado con Reactive Forms
* Campos:

  * Nombre
  * Correo electrónico
  * RUT
  * Edad
  * Mensaje
* Validación de datos
* Confirmación de envío
* Almacenamiento mediante servicio

---

## Tecnologías utilizadas

* Angular
* TypeScript
* HTML
* CSS
* Reactive Forms

---

## Estructura del proyecto

```bash id="struc01"
src/
│
├── app/
│   ├── components/
│   │   └── navbar/
│   │
│   ├── models/
│   │   ├── especie.ts
│   │   ├── mensaje.ts
│   │   ├── carrito-item.ts
│   │
│   ├── pages/
│   │   ├── home/
│   │   ├── especies/
│   │   ├── detalle-especie/
│   │   ├── catalogo/
│   │   ├── contacto/
│   │
│   ├── services/
│   │   ├── especies.service.ts
│   │   ├── mensajes.service.ts
│   │   ├── productos.service.ts
│   │   ├── carrito.service.ts
```

---

## Instalación y ejecución

1. Clonar el repositorio:

```bash id="inst01"
git clone https://github.com/lucaco2212/proyecto-angular-especies.git
```

2. Instalar dependencias:

```bash id="inst02"
npm install
```

3. Ejecutar la aplicación:

```bash id="inst03"
ng serve
```

4. Abrir en el navegador:

```id="inst04"
http://localhost:4200/
```

---

## Objetivo del proyecto

El objetivo de este proyecto es aplicar conceptos fundamentales del desarrollo en Angular, tales como:

* Uso de componentes standalone
* Organización modular del código
* Implementación de servicios
* Definición de modelos de datos
* Manejo de formularios reactivos
* Configuración de rutas
* Separación de responsabilidades

---

## Autor

Lucas Antonio Covarrubias Gamonal

---

## Estado del proyecto

El sistema se encuentra funcional y cumple con los requerimientos principales. La estructura permite seguir incorporando mejoras y nuevas funcionalidades de forma escalable.
