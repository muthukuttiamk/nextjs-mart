import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: "class",
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Flipkart Blue Theme
                primary: {
                    DEFAULT: "#2874F0", // Flipkart Blue
                    dark: "#1C5BBF",
                    light: "#5C9EFF",
                },
                secondary: {
                    DEFAULT: "#FB641B", // Flipkart Orange
                    dark: "#E85A15",
                    light: "#FF8A4C",
                },
                // Neutral Colors
                neutral: {
                    white: "#FFFFFF",
                    offWhite: "#F1F3F6",
                    lightGray: "#878787",
                    gray: "#212121",
                    darkGray: "#172337",
                },
                // Background
                background: {
                    light: "#F1F3F6",
                    dark: "#172337",
                },
                // Status Colors
                success: "#388E3C",
                warning: "#FF9800",
                error: "#FF5252",
                info: "#2196F3",
            },
            fontFamily: {
                sans: ["Roboto", "Inter", "system-ui", "sans-serif"],
                heading: ["Roboto", "system-ui", "sans-serif"],
            },
            boxShadow: {
                'card': '0 1px 2px 0 rgba(0,0,0,0.12)',
                'card-hover': '0 2px 8px 0 rgba(0,0,0,0.16)',
                'header': '0 1px 1px 0 rgba(0,0,0,0.1)',
            },
        },
    },
    plugins: [],
};

export default config;
