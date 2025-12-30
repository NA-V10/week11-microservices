/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
            },
            colors: {
                brand: {
                    50: '#f0f4ff',
                    100: '#e1e9ff',
                    200: '#bfd1ff',
                    300: '#94aeff',
                    400: '#6481ff',
                    500: '#3e52ff', // Main accent
                    600: '#2633ff',
                    700: '#1c26e6',
                    800: '#1821bc',
                    900: '#1b2293',
                    950: '#0f1257',
                },
                surface: {
                    50: '#fafafa',
                    100: '#f5f5f5',
                    200: '#e5e5e5',
                    800: '#262626',
                    900: '#171717',
                    950: '#0a0a0a',
                }
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'subtle-zoom': 'subtle-zoom 20s infinite alternate',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                'subtle-zoom': {
                    '0%': { transform: 'scale(1)' },
                    '100%': { transform: 'scale(1.05)' },
                }
            },
            boxShadow: {
                'premium': '0 20px 50px -12px rgba(0, 0, 0, 0.05)',
                'accent': '0 10px 30px -5px rgba(62, 82, 255, 0.2)',
            }
        },
    },
    plugins: [],
}
