# Contribuir a SalesCoreProject

¡Gracias por tu interés en contribuir! 🙏

Este documento proporciona directrices y pasos para contribuir al proyecto.

## Requisitos Previos

- Git instalado
- Node.js 18+
- PostgreSQL 12+
- Familiaridad con TypeScript, React y NestJS

## Flujo de Contribución

### 1. Fork el Repositorio

Haz click en "Fork" en la esquina superior derecha de GitHub.

### 2. Clona tu Fork

```bash
git clone https://github.com/tu-usuario/SalesCoreProject.git
cd SalesCoreProject
```

### 3. Crea una Rama

```bash
git checkout -b feature/nombre-descriptivo
```

Convenciones de nombres:
- `feature/nueva-funcionalidad`
- `fix/correccion-de-bug`
- `docs/mejora-documentacion`
- `refactor/reorganizar-codigo`

### 4. Instala Dependencias

```bash
npm install
```

### 5. Realiza tus Cambios

- Sigue el estilo de código del proyecto
- Escribe código limpio y bien documentado
- Crea commits descriptivos

### 6. Testing Local

```bash
# Backend
npm run lint:backend
npm run test:backend

# Frontend
npm run lint:frontend

# Verifica que compila
npm run build:backend
npm run build:frontend
```

### 7. Commit

```bash
git add .
git commit -m "tipo: descripción breve

descripción detallada aquí si es necesario"
```

Formatos de commit:
- `feat: agregar nueva funcionalidad`
- `fix: corregir bug en...`
- `docs: actualizar documentación`
- `style: cambios de formato`
- `refactor: reorganizar código`
- `test: agregar tests`

### 8. Push a tu Fork

```bash
git push origin feature/nombre-descriptivo
```

### 9. Crea un Pull Request

En GitHub:
1. Ve a tu fork
2. Haz click en "Compare & pull request"
3. Llena el template del PR
4. Describe qué cambios hiciste y por qué

## Estándares de Código

### Backend (TypeScript/NestJS)

```typescript
// ✅ Bueno - Usa tipos explícitos
async findOne(id: number): Promise<Product> {
  return this.productRepository.findOneBy({ id });
}

// ❌ Malo - Sin tipos
async findOne(id) {
  return this.productRepository.findOneBy({ id });
}
```

### Frontend (React)

```jsx
// ✅ Bueno - Componentes funcionales y hooks
function ProductList() {
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    fetchProducts();
  }, []);
  
  return <div>{/* JSX */}</div>;
}

// ❌ Malo - Sin comentarios ni estructura
function ProductList() { ... }
```

### Comentarios

```typescript
/**
 * Descripción clara de la función
 * @param id Product ID
 * @returns Promise<Product>
 * @throws NotFoundException si no existe
 */
```

## Estructura de Carpetas

**Backend:**
```
src/
├── products/
│   ├── dto/
│   ├── product.entity.ts
│   ├── product.service.ts
│   ├── product.controller.ts
│   └── product.module.ts
```

**Frontend:**
```
src/
├── components/
├── pages/
├── hooks/
├── utils/
├── App.jsx
└── main.jsx
```

## Buenas Prácticas

1. ✅ Un commit = un cambio lógico
2. ✅ Commits descriptivos y en inglés (cuando sea posible)
3. ✅ Pruebas locales antes de push
4. ✅ Sin console.log en el código final
5. ✅ Usa Prettier para formato
6. ✅ Documenta cambios importantes

## Proceso de Revisión

1. Tu PR será revisado por mantenedores
2. Se pueden pedir cambios
3. Una vez aprobado, será mergeado a `main`

## Reportar Bugs

Crea un issue con:
- Descripción clara
- Pasos para reproducir
- Resultado esperado vs actual
- Entorno (versiones, SO)

## Preguntas

- Crea una "Discussion" en GitHub
- O abre un issue etiquetado como "question"

---

**¡Gracias por contribuir a SalesCoreProject!** 🎉
