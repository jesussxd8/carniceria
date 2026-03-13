// app.js
"use strict";

document.addEventListener("DOMContentLoaded", () => {
    
    // --- CONSTANTES ---
    const TELEFONO_WHATSAPP = "34600000000"; 
    const body = document.body;

    // --- 1. PRELOADER Y REVEAL ---
    const preloader = document.getElementById("preloader");
    window.addEventListener('load', () => {
        preloader.style.opacity = "0";
        preloader.style.visibility = "hidden";
        preloader.setAttribute("aria-hidden", "true");
    });

    const reveals = document.querySelectorAll('.reveal');
    const revealOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);
    reveals.forEach(reveal => revealObserver.observe(reveal));


    // --- 2. DARK MODE ---
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;

    function setIcon(theme) {
        themeIcon.classList.replace(theme === 'dark' ? 'fa-moon' : 'fa-sun', theme === 'dark' ? 'fa-sun' : 'fa-moon');
    }
    setIcon(htmlElement.getAttribute('data-theme'));

    themeToggle.addEventListener('click', () => {
        let newTheme = htmlElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        setIcon(newTheme);
    });


    // --- 3. GESTIÓN DE MODALES Y SCROLL LOCK ---
    const btnMenu = document.getElementById('btn-menu');
    const mobileNav = document.getElementById('mobile-nav');
    const navOverlay = document.getElementById('nav-overlay');
    const closeMenu = document.getElementById('close-menu');
    const navLinks = document.querySelectorAll('.mobile-nav-links a');

    const btnCarrito = document.getElementById('btn-carrito');
    const cartModal = document.getElementById('cart-modal');
    const cartOverlay = document.getElementById('cart-overlay');
    const closeCart = document.getElementById('cerrar-carrito');

    function toggleModal(modal, overlay, btnOpen) {
        const isOpen = modal.classList.contains('open');
        if (isOpen) {
            modal.classList.remove('open'); overlay.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            if (btnOpen) btnOpen.setAttribute('aria-expanded', 'false');
            if (!document.getElementById('lightbox').classList.contains('active')) {
                body.classList.remove('modal-open'); 
            }
        } else {
            modal.classList.add('open'); overlay.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            if (btnOpen) btnOpen.setAttribute('aria-expanded', 'true');
            body.classList.add('modal-open'); 
        }
    }

    btnMenu.addEventListener('click', () => toggleModal(mobileNav, navOverlay, btnMenu));
    closeMenu.addEventListener('click', () => toggleModal(mobileNav, navOverlay, btnMenu));
    navOverlay.addEventListener('click', () => toggleModal(mobileNav, navOverlay, btnMenu));
    navLinks.forEach(link => link.addEventListener('click', () => toggleModal(mobileNav, navOverlay, btnMenu)));

    btnCarrito.addEventListener('click', () => {
        toggleModal(cartModal, cartOverlay, btnCarrito);
        if(cartModal.classList.contains('open')) renderizarCarrito();
    });
    closeCart.addEventListener('click', () => toggleModal(cartModal, cartOverlay, btnCarrito));
    cartOverlay.addEventListener('click', () => toggleModal(cartModal, cartOverlay, btnCarrito));


    // --- 4. RENDERIZADO DEL CATÁLOGO (Plantillas Estáticas Seguras) ---
    let carrito = [];
    try { carrito = JSON.parse(localStorage.getItem('carniceria_cart')) || []; } 
    catch (e) { carrito = []; }

    let categoriaActual = 'Todos';
    let ordenActual = 'asc';
    const gridProductos = document.getElementById('grid-productos');

    function renderizarCatalogo() {
        gridProductos.innerHTML = ''; 
        let productosFiltrados = inventario.filter(p => categoriaActual === 'Todos' || p.categoria === categoriaActual);
        productosFiltrados.sort((a, b) => ordenActual === 'asc' ? a.precio - b.precio : b.precio - a.precio);

        const fragment = document.createDocumentFragment();

        // Al ser datos "hardcodeados" por nosotros en productos.js, innerHTML es seguro. 
        // Aún así, usamos el ID solo en atributos de datos.
        productosFiltrados.forEach((prod, index) => {
            const card = document.createElement('article');
            card.className = 'product-card fade-in-item';
            card.style.animationDelay = `${index * 0.04}s`; 

            card.innerHTML = `
                <div class="card-img-wrapper" data-img="${prod.imagen}" data-alt="${prod.nombre}">
                    <span class="card-cat">${prod.categoria}</span>
                    <img src="${prod.imagen}" alt="${prod.nombre}" loading="lazy">
                </div>
                <div class="card-body">
                    <h3 class="card-title">${prod.nombre}</h3>
                    <p class="card-desc">${prod.descripcion_corta}</p>
                    <div class="card-footer">
                        <span class="card-price">${prod.precio.toFixed(2)} €</span>
                        <button class="btn-add" data-id="${prod.id}" aria-label="Añadir ${prod.nombre} al carrito">
                            <i class="fa-solid fa-plus pointer-events-none"></i>
                        </button>
                    </div>
                </div>
            `;
            fragment.appendChild(card);
        });
        gridProductos.appendChild(fragment);
    }

    const botonesFiltro = document.querySelectorAll('.filter-btn');
    botonesFiltro.forEach(btn => {
        btn.addEventListener('click', (e) => {
            botonesFiltro.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            categoriaActual = e.target.getAttribute('data-cat');
            renderizarCatalogo();
        });
    });

    document.getElementById('sort-select').addEventListener('change', (e) => {
        ordenActual = e.target.value;
        renderizarCatalogo();
    });

    renderizarCatalogo();


    // --- 5. LIGHTBOX (ZOOM DE IMAGEN) ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');

    // Delegación de eventos en el Grid (sirve para Añadir al carrito y para el Lightbox)
    gridProductos.addEventListener('click', (e) => {
        
        // 1. Detectar si clickean la imagen para el Lightbox
        const imgWrapper = e.target.closest('.card-img-wrapper');
        if (imgWrapper) {
            lightboxImg.src = imgWrapper.getAttribute('data-img');
            lightboxImg.alt = imgWrapper.getAttribute('data-alt');
            lightbox.classList.add('active');
            lightbox.setAttribute('aria-hidden', 'false');
            body.classList.add('modal-open');
            return; // Detenemos aquí
        }

        // 2. Detectar si clickean añadir al carrito
        const btnAdd = e.target.closest('.btn-add');
        if (btnAdd) {
            añadirAlCarrito(parseInt(btnAdd.getAttribute('data-id')));
            const contadorDOM = document.getElementById('contador-carrito');
            contadorDOM.classList.remove('bounce');
            void contadorDOM.offsetWidth; 
            contadorDOM.classList.add('bounce');
        }
    });

    // Cerrar Lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        // Quitar el scroll lock SOLO si no hay otros modales abiertos
        if (!mobileNav.classList.contains('open') && !cartModal.classList.contains('open')) {
            body.classList.remove('modal-open');
        }
        // Limpiamos el src al cerrar por si pesa mucho
        setTimeout(() => { if(!lightbox.classList.contains('active')) lightboxImg.src = ''; }, 300);
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => { if(e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox(); });


    // --- 6. CARRITO DE COMPRAS ULTRA-SEGURO (Prevención XSS) ---
    const contenedorItems = document.getElementById('cart-items');
    const contadorDOM = document.getElementById('contador-carrito');
    const totalDOM = document.getElementById('cart-total');

    function añadirAlCarrito(id) {
        const producto = inventario.find(p => p.id === id);
        if(!producto) return; 
        const existe = carrito.find(item => item.id === id);
        existe ? existe.cantidad++ : carrito.push({ ...producto, cantidad: 1 });
        actualizarStorageYUI();
    }

    function modificarCantidad(id, delta) {
        const item = carrito.find(i => i.id === id);
        if (!item) return;
        item.cantidad += delta;
        if (item.cantidad <= 0) carrito = carrito.filter(i => i.id !== id);
        actualizarStorageYUI();
        renderizarCarrito(); 
    }

    function actualizarStorageYUI() {
        try { localStorage.setItem('carniceria_cart', JSON.stringify(carrito)); } 
        catch(e) { console.error("Error guardando carrito", e); }
        contadorDOM.textContent = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    }

    // Renderizado Seguro: Construimos nodos uno a uno (Evita inyección si hackean el LocalStorage)
    function renderizarCarrito() {
        contenedorItems.innerHTML = '';
        if (carrito.length === 0) {
            const emptyMsg = document.createElement('p');
            emptyMsg.style.cssText = 'text-align:center; margin-top:3rem; color:var(--text-secondary); font-size:1.1rem;';
            emptyMsg.innerHTML = 'Tu carrito está vacío.<br>¡Añade cortes premium!';
            contenedorItems.appendChild(emptyMsg);
            totalDOM.textContent = '0.00 €';
            return;
        }

        let total = 0;
        const fragment = document.createDocumentFragment();

        carrito.forEach(item => {
            const subtotal = item.precio * item.cantidad;
            total += subtotal;

            const div = document.createElement('div');
            div.className = 'cart-item';

            // Imagen
            const img = document.createElement('img');
            img.src = item.imagen;
            img.alt = item.nombre;
            img.className = 'cart-item-img';

            // Contenedor Info
            const infoDiv = document.createElement('div');
            infoDiv.className = 'cart-item-info';

            const title = document.createElement('h4');
            title.className = 'cart-item-title';
            title.textContent = item.nombre; // <-- Seguro contra XSS

            const price = document.createElement('span');
            price.className = 'cart-item-price';
            price.textContent = `${item.precio.toFixed(2)} €`;

            const qtyControls = document.createElement('div');
            qtyControls.className = 'qty-controls';

            const btnMinus = document.createElement('button');
            btnMinus.className = 'qty-btn minus';
            btnMinus.textContent = '-';
            btnMinus.onclick = () => modificarCantidad(item.id, -1);

            const qtySpan = document.createElement('span');
            qtySpan.style.cssText = 'font-weight:600; min-width:20px; text-align:center;';
            qtySpan.textContent = item.cantidad; // <-- Seguro

            const btnPlus = document.createElement('button');
            btnPlus.className = 'qty-btn plus';
            btnPlus.textContent = '+';
            btnPlus.onclick = () => modificarCantidad(item.id, 1);

            qtyControls.append(btnMinus, qtySpan, btnPlus);
            infoDiv.append(title, price, qtyControls);

            // Botón Eliminar
            const btnRemove = document.createElement('button');
            btnRemove.className = 'icon-btn remove-btn';
            btnRemove.innerHTML = '<i class="fa-solid fa-trash pointer-events-none"></i>';
            btnRemove.onclick = () => {
                carrito = carrito.filter(i => i.id !== item.id);
                actualizarStorageYUI();
                renderizarCarrito();
            };

            div.append(img, infoDiv, btnRemove);
            fragment.appendChild(div);
        });

        contenedorItems.appendChild(fragment);
        totalDOM.textContent = `${total.toFixed(2)} €`;
    }

    actualizarStorageYUI();


    // --- 7. WHATSAPP CHECKOUT ---
    const linkFlotanteWS = document.getElementById('floating-ws');
    linkFlotanteWS.href = `https://wa.me/${TELEFONO_WHATSAPP}?text=Hola,%20tengo%20una%20duda%20sobre%20sus%20productos.`;

    document.getElementById('checkout-ws').addEventListener('click', () => {
        if (carrito.length === 0) return alert("El carrito está vacío. Añade productos.");

        let total = 0;
        let msj = "👋 *Hola Carnicería Premium*\n\nMe gustaría realizar el siguiente pedido para recoger en su local de Vecindario:\n\n";

        carrito.forEach(item => {
            const sub = item.precio * item.cantidad;
            total += sub;
            msj += `▪️ ${item.cantidad}x *${item.nombre}* - ${sub.toFixed(2)}€\n`;
        });

        msj += `\n💰 *Total Estimado: ${total.toFixed(2)}€*\n\nQuedo a la espera de su confirmación. ¡Muchas gracias!`;
        
        window.open(`https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(msj)}`, '_blank');
    });

});