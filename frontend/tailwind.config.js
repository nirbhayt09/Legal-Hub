/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#FFFBF0',
                primary: '#00A36C',
                'primary-dark': '#008558',
                'gold-accent': '#FFD700',
            },
        },
    },
    plugins: [],
}
