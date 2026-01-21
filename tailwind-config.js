tailwind.config = {
    theme: {
        extend: {
            colors: {
                donatto: {
                    // Negro absoluto para el fondo principal
                    base: '#000000',
                    // Gris casi negro para las cards, contraste sutil
                    surface: '#0F0F0F', 
                    // Naranja vibrante solo para acentos (precios, botones activos)
                    primary: '#FF5500', 
                    muted: '#666666', // Texto secundario mucho más oscuro
                }
            },
            fontFamily: {
                // Montserrat para lectura, pesos 400, 500, 600
                sans: ['"Montserrat"', 'sans-serif'], 
                // Oswald para títulos, pesos 500, 700 (Bold)
                display: ['"Oswald"', 'sans-serif'],   
            },
            // Eliminada la sombra de neón genérica
        }
    }
}