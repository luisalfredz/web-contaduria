# Sitio web de la Carrera de: INGENIERIA DE SISTEMAS

## 🛠️ Tecnologías Utilizadas

- [**Next.js**](https://nextjs.org/) (v.15): Framework basado en React que permite construir aplicaciones web modernas, eficientes y con capacidades de renderizado en el servidor.
- [**React**](https://reactjs.org/): Biblioteca de JavaScript para construir interfaces de usuario interactivas y dinámicas.
- [**Node.js**](https://nodejs.org/) (v.22): Entorno de ejecución para JavaScript, utilizado para desarrollar el backend de la aplicación.
- [**Shadcn**](https://ui.shadcn.com/): Biblioteca de componentes React personalizable, el cúal permite crear interfaces modernas y accesibles.
- [**Taiwind CSS**](https://tailwindcss.com/): (v.3 )framework de CSS utilitario que permite diseñar interfaces de usuario rápidamente usando clases predefinidas en lugar de escribir CSS manualmente.
- [**PDF.js**](https://www.npmjs.com/package/pdfjs-dist/): Libreria para manejo y previsualización de PDFs.
- [**Motiom**](https://motion.dev/): Libreria de javascript y React para animaciones.

## ⚙️ INSTALACIÓN  
Para la instalación, lee el archivo [/INSTALL.md](./INSTALL.md).


## 📁 Estructura del proyecto

```
src/
├── app/                    # Rutas y componentes de página (Next.js 15 App Router)
├── components/             # Componentes reutilizables
├── hooks/                  # Hooks personalizados
├── lib/                    # Utilidades
├── mocks/                  # Datos estaticos
├── types/                  # Tipos y interfaces globales
├── utils/                  # Utilidades y helpers
```

## 🎨 Personalización del diseño

Modifica los archivos en `src/app/globals.css` para personalizar los temas claro y oscuro:

```css
@layer base {
  :root {
    --background: hsl(224, 95%, 97%);
    --foreground: hsl(224, 95%, 5%);
    --card: hsl(0, 0%, 100%);
    --card-foreground: hsl(0, 0%, 3.9%);
    --popover: hsl(224, 95%, 97%);
    --popover-foreground: hsl(0, 0%, 3.9%);
    --primary: hsl(224, 95%, 44%);
    --primary-foreground: hsl(0, 0%, 98%);
    --secondary: hsl(0, 0%, 96.1%);
    --secondary-foreground: hsl(0, 0%, 9%);
    --muted: hsl(0, 0%, 96.1%);
    --muted-foreground: hsl(0, 1%, 21%);
    --accent: hsl(224, 95%, 92%);
    --accent-foreground: hsl(0, 0%, 9%);
    --destructive: hsl(0, 84.2%, 60.2%);
    --destructive-foreground: hsl(0, 0%, 98%);
    --border: hsl(0, 0%, 89.8%);
    --input: hsl(0, 0%, 89.8%);
    --ring: hsl(0, 0%, 3.9%);
    --chart-1: hsl(12, 76%, 61%);
    --chart-2: hsl(173, 58%, 39%);
    --chart-3: hsl(197, 37%, 24%);
    --chart-4: hsl(43, 74%, 66%);
    --chart-5: hsl(27, 87%, 67%);
    --radius: 0.5rem;
  }
  .dark {
    --background: hsl(240, 25%, 6%);
    --foreground: hsl(0, 0%, 98%);
    --card: hsl(240, 25%, 12%);
    --card-foreground: hsl(0, 0%, 98%);
    --popover: hsl(240, 25%, 6%);
    --popover-foreground: hsl(0, 0%, 98%);
    --primary: hsl(224, 95%, 55%);
    --primary-foreground: hsl(224, 95%, 98%);
    --secondary: hsl(0, 0%, 14.9%);
    --secondary-foreground: hsl(0, 0%, 98%);
    --muted: hsl(0, 0%, 14.9%);
    --muted-foreground: hsl(0, 0%, 63.9%);
    --accent: hsl(240, 25%, 10%);
    --accent-foreground: hsl(0, 0%, 98%);
    --destructive: hsl(0, 62.8%, 30.6%);
    --destructive-foreground: hsl(0, 0%, 98%);
    --border: hsl(0, 0%, 14.9%);
    --input: hsl(0, 0%, 14.9%);
    --ring: hsl(0, 0%, 83.1%);
    --chart-1: hsl(220, 70%, 50%);
    --chart-2: hsl(160, 60%, 45%);
    --chart-3: hsl(30, 80%, 55%);
    --chart-4: hsl(280, 65%, 60%);
    --chart-5: hsl(340, 75%, 55%);
  }
}
```

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor, sigue estas pautas:

1. Haz fork del repositorio
2. Crea una nueva rama (`git checkout -b feat/amazing-feature`)
3. Haz commit de tus cambios (`git commit -m 'feat: add amazing feature'`)
4. Haz push a la rama (`git push origin feat/amazing-feature`)
5. Abre un Pull Request

## 📞 Contacto

Para más información, contacta a: [Luis Canaviri](https://www.linkedin.com/in/luis-alfredo-cc?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app)
