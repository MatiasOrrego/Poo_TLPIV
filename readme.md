# Preguntas

## ¿Qué diferencias, ventajas y desventajas encontrarás entre usar funciones constructoras con prototype y usar class?

**Class tiene una sintaxis más moderna**, llega a ser más clara y parecido a otros lenguajes, en cambio las funciones Constructoras tiene una sintaxis más antigua, es menos legible.

**Ventajas de class:**
- Más legible

**Desventaja de Class:**
- Internamente sigue usando prototype.

**Ventajas de funciones constructoras:**
- Tiene un mejor control y flexibilidad

**Desventaja:**
- Tiene un código menos legible

## ¿Cuáles son las ventajas de usar getters y setters?

**Ventajas:**
- Nos permite proteger las propiedades ante acceso directo
- Los setter nos permiten validar datos antes de asignarlos
- Se puede hacer lógica personalizada

## ¿Qué problemas pueden surgir al modificar prototipos nativos como String?

Se puede tener conflictos con nombres, algún problema de rendimiento.

## Teniendo en cuenta un objeto personPrototype que contiene un método greet, ¿qué diferencias encontrarás entre asignar ese método directamente al prototype de una función constructora o usar Object.assign?

Utilizar el object.assign hace más rápido y limpio el código.
