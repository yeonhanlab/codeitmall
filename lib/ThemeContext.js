import { createContext, useContext, useEffect, useState } from 'react';

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [theme, setThemeState] = useState('dark');

    // 처음 뜰 때 저장된 테마 읽기 (읽기만 함)
    useEffect(() => {
        const saved = localStorage.getItem('theme');
        if (saved) {
            setThemeState(saved);
        }
    }, []);

    // 클래스 적용 (저장은 여기서 하지 않음)
    useEffect(() => {
        document.body.classList.add(theme);

        return () => {
            document.body.classList.remove(theme);
        }
    }, [theme]);

    // 테마를 바꿀 때만 저장
    function setTheme(newTheme) {
        setThemeState(newTheme);
        localStorage.setItem('theme', newTheme);
    }

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const themeContext = useContext(ThemeContext);
    if (!themeContext) {
        throw new Error('ThemeContext 안에서 써야 합니다');
    }

    return themeContext;
}