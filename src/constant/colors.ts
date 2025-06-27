export const colors = {
    primary: "#4F46E5",
    secondary: "#6366F1",
    accent: "#818CF8",
    neutral: "#F3F4F6",
    "base-100": "#FFFFFF",
    info: "#3B82F6",
    success: "#10B981",
    warning: "#F59E0B",
    error: "#EF4444",
};

// ✅ ÚTIL PERO NO OBLIGATORIO: Type para autocompletado y validación
// Este tipo extrae automáticamente las claves del objeto colors
export type Color = keyof typeof colors;
// Resultado: "primary" | "secondary" | "accent" | "neutral" | "base-100" | "info" | "success" | "warning" | "error"

// 📝 CUÁNDO ES ÚTIL:
// 1. Para funciones que reciben nombres de colores como parámetros
// 2. Para validación en TypeScript
// 3. Para autocompletado en VS Code

// Ejemplo de uso (opcional):
// function getColorValue(colorName: Color): string {
//     return colors[colorName];
// }
// getColorValue("primary") // ✅ Válido
// getColorValue("invalid") // ❌ Error en TypeScript