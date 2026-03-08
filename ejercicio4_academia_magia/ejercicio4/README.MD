# Ejercicio 4: La Academia de Magia 🧙

## Descripción
Sistema de calificación para los aprendices de la Academia de Hechicería. Evalúa tres materias y determina si el aprendiz aprueba, reprueba o gana la Orden de Merlín.

## Lógica del negocio
- **Materias evaluadas:** Pociones, Encantamientos y Defensa (notas de 0 a 100).
- **Aprobación:** promedio ≥ 70 **y** ninguna materia con nota < 50.
- **Fracaso crítico:** si alguna materia tiene nota < 50, el aprendiz reprueba aunque su promedio sea alto.
- **Orden de Merlín:** si las tres materias tienen nota exacta de 100.
- Al finalizar se muestra cuántos aprobaron, cuántos reprobaron y quiénes obtuvieron mención honorífica.

## Cómo ejecutar
1. Abre el archivo `index.html` en tu navegador.
2. Haz clic en el botón **"Iniciar programa"**.
3. Ingresa el nombre del aprendiz y sus calificaciones cuando el sistema lo solicite.
4. Usa `confirm()` para indicar si deseas calificar otro aprendiz.
5. Abre la consola del navegador **(F12 → Console)** para ver el resumen final.

## Estructura del proyecto
```
EJERCICIO4/
├── .vscode/
├── public/
├── src/
│   ├── css/
│   │   └── styles.css
│   ├── html/
│   └── js/
│       └── ejercicio4_academia_magia.js
├── index.html
└── README.MD
```

## Autor
Didier Alexande Chavarriaga Cuartas
Segundo semestre - Auxiliar Programación
Cesde
