# Social Media - CRUD de Posts

Una aplicación web desarrollada en Node.js con Express y MongoDB que permite gestionar posts en una red social básica.

## 🚀 Características

- **CRUD completo de Posts**: Crear, leer, actualizar y eliminar posts
- **Gestión de usuarios**: Sistema de usuarios con validaciones
- **Interfaz moderna**: Diseño responsivo con Materialize CSS
- **Validaciones robustas**: Validaciones tanto en frontend como backend
- **Arquitectura en capas**: Separación clara de responsabilidades

## 🛠️ Tecnologías Utilizadas

- **Backend**: Node.js, Express.js
- **Base de datos**: MongoDB con Mongoose
- **Frontend**: EJS (templates), Materialize CSS
- **Arquitectura**: Patrón MVC con capas (Controller-Service-Repository)

## 📋 Requisitos del Sistema

- Node.js (versión 14 o superior)
- MongoDB (local o en la nube)
- npm o yarn

## ⚙️ Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/Vania-0731/mongo-node
   cd mongo-node
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   # Crear archivo .env en la raíz del proyecto
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/social_media
   ```

4. **Iniciar MongoDB**
   - Asegúrate de que MongoDB esté ejecutándose en tu sistema
   - O configura la URI de tu instancia en la nube

5. **Ejecutar la aplicación**
   ```bash
   npm run dev
   ```

6. **Acceder a la aplicación**
   - Abrir navegador en: `http://localhost:3000`

## 📁 Estructura del Proyecto

```
mongo-node/
├── src/
│   ├── controllers/
│   │   └── postController.js      # Lógica de control de posts
│   ├── models/
│   │   ├── Post.js               # Modelo de Post con Mongoose
│   │   └── User.js               # Modelo de User con Mongoose
│   ├── repositories/
│   │   ├── postRepository.js     # Acceso a datos de posts
│   │   └── userRepository.js     # Acceso a datos de usuarios
│   ├── services/
│   │   └── postService.js        # Lógica de negocio de posts
│   ├── routes/
│   │   ├── home.routes.js        # Rutas principales
│   │   └── post.routes.js        # Rutas de posts
│   ├── views/
│   │   ├── posts/
│   │   │   ├── create.ejs        # Formulario de creación
│   │   │   └── edit.ejs          # Formulario de edición
│   │   ├── posts.ejs             # Lista de posts
│   │   └── home.ejs              # Página principal
│   └── db/
│       └── database.js           # Configuración de MongoDB
├── app.js                        # Archivo principal de la aplicación
├── package.json                  # Dependencias y scripts
└── README.md                     # Este archivo
```

## 🗄️ Modelos de Datos

### Usuario (User)
- **name**: String
- **lastName**: String
- **age**: Number (mínimo 18, requerido)
- **phoneNumber**: String
- **email**: String (único)
- **password**: String (mínimo 8 caracteres, requerido)
- **createdAt**: Date (automático)

### Post
- **title**: String (5-30 caracteres, requerido)
- **content**: String (mínimo 10 caracteres, requerido)
- **hashtags**: Array de Strings
- **imageUrl**: String (opcional)
- **user**: ObjectId (referencia a User)
- **createdAt**: Date (automático)
- **updatedAt**: Date

## 🛣️ Rutas Disponibles

### Posts
- `GET /posts` - Listar todos los posts
- `GET /posts/create` - Mostrar formulario de creación
- `POST /posts` - Crear nuevo post
- `GET /posts/:id/edit` - Mostrar formulario de edición
- `POST /posts/:id/update` - Actualizar post
- `POST /posts/:id/delete` - Eliminar post

### Home
- `GET /` - Página principal

## 🎯 Funcionalidades Implementadas

### ✅ CRUD de Posts
- **Crear**: Formulario con validaciones para crear nuevos posts
- **Leer**: Lista todos los posts con información del autor
- **Actualizar**: Editar posts existentes manteniendo datos originales
- **Eliminar**: Eliminar posts con confirmación

### ✅ Validaciones
- **Frontend**: Validaciones HTML5 en formularios
- **Backend**: Validaciones Mongoose en modelos
- **Manejo de errores**: Mensajes amigables para el usuario

### ✅ Interfaz de Usuario
- **Diseño responsivo**: Compatible con dispositivos móviles
- **Mensajes de feedback**: Confirmaciones de éxito y error
- **Navegación intuitiva**: Enlaces entre páginas

## 🚨 Configuración Inicial de Usuarios

**IMPORTANTE**: Para probar la aplicación, es necesario crear al menos un usuario manualmente en MongoDB, ya que **no se implementó un módulo de registro/creación de usuarios** en esta versión del proyecto.

### ¿Por qué crear usuarios manualmente?

- El CRUD de posts requiere un `userId` válido para funcionar
- No se desarrolló un sistema de registro de usuarios en esta entrega
- Los posts necesitan estar asociados a un usuario existente
- Esta es una limitación conocida del proyecto actual

### Cómo crear un usuario:

```javascript
// En MongoDB Compass o mongo shell:
db.users.insertOne({
  name: "Juan",
  lastName: "Pérez",
  age: 25,
  phoneNumber: "123456789",
  email: "juan@email.com",
  password: "12345678",
  createdAt: new Date()
})
```

### Pasos para usar la aplicación:

1. **Crear el usuario** usando el código anterior
2. **Copiar el ID** que MongoDB devuelve (ejemplo: `507f1f77bcf86cd799439011`)
3. **Usar ese ID** en el campo "ID del Usuario" al crear posts
4. **¡Listo!** Ya puedes crear, editar y eliminar posts

### Nota para futuras versiones:
Una mejora importante sería implementar un CRUD completo de usuarios con formularios de registro y login para hacer la aplicación completamente funcional sin necesidad de crear usuarios manualmente.

## 📝 Scripts Disponibles

```bash
npm start          # Iniciar aplicación en producción
npm run dev        # Iniciar aplicación en modo desarrollo
```

## 🐛 Solución de Problemas

### Error: "Usuario no encontrado"
- Asegúrate de crear un usuario en MongoDB antes de crear posts
- Verifica que el userId en el formulario sea correcto

### Error: "Post no encontrado"
- Verifica que el post existe en la base de datos
- Asegúrate de que el ID del post en la URL sea válido

### Error de conexión a MongoDB
- Verifica que MongoDB esté ejecutándose
- Revisa la URI de conexión en el archivo .env

## 👨‍💻 Desarrollo

### Arquitectura
El proyecto sigue una arquitectura en capas:
- **Controllers**: Manejan las peticiones HTTP
- **Services**: Contienen la lógica de negocio
- **Repositories**: Acceden a los datos
- **Models**: Definen la estructura de datos

### Próximas Mejoras
- Sistema de autenticación y sesiones
- CRUD completo de usuarios
- Subida de archivos para imágenes
- Sistema de comentarios en posts
- Paginación de resultados

## 📄 Licencia

Este proyecto es parte de un laboratorio académico de Desarrollo de Aplicaciones Web Avanzadas.

## 👥 Autor

Desarrollado como parte del curso de Desarrollo de Aplicaciones Web Avanzadas - TECSUP
