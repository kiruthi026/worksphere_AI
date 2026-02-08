/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // I will add some custom colors based on the image description/vibe
                // The image has a dark sidebar (navy blueish) and light background
                sidebar: '#0f172a', // slate-900 like
                primary: '#3b82f6', // blue-500 like
                background: '#f3f4f6', // gray-100 like
            }
        },
    },
    plugins: [],
}
