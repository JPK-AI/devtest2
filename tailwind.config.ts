import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: "class",
    content: [
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            backgroundImage: {
                "glass-gradient": "linear-gradient(to bottom right, rgba(255, 255, 255, 0.05), transparent)",
                "linear-glow": "conic-gradient(from 230.29deg at 51.63% 52.16%, #2E5BFF 0deg, #000000 67.5deg, #000000 198.75deg, #2E5BFF 251.25deg, #2E5BFF 301.88deg, #2E5BFF 360deg)",
            },
        },
    },
    plugins: [],
};

export default config;
