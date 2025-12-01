/** @type {import('tailwindcss').Config} */
/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'sims-sky-start': '#7FD3FF',
                'sims-sky-end': '#FDFBFF',
                'sims-grass': '#2F7D45',
                'sims-road': '#323843',
                'sims-ui': '#FFFFFF',
                'sims-ui-border': '#E2E8F0',
                'sims-accent': '#00C896',
                'sims-danger': '#F97373',
                'sims-text': '#111827',
            }
        },
    },
    plugins: [],
}
