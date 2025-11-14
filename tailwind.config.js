/** @type {import('tailwindcss').Config} */
export default {
    darkMode: "class",
    content: ["./index.html","./src/**/*.{html,js}"],
    theme: {
        extend: {
            colors: {
                primary: "#ffffff",
                secondary: "#282525",
                accent: "#d32b38"
            },
            fontFamily: {
                poppins: ["Poppins", 'sans-serif']
    }
        },
    },
    plugins: [],
}