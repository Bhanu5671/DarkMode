import { useContext, useState, createContext, useEffect } from "react";

const ThemeContext = createContext();

export default function Theme({ children }) {
    const [darkTheme, setDarkTheme] = useState(() => {
        const savedTheme = localStorage.getItem('theme');
        return savedTheme === 'dark';
    });

    const themeToggle = () => {
        setDarkTheme(prev => !prev);
    }

    const theme = darkTheme ? "dark" : "light";

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, themeToggle }}>
            {children}
        </ThemeContext.Provider>
    )
}

export { ThemeContext };