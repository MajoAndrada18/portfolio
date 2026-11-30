# Portfolio Majo

Sitio estático: HTML + CSS + JavaScript, sin frameworks ni build.

```
portfolio/
├── index.html   → contenido
├── styles.css   → diseño (el color principal está en --acento)
├── script.js    → menú en celular, año del pie
├── cv.pdf       → agregalo vos
└── img/         → creala vos: foto.jpg, giorgini.png, etc.
```

## Antes de publicar: completar

Buscá los `[...]` y los `TU-USUARIO` en `index.html`:

- [ ] Foto: reemplazá `<div class="placeholder placeholder--foto">` por `<img src="img/foto.jpg" alt="Foto de Majo">`
- [ ] Capturas de los proyectos (mismo cambio, con la clase de cada placeholder)
- [ ] Carrera y año en Trayectoria
- [ ] Links de LinkedIn, GitHub, repositorios y "Caso de estudio"
- [ ] WhatsApp: `https://wa.me/549` + código de área sin 0 + número sin 15
- [ ] Email en el `mailto:`
- [ ] `cv.pdf` en la carpeta

## Probarlo en tu compu

Abrí la carpeta en VS Code y usá **Live Server** (clic derecho en `index.html` → Open with Live Server).

## Publicarlo gratis

**Opción A: Netlify (la más rápida)**
1. Entrá a app.netlify.com/drop
2. Arrastrá la carpeta completa
3. Listo: te da un link `algo.netlify.app` (lo podés renombrar en Site settings)

**Opción B: GitHub + Vercel o Netlify (recomendada)**
1. Subí la carpeta a un repo nuevo en GitHub
2. En Vercel o Netlify: "Add new project" → elegí el repo → Deploy
3. Cada vez que hagas `git push`, la página se actualiza sola

**Opción C: GitHub Pages**
1. Repo en GitHub → Settings → Pages
2. Source: rama `main`, carpeta `/ (root)` → Save
3. Queda en `tu-usuario.github.io/nombre-repo`

## Conectar un dominio propio (más adelante)

1. Comprá el dominio (.com.ar en nic.ar, o .com en un registrador)
2. En Netlify/Vercel: Domains → Add domain → seguí los pasos
3. Cargá los registros DNS que te indiquen (en NIC Argentina se hace desde "Delegar")
4. El HTTPS lo activan solos y gratis
