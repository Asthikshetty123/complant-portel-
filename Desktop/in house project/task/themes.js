// Sensokart Theme System
// Easily switch between different visual themes

const Themes = {
    // Default theme (current design)
    default: {
        name: "Default",
        colors: {
            primary: "#007bff",
            primaryDark: "#0056b3",
            secondary: "#28a745",
            secondaryDark: "#1e7e34",
            accent: "#ffc107",
            background: "#f8f9fa",
            text: "#333333",
            header: "#ffffff",
            footer: "#343a40"
        },
        borderRadius: "20px",
        shadows: {
            card: "0 5px 15px rgba(0, 0, 0, 0.1)",
            header: "0 2px 10px rgba(0, 0, 0, 0.1)",
            button: "0 4px 15px rgba(0, 123, 255, 0.3)"
        },
        fonts: {
            primary: "'Poppins', 'Roboto', sans-serif",
            secondary: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
        }
    },
    
    // Dark theme
    dark: {
        name: "Dark Mode",
        colors: {
            primary: "#0d6efd",
            primaryDark: "#0b5ed7",
            secondary: "#198754",
            secondaryDark: "#157347",
            accent: "#ffc107",
            background: "#121212",
            text: "#e0e0e0",
            header: "#1e1e1e",
            footer: "#000000"
        },
        borderRadius: "20px",
        shadows: {
            card: "0 5px 15px rgba(0, 0, 0, 0.3)",
            header: "0 2px 10px rgba(0, 0, 0, 0.3)",
            button: "0 4px 15px rgba(13, 110, 253, 0.3)"
        },
        fonts: {
            primary: "'Poppins', 'Roboto', sans-serif",
            secondary: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
        }
    },
    
    // Minimal theme
    minimal: {
        name: "Minimal",
        colors: {
            primary: "#2c3e50",
            primaryDark: "#1a2530",
            secondary: "#3498db",
            secondaryDark: "#217dbb",
            accent: "#e74c3c",
            background: "#ffffff",
            text: "#2c3e50",
            header: "#ffffff",
            footer: "#ecf0f1"
        },
        borderRadius: "5px",
        shadows: {
            card: "0 1px 3px rgba(0, 0, 0, 0.1)",
            header: "0 1px 2px rgba(0, 0, 0, 0.05)",
            button: "0 2px 5px rgba(44, 62, 80, 0.2)"
        },
        fonts: {
            primary: "'Helvetica Neue', Arial, sans-serif",
            secondary: "'Helvetica', Arial, sans-serif"
        }
    },
    
    // Luxury theme
    luxury: {
        name: "Luxury",
        colors: {
            primary: "#c0a080",
            primaryDark: "#a88c68",
            secondary: "#8b4513",
            secondaryDark: "#6b350f",
            accent: "#ffd700",
            background: "#f5f5f5",
            text: "#333333",
            header: "#ffffff",
            footer: "#2c2c2c"
        },
        borderRadius: "10px",
        shadows: {
            card: "0 8px 25px rgba(0, 0, 0, 0.15)",
            header: "0 2px 15px rgba(0, 0, 0, 0.1)",
            button: "0 5px 20px rgba(192, 160, 128, 0.4)"
        },
        fonts: {
            primary: "'Playfair Display', serif",
            secondary: "'Lora', serif"
        }
    }
};

// Apply theme to the document
function applyTheme(themeName) {
    const theme = Themes[themeName] || Themes.default;
    
    // Update CSS variables
    const root = document.documentElement;
    
    // Colors
    root.style.setProperty('--color-primary', theme.colors.primary);
    root.style.setProperty('--color-primary-dark', theme.colors.primaryDark);
    root.style.setProperty('--color-secondary', theme.colors.secondary);
    root.style.setProperty('--color-secondary-dark', theme.colors.secondaryDark);
    root.style.setProperty('--color-accent', theme.colors.accent);
    root.style.setProperty('--color-background', theme.colors.background);
    root.style.setProperty('--color-text', theme.colors.text);
    root.style.setProperty('--color-header', theme.colors.header);
    root.style.setProperty('--color-footer', theme.colors.footer);
    
    // Border radius
    root.style.setProperty('--border-radius', theme.borderRadius);
    
    // Update config
    if (window.SensokartConfig) {
        window.SensokartConfig.currentTheme = themeName;
    }
    
    // Save to localStorage
    localStorage.setItem('sensokart-theme', themeName);
    
    // Apply font changes (requires page reload for full effect)
    console.log(`Theme "${theme.name}" applied`);
}

// Get current theme
function getCurrentTheme() {
    return localStorage.getItem('sensokart-theme') || 'default';
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = getCurrentTheme();
    applyTheme(savedTheme);
});

// Export themes
window.Themes = Themes;
window.applyTheme = applyTheme;
window.getCurrentTheme = getCurrentTheme;