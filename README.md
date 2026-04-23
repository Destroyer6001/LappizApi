# 🚀 API de Registro de Usuarios - Lappiz Low Code

API desarrollada en **NestJS (última versión)** para gestionar el registro de usuarios interesados en el nuevo servicio de desarrollo **Low Code de Lappiz**.

Esta aplicación permite capturar y validar información de potenciales clientes interesados en adoptar soluciones de desarrollo rápido, sin uso de base de datos (almacenamiento en memoria).

---

## 📌 Tecnologías utilizadas

* Node.js
* NestJS
* TypeScript
* class-validator

---

## 📂 Estructura del proyecto

```bash
src/
│
├── modules/
│   └── client/
│       ├── controller/
│       ├── service/
│       └── dto/
│
├── common/
│   ├── filters/
│   └── dto/
│
└── main.ts
```

---

## ⚙️ Requisitos previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

* Node.js (v18 o superior recomendado)
* npm o yarn

---

## 📥 Clonar el repositorio desde GitHub

```bash
git clone https://github.com/TU_USUARIO/TU_REPOSITORIO.git
```

```bash
cd TU_REPOSITORIO
```

---

## 📦 Instalación de dependencias

```bash
npm install
```

o con yarn:

```bash
yarn install
```

---

## ▶️ Ejecutar la aplicación

### Modo desarrollo

```bash
npm run start:dev
```

---

### Modo producción

```bash
npm run build
npm run start:prod
```

---

## 🌐 Endpoints disponibles

### 📌 Registrar usuario interesado

**POST** `/client/addPerson`

```json
{
  "name": "Juan Pérez",
  "email": "juan@email.com"
}
```

---

### 📌 Obtener lista de usuarios

**GET** `/client/getPersons`

---

## 🧪 Validaciones

La API implementa validaciones utilizando `class-validator`, asegurando:

* Campos requeridos
* Formato correcto de email
* Tipos de datos válidos

---

## 📦 Formato de respuesta

La API utiliza un DTO estándar para las respuestas:

```json
{
  "success": true,
  "message": "Operación exitosa",
  "data": {}
}
```

---

## ❌ Manejo de errores

Se implementa un manejo centralizado de errores para mantener respuestas consistentes:

```json
{
  "success": false,
  "message": "Descripción del error"
}
```

---

## 🧠 Descripción funcional

Esta API permite registrar usuarios interesados en el servicio de desarrollo **Low Code de Lappiz**, facilitando la captación de leads para futuras oportunidades comerciales.

> ⚠️ Nota: La información se almacena en memoria, por lo que se pierde al reiniciar la aplicación.

---

## 📄 Licencia

Este proyecto está bajo la licencia MIT.

---

## 👨‍💻 Autor

Desarrollado como parte de una prueba técnica / proyecto profesional.
