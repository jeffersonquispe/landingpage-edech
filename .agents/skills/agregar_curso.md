# Skill: Agregar Nuevo Curso a NeuroAcademy

## Descripción
Este skill define el proceso y formato exacto para agregar un nuevo curso a la landing page de NeuroAcademy. Seguir esta guía garantiza consistencia visual y funcional con los cursos existentes.

---

## Archivos a Modificar

| Archivo | Cambio |
|---------|--------|
| `index.html` | Agregar tarjeta del curso en la sección `#cursos` |
| `index.html` | Agregar opción en el `<select>` del formulario de suscripción |

---

## Paso 1: Agregar la Tarjeta del Curso

Insertar un nuevo bloque `<!-- Curso N -->` dentro de `<div class="courses-grid">` en la sección `#cursos`, **después del último curso existente** y **antes del cierre** `</div>` del grid.

### Plantilla HTML

```html
<!-- Curso N -->
<div class="course-card animate-on-scroll" data-delay="DELAY">
    <div class="course-badge BADGE_CLASS">NIVEL</div>
    <div class="course-icon">EMOJI</div>
    <h3>TITULO_DEL_CURSO</h3>
    <p>DESCRIPCION_BREVE</p>
    <div class="course-meta">
        <span>📅 DURACION</span>
        <span>📦 NUM_MODULOS módulos</span>
    </div>
    <div class="course-price"><span class="price-old">$PRECIO_ORIGINAL</span><span class="price-current">$PRECIO_ACTUAL</span></div>
    <button class="btn-syllabus" data-course="INDICE">Ver Temario ↓</button>
    <div class="syllabus">
        <ul>
            <li>Módulo 1: Tema</li>
            <li>Módulo 2: Tema</li>
            <li>Módulo 3: Tema</li>
            <!-- Agregar tantos <li> como módulos tenga el curso -->
        </ul>
    </div>
</div>
```

### Variables a Reemplazar

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `N` | Número secuencial del curso | `5` |
| `DELAY` | Delay de animación (incrementar 150ms por curso) | `600` (si hay 4 cursos: 0, 150, 300, 450, siguiente es 600) |
| `BADGE_CLASS` | Clase CSS del badge según nivel | `badge-basic`, `badge-inter`, `badge-adv` |
| `NIVEL` | Texto del badge | `Básico`, `Intermedio`, `Avanzado` |
| `EMOJI` | Emoji representativo del curso | `🧠`, `⚡`, `🤖`, `🚀` |
| `TITULO_DEL_CURSO` | Nombre del curso | `Google Antigravity para Developers` |
| `DESCRIPCION_BREVE` | Descripción en 1-2 líneas | `Explora las APIs experimentales de Google...` |
| `DURACION` | Duración en semanas | `10 semanas` |
| `NUM_MODULOS` | Cantidad de módulos | `8` |
| `PRECIO_ORIGINAL` | Precio tachado (sin descuento) | `349` |
| `PRECIO_ACTUAL` | Precio con descuento | `179` |
| `INDICE` | Índice del curso (0-based) | `4` (si ya hay 4 cursos: 0,1,2,3) |

### Clases de Badge Disponibles

| Clase | Color | Uso |
|-------|-------|-----|
| `badge-basic` | Verde | Cursos de nivel básico/principiante |
| `badge-inter` | Azul/Cyan | Cursos de nivel intermedio |
| `badge-adv` | Púrpura/Violeta | Cursos de nivel avanzado |

---

## Paso 2: Agregar Opción en el Formulario

En la sección `#suscripcion`, dentro del `<select id="subCourse">`, agregar una nueva `<option>` **después de la última opción existente** y **antes del cierre** `</select>`:

```html
<option value="SLUG_CURSO">TITULO_DEL_CURSO</option>
```

### Variables

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `SLUG_CURSO` | Identificador en kebab-case | `google-antigravity` |
| `TITULO_DEL_CURSO` | Nombre completo del curso | `Google Antigravity para Developers` |

---

## Paso 3: Verificación

Después de agregar el curso, verificar:

1. ✅ La tarjeta se muestra correctamente en la grilla de cursos
2. ✅ El botón "Ver Temario" despliega/oculta el listado de módulos
3. ✅ La animación de scroll funciona (clase `animate-on-scroll`)
4. ✅ El nuevo curso aparece en el dropdown del formulario de suscripción
5. ✅ El `data-course` index es secuencial y no se repite
6. ✅ El `data-delay` incrementa en 150ms respecto al curso anterior

---

## Notas Importantes

- **No se necesita modificar `main.js`**: El JavaScript usa `querySelectorAll` para los botones de temario y funciona automáticamente con nuevos cursos.
- **No se necesita modificar `styles.css`**: Las clases CSS existentes (`course-card`, `course-badge`, `btn-syllabus`, `syllabus`, etc.) se aplican automáticamente.
- **Responsive**: La grilla CSS se adapta automáticamente al agregar más tarjetas.
- **El grid de cursos** usa `courses-grid` que ya maneja layouts de 1-4+ columnas según el viewport.

---

## Ejemplo Completo: Curso "Google Antigravity para Developers"

```html
<!-- Curso 4 -->
<div class="course-card animate-on-scroll" data-delay="450">
    <div class="course-badge badge-inter">Intermedio</div>
    <div class="course-icon">🚀</div>
    <h3>Google Antigravity para Developers</h3>
    <p>Explora las APIs experimentales de Google, integra servicios de IA en la nube y construye aplicaciones escalables con las herramientas del ecosistema Google.</p>
    <div class="course-meta">
        <span>📅 10 semanas</span>
        <span>📦 8 módulos</span>
    </div>
    <div class="course-price"><span class="price-old">$349</span><span class="price-current">$179</span></div>
    <button class="btn-syllabus" data-course="3">Ver Temario ↓</button>
    <div class="syllabus">
        <ul>
            <li>Introducción al ecosistema Google Cloud & AI</li>
            <li>Google Cloud Platform: Compute, Storage & Networking</li>
            <li>Vertex AI y AutoML en la práctica</li>
            <li>APIs de Google: Gemini, Vision, Natural Language</li>
            <li>Firebase & Cloud Functions para backends inteligentes</li>
            <li>MLOps con Google Cloud: pipelines y despliegue</li>
            <li>Google Kubernetes Engine para apps de IA en producción</li>
            <li>Proyecto: plataforma full-stack con Gemini API & Cloud Run</li>
        </ul>
    </div>
</div>
```

Y en el formulario:
```html
<option value="google-antigravity">Google Antigravity para Developers</option>
```
