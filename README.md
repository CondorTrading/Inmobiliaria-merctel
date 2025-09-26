# Inmobiliaria Merctel - Sistema Inmobiliario Completo

Un sistema inmobiliario completo desarrollado con HTML, CSS y JavaScript vanilla, que incluye panel administrativo, sistema de agentes vendedores, gestión de propiedades y autenticación de usuarios.

## 🏠 Características Principales

### 🎯 Funcionalidades del Sitio Web
- **Página Principal**: Diseño moderno y responsive con hero section y propiedades destacadas
- **Búsqueda Avanzada**: Filtros por ubicación, tipo, precio, dormitorios, baños y características
- **Catálogo de Propiedades**: Vista en cuadrícula y lista con paginación
- **Detalles de Propiedades**: Modal con galería de imágenes, descripción completa y características
- **Solicitud de Visitas**: Formulario integrado para programar visitas
- **Multiidioma**: Soporte para español e inglés
- **Multimoneda**: Conversión entre DOP y USD
- **WhatsApp Integration**: Botón flotante para contacto directo

### 👨‍💼 Panel de Agentes
- **Dashboard Personalizado**: Estadísticas de propiedades, ventas y comisiones
- **Gestión de Propiedades**: CRUD completo de propiedades asignadas
- **Base de Clientes**: Administración de clientes y historial de interacciones
- **Calendario de Visitas**: Programación y seguimiento de visitas
- **Sistema de Ventas**: Registro de ventas y cálculo de comisiones
- **Gestión de Licencias**: Control de planes y renovaciones
- **Perfil de Agente**: Actualización de información personal y profesional

### 🔧 Panel Administrativo
- **Dashboard Ejecutivo**: Métricas generales del sistema
- **Gestión de Propiedades**: Administración completa del catálogo
- **Gestión de Agentes**: Control de agentes vendedores y sus licencias
- **Base de Clientes**: Administración centralizada de clientes
- **Calendario de Visitas**: Vista global de todas las visitas programadas
- **Sistema de Pagos**: Gestión de pagos y comisiones
- **Reportes**: Generación de reportes detallados
- **Configuración**: Ajustes del sistema y planes de licencias

### 🔐 Sistema de Autenticación
- **Login Seguro**: Autenticación con validación de credenciales
- **Registro de Agentes**: Formulario completo de registro con validaciones
- **Roles de Usuario**: Administrador y Agente con permisos diferenciados
- **Cuentas Demo**: Acceso rápido para pruebas del sistema
- **Recuperación de Contraseña**: Sistema de recuperación (en desarrollo)

## 🚀 Instalación y Uso

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional para desarrollo)

### Instalación
1. Clona o descarga el proyecto
2. Abre `index.html` en tu navegador
3. Para desarrollo local, usa un servidor web:
   ```bash
   # Con Python
   python -m http.server 8000
   
   # Con Node.js
   npx serve .
   
   # Con PHP
   php -S localhost:8000
   ```

### Acceso al Sistema

#### Panel de Control Central
- **URL**: `admin-panel.html`
- **Acceso**: Click en "Panel" en el header del sitio principal
- **Funcionalidad**: Portal unificado para todos los usuarios del sistema

#### Cuentas Demo Disponibles

**Administradores:**
- **Admin Principal**: `admin` / `admin123` (Acceso completo)
- **Supervisor**: `supervisor` / `super123` (Acceso limitado)
- **Gerente**: `manager` / `manager123` (Acceso limitado)

**Agentes:**
- **Juan Pérez**: `juan.perez@inmobiliariaelite.es` / `agent123`
- **María García**: `maria.garcia@inmobiliariaelite.es` / `agent123`
- **Carlos López**: `carlos.lopez@inmobiliariaelite.es` / `agent123`

#### Gestión de Usuarios
- **URL**: `users.html`
- **Funcionalidad**: Ver todos los usuarios y acceder rápidamente a diferentes secciones

## 📁 Estructura del Proyecto

```
inmobiliaria-merctel/
├── index.html                 # Página principal
├── admin-panel.html          # Panel de control central
├── users.html                # Gestión de usuarios
├── propiedades.html          # Catálogo de propiedades
├── login.html                # Página de inicio de sesión
├── register.html             # Registro de agentes
├── dashboard.html             # Panel de agente
├── admin/
│   └── index.html            # Panel administrativo
├── assets/
│   ├── css/
│   │   └── main.css          # Estilos principales
│   └── js/
│       ├── main.js           # JavaScript principal
│       ├── auth.js           # Sistema de autenticación
│       ├── admin.js          # Panel administrativo
│       ├── admin-panel.js   # Panel de control central
│       ├── dashboard.js      # Panel de agente
│       └── properties.js     # Gestión de propiedades
└── README.md                 # Documentación
```

## 🎨 Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**: Estilos modernos con Tailwind CSS
- **JavaScript ES6+**: Funcionalidad interactiva
- **Font Awesome**: Iconografía
- **Swiper.js**: Galería de imágenes
- **Chart.js**: Gráficos y estadísticas
- **OpenStreetMap**: Integración de mapas

## 🔧 Funcionalidades Técnicas

### Sistema de Filtros
- Búsqueda por palabra clave
- Filtros por ubicación, tipo y precio
- Selección de dormitorios y baños
- Características específicas (piscina, garaje, etc.)
- Persistencia de filtros en URL

### Gestión de Estado
- LocalStorage para datos de sesión
- Estado reactivo de la interfaz
- Sincronización entre componentes

### Responsive Design
- Diseño adaptable a todos los dispositivos
- Navegación móvil optimizada
- Componentes flexibles

### Accesibilidad
- Navegación por teclado
- Etiquetas semánticas
- Contraste adecuado
- Textos alternativos

## 📊 Sistema de Licencias

### Planes Disponibles
- **Básico**: 3 propiedades por año - RD$ 2,500
- **Intermedio**: 10 propiedades por año - RD$ 5,000
- **Avanzado**: 50 propiedades por año - RD$ 25,000

### Características de Licencias
- Control de propiedades restantes
- Fechas de expiración
- Renovación automática
- Historial de licencias

## 🔒 Seguridad

- Validación de formularios en frontend y backend
- Sanitización de datos de entrada
- Autenticación basada en roles
- Sesiones seguras con LocalStorage
- Validación de contraseñas robustas

## 🚧 Próximas Mejoras

- [ ] Integración con API backend real
- [ ] Base de datos persistente
- [ ] Sistema de notificaciones en tiempo real
- [ ] Integración con servicios de pago
- [ ] Aplicación móvil
- [ ] Sistema de chat en vivo
- [ ] Integración con redes sociales
- [ ] SEO optimizado
- [ ] PWA (Progressive Web App)

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Contacto

**Inmobiliaria Merctel**
- Email: info@inmobiliariaelite.es
- Teléfono: +1 809 123 4567
- Dirección: Av. Winston Churchill 95, Santo Domingo, República Dominicana

## 🙏 Agradecimientos

- Tailwind CSS por el framework de estilos
- Font Awesome por los iconos
- Swiper.js por la galería de imágenes
- Chart.js por las gráficas
- OpenStreetMap por los mapas

---

**Desarrollado con ❤️ para Inmobiliaria Merctel**
