# Manual de instalación

## 1. Requerimientos

| Nombre   | Versión | Descripción                            | Instalación            |
| -------- | ------- | -------------------------------------- | ---------------------- |
| `NodeJS` | ^23     | Entorno de programación de JavaScript. | https://nodejs.org/en/ |
| `NPM`    | ^10     | Gestor de paquetes de NodeJS.          | Se instala con node js |

## 2. Instalación

### Clonación del proyecto

```bash
# Clonación del proyecto
git clone https://gitlab.com/utic2025/web-contaduria.git

# Ingresamos dentro de la carpeta del proyecto
cd web-contaduria
```

### Instalación de dependencias

```bash
# Instalamos dependencias de NPM
npm install
```

### Archivos de configuración.

Copiar el `.env.example` y modificar los valores que sean necesarios (para más detalles revisa la sección **Variables
de entorno**).

```bash
# copia el archivo (Linux)
cp .env.example .env 

# o en WINDOWS
copy .env.example .env 
```

### Despliegue de la aplicación

```bash
# Ejecución en modo DESARROLLO
npm run dev

# Ejecución en modo PRODUCCIÓN
npm run build
npm run start
```

### Variables de entorno


| Variable                     | Valor por defecto                      | Descripción                                           |
| ---------------------------- | -------------------------------------- | ----------------------------------------------------- |
| `NEXT_PUBLIC_APP_NAME`       | `Contaduria Pública`                   | Nombre de la aplicación.                             |
| `NEXT_PUBLIC_API_URL`        | `https://serviciopagina.upea.bo`       | URL base del backend para las solicitudes a la API.  |
| `NEXT_PUBLIC_INSTITUCION_ID` | `7`                                    | ID de la institución asociada a la aplicación.       |
| `NEXT_PUBLIC_CARRERA_ID`     | `1`                                    | ID de la carrera asociada dentro de la institución.  |
| `NEXT_PUBLIC_ACREDITACION`   | `false`                                | Boleano que indica si la carrera esta acreditada.  |

