export default {
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                ink: "#07111f",
                mist: "#eef6ff",
                aqua: "#7dd3fc",
                lime: "#c7f464",
                coral: "#ff7a59",
                sand: "#f3e8d2",
            },
            boxShadow: {
                glow: "0 0 0 1px rgba(125, 211, 252, 0.15), 0 30px 80px rgba(7, 17, 31, 0.28)",
            },
            fontFamily: {
                display: ["'Space Grotesk'", "sans-serif"],
                body: ["'DM Sans'", "sans-serif"],
            },
            backgroundImage: {
                mesh: "radial-gradient(circle at top left, rgba(125, 211, 252, 0.28), transparent 34%), radial-gradient(circle at top right, rgba(255, 122, 89, 0.2), transparent 28%), linear-gradient(135deg, rgba(7,17,31,0.98), rgba(10,37,64,0.96))",
            },
        },
    },
    plugins: [],
};
