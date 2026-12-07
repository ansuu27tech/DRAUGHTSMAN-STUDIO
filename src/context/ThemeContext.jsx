import { createContext, useContext, useEffect, useState } from 'react';
import { isFunctionalStorageAllowed } from '../lib/cookieConsent';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(() => {
        try {
            if (isFunctionalStorageAllowed()) {
                const savedTheme = localStorage.getItem('theme');
                if (savedTheme === 'light' || savedTheme === 'dark') {
                    return savedTheme;
                }
            }
        } catch {
            // Ignore private browsing storage restrictions
        }
        return 'dark'; // Default to dark if no consented preference
    });

    useEffect(() => {
        const root = document.documentElement;
        if (theme === 'light') {
            root.setAttribute('data-theme', 'light');
            root.classList.add('light');
            document.body.classList.add('light');
        } else {
            root.removeAttribute('data-theme'); // Default/Fallback to dark variables
            root.classList.remove('light');
            document.body.classList.remove('light');
        }
        try {
            if (isFunctionalStorageAllowed()) {
                localStorage.setItem('theme', theme);
            } else {
                localStorage.removeItem('theme');
            }
        } catch {
            // Ignore storage errors
        }
    }, [theme]);

    useEffect(() => {
        const syncConsent = (event) => {
            try {
                if (event?.detail?.functional) {
                    localStorage.setItem('theme', theme);
                } else {
                    localStorage.removeItem('theme');
                }
            } catch {
                // Ignore storage errors
            }
        };
        window.addEventListener('ds:cookie-consent-updated', syncConsent);
        return () => window.removeEventListener('ds:cookie-consent-updated', syncConsent);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext);

