// script.js

// CONFIGURACIÓN (REEMPLAZA ID_SHEET CON EL TUYO CUANDO LO TENGAS)
const ID_SHEET = '1LiGbdm7bjF9qVY8y2kDB30ldVyHtSBgu8QSrosrDmsY'; 

const CONFIG = {
    menuUrl: `https://opensheet.elk.sh/${ID_SHEET}/menu`,
    instagramUrl: 'https://www.instagram.com/donattobar',
};

const KEYS = { 
    categoria: 'categoria', 
    producto: 'producto', 
    precio: 'precio', 
    descripcion: 'descripcion', 
    imagen: 'imagen', 
    disponible: 'disponible', 
    destacado: 'destacado',
};

// Asignar links
document.addEventListener('DOMContentLoaded', () => { initApp(); });

// Helpers
function isTrue(val) {
    if (!val) return false; 
    const strVal = String(val).trim().toUpperCase();
    return ["TRUE", "VERDADERO", "1", "SI", "SÍ"].includes(strVal);
}

async function initApp() {
    try {
        const response = await fetch(CONFIG.menuUrl);
        if (!response.ok) throw new Error('Error al cargar');
        const menuData = await response.json();
        renderApp(menuData);
    } catch (error) {
        console.error(error);
        document.getElementById('main-content').innerHTML = '<div class="text-center text-donatto-primary py-10 font-display">Hubo un error cargando el menú.</div>';
    }
}

function renderApp(data) {
    const navContainer = document.getElementById('nav-tabs');
    const mainContainer = document.getElementById('main-content');
    
    navContainer.innerHTML = '';
    mainContainer.innerHTML = '';

    const filteredItems = data.filter(item => isTrue(item[KEYS.disponible]));

    // DEFINICIÓN DE CATEGORÍAS ESTILO DONATTO
    const categories = [
        { id: 'tab-sugerencias', label: '⭐ Destacados', keywords: ['sugerencia', 'destacado'] },
        { id: 'tab-birras', label: '🍺 Birras', keywords: ['cerveza', 'pinta', 'artesanal', 'ipa', 'honey'] },
        { id: 'tab-tragos', label: '🍹 Tragos', keywords: ['trago', 'cocktail', 'fernet', 'gin', 'campari'] },
        { id: 'tab-burgers', label: '🍔 Burgers', keywords: ['hamburguesa', 'burger', 'carne'] },
        { id: 'tab-pizzas', label: '🍕 Pizzas', keywords: ['pizza', 'muzza'] },
        { id: 'tab-picoteo', label: '🍟 Picar', keywords: ['papas', 'bastones', 'rabas', 'picada'] },
        { id: 'tab-sin-alcohol', label: 'Sin Alcohol', keywords: ['agua', 'gaseosa', 'limonada'] },
    ];

    let firstTabId = null;

    categories.forEach((cat) => {
        const catItems = filteredItems.filter(item => {
            const itemCat = (item[KEYS.categoria] || '').toLowerCase();
            return cat.keywords.some(k => itemCat.includes(k));
        });

        if (catItems.length > 0) {
            if (!firstTabId) firstTabId = cat.id;

            // Botón de Navegación
            const li = document.createElement('li');
            li.className = 'snap-center';
            li.innerHTML = `<button onclick="switchTab('${cat.id}', this)" class="nav-btn whitespace-nowrap px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest bg-[#1a1a1a] text-gray-400 border border-white/5 hover:text-white transition-all duration-300 font-display">${cat.label}</button>`;
            navContainer.appendChild(li);

            // Sección de Productos
            const section = document.createElement('section');
            section.id = cat.id;
            section.className = 'menu-section hidden flex-col gap-4'; // Usamos Flex column para lista vertical limpia
            
// En la función renderApp, dentro del bucle categories.forEach:
// BUSCA ESTA LÍNEA:
// let sectionHtml = `<h2 class="font-display text-4xl text-white mb-4 mt-2 border-l-4 border-donatto-primary pl-4 uppercase">${cat.label}</h2>`;

// REEMPLÁZALA POR ESTA (Usa la nueva clase .section-title de style.css):
let sectionHtml = `<h2 class="section-title">${cat.label}</h2>`;
            sectionHtml += `<div class="grid grid-cols-1 md:grid-cols-2 gap-4">`; // Grid responsive
            
            catItems.forEach(item => {
                sectionHtml += createCardHtml(item);
            });
            
            sectionHtml += `</div>`;
            section.innerHTML = sectionHtml;
            mainContainer.appendChild(section);
        }
    });

    if (firstTabId) {
        const firstBtn = navContainer.querySelector('button');
        if (firstBtn) switchTab(firstTabId, firstBtn);
    }
}

function createCardHtml(item) {
    let cleanPrice = item[KEYS.precio] ? String(item[KEYS.precio]).replace('$', '').trim() : '';
    // Placeholder oscuro
    const imgSrc = procesarURLImagen(item[KEYS.imagen]) || 'https://via.placeholder.com/400x300/1a1a1a/333333?text=Donatto';
    
    const isDestacado = isTrue(item[KEYS.destacado]);
    
    // Barra lateral naranja sutil si es destacado, sino transparente
    const borderClass = isDestacado ? 'border-l-2 border-donatto-primary' : 'border-l-2 border-transparent';

    // NUEVA ESTRUCTURA DE CARD HORIZONTAL
    return `
    <article class="group bg-donatto-surface hover:bg-[#161616] transition-colors duration-300 rounded-r-lg overflow-hidden relative flex h-28 md:h-32 ${borderClass} mb-3">
        
        <div class="w-[35%] h-full relative overflow-hidden bg-black flex-shrink-0">
            <img src="${imgSrc}" class="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" alt="${item[KEYS.producto]}" loading="lazy">
        </div>
        
        <div class="flex-1 p-3 md:p-4 flex flex-col justify-center min-w-0">
            <div class="flex justify-between items-baseline gap-2 mb-1">
                <h3 class="font-display font-bold text-lg md:text-xl text-white uppercase leading-none truncate pr-2">
                    ${item[KEYS.producto]}
                </h3>
                <span class="font-display font-bold text-xl md:text-2xl text-donatto-primary whitespace-nowrap leading-none">
                    $${cleanPrice}
                </span>
            </div>
            
            <p class="text-xs md:text-sm text-donatto-muted font-sans leading-snug line-clamp-2">
                ${item[KEYS.descripcion] || ''}
            </p>
        </div>
    </article>
    `;
}
function switchTab(sectionId, btn) {
    document.querySelectorAll('.menu-section').forEach(sec => {
        sec.classList.add('hidden');
        sec.classList.remove('flex');
    });

    const activeSec = document.getElementById(sectionId);
    if(activeSec) {
        activeSec.classList.remove('hidden');
        activeSec.classList.add('flex');
        // Pequeño efecto fade in
        activeSec.style.opacity = '0';
        activeSec.style.transform = 'translateY(10px)';
        setTimeout(() => {
            activeSec.style.transition = 'all 0.4s ease';
            activeSec.style.opacity = '1';
            activeSec.style.transform = 'translateY(0)';
        }, 10);
    }

    document.querySelectorAll('.nav-btn').forEach(b => {
        b.classList.remove('active');
        b.classList.add('bg-[#1a1a1a]', 'text-gray-400');
    });

    btn.classList.remove('bg-[#1a1a1a]', 'text-gray-400');
    btn.classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function procesarURLImagen(url) {
    if (!url) return null;
    if (url.includes('drive.google.com')) {
        const idMatch = url.match(/\/d\/(.*?)(?:\/|$)/);
        if (idMatch && idMatch[1]) { return `https://lh3.googleusercontent.com/d/${idMatch[1]}=s220`; }
    }
    return url;
}