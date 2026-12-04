# Instalacion

```cmd
npm install
```

# Variables de entorno

Copia `.env.example` a `.env` y ajusta si hace falta

# Compilar y ejecutar

1. Compila el proyecto:

   ```cmd
   npx tsc
   ```

   Esto genera todo en `build/`. **No borres `build/package.json`** — contiene `{"type":"commonjs"}` y es necesario porque el `package.json` raíz tiene `"type":"module"`
2. Corre las migraciones 
3. Levanta el servidor:

   ```cmd
   node build/app.js
   ```

# Migraciones

Las migraciones viven en `src/migrations/` y se ejecutan contra el `DataSource` ya compilado en `build/src/data-source.js`
Antes de correr cualquier comando de migración, recuerda compilar primero (`npx tsc`) si cambiaste algo en `src/`.

**Aplicar migraciones pendientes:**

```cmd
node node_modules/typeorm/cli.js migration:run -d build/src/data-source.js
```
