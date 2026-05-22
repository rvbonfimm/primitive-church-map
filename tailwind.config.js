/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                // Adiciona uma tipografia serifada clássica que combina com o tema histórico
                serif: ['Georgia', 'Cambria', '"Times New Roman"', 'Times', 'serif'],
            },
        },
    },
    plugins: [],
}
