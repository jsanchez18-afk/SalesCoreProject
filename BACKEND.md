# Backend Documentation 🔧

Documentación completa del backend NestJS.

## Tabla de Contenidos

- [Estructura](#estructura)
- [Módulos](#módulos)
- [Servicios](#servicios)
- [Controladores](#controladores)
- [Entities](#entities)
- [DTOs](#dtos)
- [Configuración](#configuración)
- [Base de Datos](#base-de-datos)

---

## Estructura

```
backend/
├── src/
│   ├── products/               # Módulo de productos
│   │   ├── dto/
│   │   │   ├── create-product.dto.ts
│   │   │   └── update-product.dto.ts
│   │   ├── product.entity.ts
│   │   ├── product.service.ts
│   │   ├── product.controller.ts
│   │   └── product.module.ts
│   ├── app.module.ts           # Módulo principal
│   ├── main.ts                 # Entry point
│   └── config/                 # Configuraciones (futuro)
├── dist/                       # Compilado
├── test/                       # Tests
├── .env                        # Variables de entorno
├── .env.example                # Plantilla
├── nest-cli.json               # Config NestJS CLI
└── tsconfig.json               # Config TypeScript
```

---

## Módulos

### ProductModule

Encapsula toda la lógica de productos.

```typescript
@Module({
  imports: [TypeOrmModule.forFeature([Product])],
  controllers: [ProductController],
  providers: [ProductService],
  exports: [ProductService],
})
export class ProductModule {}
```

**Responsabilidades:**
- Gestión de productos
- Validación de datos
- Control de stock
- Operaciones CRUD

---

## Servicios

### ProductService

Contiene toda la lógica de negocio relacionada con productos.

#### Métodos principales:

```typescript
// Obtener todos
async findAll(): Promise<Product[]>

// Obtener uno
async findOne(id: number): Promise<Product>

// Crear
async create(createProductDto: CreateProductDto): Promise<Product>

// Actualizar
async update(id: number, updateProductDto: UpdateProductDto): Promise<Product>

// Eliminar
async remove(id: number): Promise<{ success: boolean }>

// Disminuir stock
async decreaseStock(id: number, quantity: number): Promise<Product>
```

#### Ejemplo de uso:

```typescript
constructor(private productService: ProductService) {}

async getProduct(id: number) {
  return await this.productService.findOne(id);
}
```

---

## Controladores

### ProductController

Maneja las peticiones HTTP y delega en servicios.

#### Endpoints:

```typescript
@Controller('products')
export class ProductController {
  
  // GET /products
  @Get()
  findAll()
  
  // GET /products/:id
  @Get(':id')
  findOne(@Param('id') id: number)
  
  // POST /products
  @Post()
  create(@Body() createProductDto: CreateProductDto)
  
  // PUT /products/:id
  @Put(':id')
  update(@Param('id') id: number, @Body() updateProductDto: UpdateProductDto)
  
  // DELETE /products/:id
  @Delete(':id')
  remove(@Param('id') id: number)
  
  // POST /products/:id/sell
  @Post(':id/sell')
  sellProduct(@Param('id') id: number, @Body() body: { quantity: number })
}
```

---

## Entities

### Product

Representa un producto en la base de datos.

```typescript
@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;
  
  @Column({ type: 'varchar', length: 255 })
  name: string;
  
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;
  
  @Column({ type: 'int', default: 0 })
  stock: number;
  
  @Column({ type: 'text', nullable: true })
  description: string;
  
  @CreateDateColumn()
  createdAt: Date;
  
  @UpdateDateColumn()
  updatedAt: Date;
}
```

**Columnas:**
- `id` - Identificador único, autoincrementable
- `name` - Nombre del producto (máx 255 caracteres)
- `price` - Precio en COP (decimal 10,2)
- `stock` - Cantidad disponible
- `description` - Descripción opcional
- `createdAt` - Fecha de creación (automática)
- `updatedAt` - Última actualización (automática)

---

## DTOs

### CreateProductDto

Para crear un nuevo producto.

```typescript
export class CreateProductDto {
  name: string;           // Requerido
  price: number;          // Requerido
  stock: number;          // Requerido
  description?: string;   // Opcional
}
```

**Ejemplo:**
```json
{
  "name": "Laptop Dell XPS 13",
  "price": 3500000,
  "stock": 10,
  "description": "Laptop de alto rendimiento"
}
```

### UpdateProductDto

Para actualizar un producto (todos los campos opcionales).

```typescript
export class UpdateProductDto {
  name?: string;
  price?: number;
  stock?: number;
  description?: string;
}
```

---

## Configuración

### .env

```env
# Database
DATABASE_TYPE=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=tu_password
DATABASE_NAME=salescore_db

# Server
NODE_ENV=development
API_PORT=3000

# CORS
FRONTEND_URL=http://localhost:5173
```

### AppModule

```typescript
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DATABASE_HOST'),
        port: parseInt(configService.get('DATABASE_PORT')),
        username: configService.get('DATABASE_USER'),
        password: configService.get('DATABASE_PASSWORD'),
        database: configService.get('DATABASE_NAME'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: configService.get('NODE_ENV') === 'development',
      }),
    }),
    
    ProductModule,
  ],
})
export class AppModule {}
```

---

## Base de Datos

### Conexión

TypeORM se conecta automáticamente usando las variables de `.env`.

### Synchronize

En modo desarrollo (`NODE_ENV=development`), TypeORM sincroniza automáticamente las tablas.

En producción, debes usar migraciones.

### Crear Base de Datos

```bash
psql -U postgres

postgres=# CREATE DATABASE salescore_db;
postgres=# \q
```

### Ver Tablas

```bash
psql -U postgres -d salescore_db

salescore_db=# \dt
salescore_db=# SELECT * FROM products;
```

---

## Desarrollo

### Iniciar en Modo Watch

```bash
npm run start:dev
```

El servidor se reinicia automáticamente al detectar cambios.

### Compilar

```bash
npm run build
```

Genera la carpeta `dist/`.

### Tests

```bash
npm run test          # Ejecutar tests
npm run test:watch    # Modo watch
npm run test:cov      # Con cobertura
```

---

## Buenas Prácticas

1. ✅ Siempre valida inputs en DTOs
2. ✅ Usa tipos explícitos
3. ✅ Documenta funciones complejas
4. ✅ Manejo de errores consistente
5. ✅ Separación de responsabilidades
6. ✅ Inyección de dependencias

---

## Troubleshooting

### Error: "Cannot find module"

Asegúrate que:
- Instalaste dependencias: `npm install`
- Los nombres de las carpetas coinciden con los imports
- La carpeta `dist/` fue generada: `npm run build`

### Error: "Connection refused"

Verifica que PostgreSQL está corriendo:
```bash
# Windows
net start PostgreSQL-x64-xx

# Linux
sudo systemctl start postgresql

# macOS
brew services start postgresql
```

### Database not found

Crea la base de datos:
```bash
psql -U postgres
CREATE DATABASE salescore_db;
```

---

**Última actualización:** Octubre 2024
