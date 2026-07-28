<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PORTOFINO | Streetwear</title>
    
    <!-- Meta etiquetas Open Graph -->
    <meta property="og:title" content="PORTOFINO | Streetwear & Urban Culture">
    <meta property="og:description" content="Descubrí la nueva colección urbana oversize. Comprá directo por WhatsApp.">
    <meta property="og:image" content="images/img (1).jpeg">
    <meta property="og:type" content="website">

    <!-- Fuentes e Íconos -->
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="style.css">

    <!-- Google Identity Services -->
    <script src="https://accounts.google.com/gsi/client" async defer></script>
</head>
<body>

    <!-- Navegación -->
    <header class="navbar">
        <div class="logo">PORTOFINOK</div>
        
        <div class="menu-toggle" id="mobile-menu">
            <i class="fa-solid fa-bars"></i>
        </div>

        <nav class="nav-links" id="nav-links">
            <a href="#">INICIO</a>
            <a href="#shop">SHOP</a>
            <a href="https://www.instagram.com/portofinok_?igsh=MXh3ZDl5Zm9veDl2eQ==" target="_blank" rel="noopener">
                <i class="fa-brands fa-instagram"></i>
            </a>
        </nav>

        <div class="header-actions">
            <!-- Acceso a Modal / Cuenta -->
            <div class="user-action" id="user-icon" title="Mi Cuenta">
                <i class="fa-solid fa-user"></i>
                <span id="user-name-tag" class="user-name-tag"></span>
            </div>

            <!-- Icono de Carrito -->
            <div class="cart" id="cart-icon" title="Ver Carrito">
                <i class="fa-solid fa-cart-shopping"></i>
                <span id="cart-count">0</span>
            </div>
        </div>
    </header>

    <!-- Modal del Carrito -->
    <div id="cart-modal" class="cart-modal">
        <div class="cart-content">
            <span class="close-modal" id="close-cart">&times;</span>
            <h2>Tu Carrito</h2>
            <div id="cart-items" class="cart-items-container">
                <!-- Se genera dinámicamente -->
            </div>
            <div class="cart-footer">
                <h3 id="cart-total">Total: $0</h3>
                <button type="button" id="checkout-btn" class="checkout-btn">
                    <i class="fa-brands fa-whatsapp"></i> Comprar por WhatsApp
                </button>
            </div>
        </div>
    </div>

    <!-- Modal Genérico de Configuración y Acceso -->
    <div id="user-modal" class="cart-modal">
        <div class="cart-content user-modal-content">
            <span class="close-modal" id="close-user-modal">&times;</span>

            <!-- Vista 1: Autenticación -->
            <div id="auth-view">
                <div class="auth-tabs">
                    <button type="button" class="auth-tab-btn active" id="tab-login-btn">Iniciar Sesión</button>
                    <button type="button" class="auth-tab-btn" id="tab-register-btn">Registrarse</button>
                    <button type="button" class="auth-tab-btn" id="tab-sec-x91"><i class="fa-solid fa-lock"></i> Acceso K9</button>
                </div>

                <!-- Formulario Login -->
                <form id="login-form" class="auth-form active">
                    <div class="form-group">
                        <label for="login-email">Correo Electrónico</label>
                        <input type="email" id="login-email" required placeholder="tuemail@ejemplo.com">
                    </div>
                    <div class="form-group">
                        <label for="login-password">Contraseña</label>
                        <input type="password" id="login-password" required placeholder="••••••••">
                    </div>
                    <button type="submit" class="btn-auth">INGRESAR</button>

                    <div class="auth-divider"><span>O ENTRÁ CON</span></div>

                    <!-- Botón Ingreso con Google -->
                    <div id="g_id_onload"
                        data-client_id="TU_GOOGLE_CLIENT_ID.apps.googleusercontent.com"
                        data-callback="handleCredentialResponse"
                        data-auto_prompt="false">
                    </div>
                    <div class="g_id_signin" data-type="standard" data-size="large" data-theme="outline" data-text="sign_in_with" data-shape="rectangular" data-logo_alignment="left"></div>
                </form>

                <!-- Formulario Registro -->
                <form id="register-form" class="auth-form">
                    <div class="form-group">
                        <label for="reg-name">Nombre Completo</label>
                        <input type="text" id="reg-name" required placeholder="Tu Nombre">
                    </div>
                    <div class="form-group">
                        <label for="reg-email">Correo Electrónico</label>
                        <input type="email" id="reg-email" required placeholder="tuemail@ejemplo.com">
                    </div>
                    <div class="form-group">
                        <label for="reg-password">Contraseña</label>
                        <input type="password" id="reg-password" required placeholder="••••••••">
                    </div>
                    <button type="submit" class="btn-auth">CREAR CUENTA</button>
                </form>

                <!-- Formulario Validación Secundaria -->
                <form id="frm-val-392" class="auth-form">
                    <div class="form-group">
                        <label for="inp-pass-981">Código de Validación</label>
                        <input type="password" id="inp-pass-981" required placeholder="Ingresá la clave">
                    </div>
                    <button type="submit" class="btn-auth node-mode-btn">VERIFICAR CÓDIGO</button>
                </form>
            </div>

            <!-- Vista 2: Perfil del Usuario Común -->
            <div id="profile-view" style="display: none;">
                <div class="profile-header">
                    <div class="avatar-container" id="profile-avatar">
                        <i class="fa-solid fa-user-check"></i>
                    </div>
                    <h3 id="profile-name">Hola, Usuario</h3>
                    <p id="profile-email">email@ejemplo.com</p>
                </div>

                <div class="profile-details">
                    <h4>Datos de Envío</h4>
                    <div class="form-group">
                        <label for="user-phone">Teléfono / WhatsApp</label>
                        <input type="tel" id="user-phone" placeholder="Ej: 3492123456">
                    </div>
                    <div class="form-group">
                        <label for="user-address">Dirección de Entrega</label>
                        <input type="text" id="user-address" placeholder="Ej: San Martín 123, Rafaela">
                    </div>
                    <button type="button" id="save-profile-btn" class="btn-auth">GUARDAR DATOS</button>
                </div>

                <div class="profile-orders">
                    <h4>Historial de Pedidos</h4>
                    <div id="user-orders-list" class="user-orders-list">
                        <p class="empty-msg">No tenés pedidos guardados.</p>
                    </div>
                </div>

                <button type="button" id="logout-btn" class="btn-logout">
                    <i class="fa-solid fa-right-from-bracket"></i> Cerrar Sesión
                </button>
            </div>

            <!-- Vista 3: Módulo de Gestión Interno -->
            <div id="pnl-ctrl-77" style="display: none;">
                <div class="profile-header mode-status-head">
                    <i class="fa-solid fa-user-gear mod-icon-status"></i>
                    <h3>Panel de Módulo</h3>
                    <p>Vista Extendida Activa</p>
                </div>

                <!-- Navegación Interna del Módulo -->
                <div class="subnav-grp-3">
                    <button type="button" class="subnav-node active" id="btn-sub-list">
                        <i class="fa-solid fa-list-check"></i> Catálogo
                    </button>
                    <button type="button" class="subnav-node" id="btn-sub-new">
                        <i class="fa-solid fa-plus-circle"></i> Nuevo
                    </button>
                    <button type="button" class="subnav-node" id="btn-sub-theme">
                        <i class="fa-solid fa-palette"></i> Colores
                    </button>
                </div>

                <!-- Sub-Pestaña 1: Productos -->
                <div id="sub-box-list" class="subnav-panel active">
                    <div class="ctrl-block-item">
                        <h4><i class="fa-solid fa-boxes-stacked"></i> Items Registrados</h4>
                        <div id="list-render-88" class="list-render-88">
                            <!-- Se genera dinámicamente -->
                        </div>
                    </div>
                </div>

                <!-- Sub-Pestaña 2: Agregar Producto -->
                <div id="sub-box-new" class="subnav-panel">
                    <div class="ctrl-block-item">
                        <h4><i class="fa-solid fa-plus-circle"></i> Registro de Elemento</h4>
                        <form id="frm-entry-401">
                            <div class="form-group">
                                <label for="prod-title">Nombre del Producto</label>
                                <input type="text" id="prod-title" required placeholder="Ej: Hoodie Oversize Portofino">
                            </div>
                            <div class="form-group">
                                <label for="prod-price">Precio ($ ARS)</label>
                                <input type="number" id="prod-price" required placeholder="45000">
                            </div>
                            <div class="form-group">
                                <label for="prod-category">Categoría</label>
                                <select id="prod-category" class="size-select" style="width:100%; font-size:14px;">
                                    <option value="abrigos">Abrigos</option>
                                    <option value="remeras">Remeras</option>
                                    <option value="sweaters">Sweaters</option>
                                    <option value="pantalones">Pantalones</option>
                                    <option value="conjuntos">Conjuntos</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="prod-img-file">Imagen del Producto (Subir o URL)</label>
                                <input type="file" id="prod-img-file" accept="image/*">
                                <input type="url" id="prod-img-url" placeholder="O pegá el enlace directo de la imagen">
                            </div>
                            <button type="submit" class="btn-auth">PUBLICAR PRODUCTO</button>
                        </form>
                    </div>
                </div>

                <!-- Sub-Pestaña 3: Personalizar Colores -->
                <div id="sub-box-theme" class="subnav-panel">
                    <div class="ctrl-block-item">
                        <h4><i class="fa-solid fa-palette"></i> Colores de la Página</h4>
                        <div class="color-pickers">
                            <div class="color-item">
                                <label for="color-primary-input">Color Principal (Header / Botones)</label>
                                <input type="color" id="color-primary-input" value="#111111">
                            </div>
                            <div class="color-item">
                                <label for="color-bg-input">Fondo General</label>
                                <input type="color" id="color-bg-input" value="#fafafa">
                            </div>
                        </div>
                        <button type="button" id="reset-colors-btn" class="btn-secondary">Restablecer Colores</button>
                    </div>
                </div>

                <button type="button" id="btn-exit-pnl" class="btn-logout">
                    <i class="fa-solid fa-right-from-bracket"></i> Salir del Modo Avanzado
                </button>
            </div>

        </div>
    </div>

    <!-- Contenido Principal -->
    <main>
        <!-- Hero Banner -->
        <section class="hero">
            <div class="hero-text">
                <h1>NUEVA COLECCIÓN</h1>
                <p>URBAN STREETWEAR</p>
                <a href="#shop" class="btn-shop">VER PRODUCTOS</a>
            </div>
        </section>

        <!-- Tienda -->
        <section id="shop" class="shop-section">
            <h2 class="section-title">NUESTROS PRODUCTOS</h2>
            
            <!-- Filtros de Categoría -->
            <div class="filters">
                <button type="button" class="filter-btn active" data-filter="all">Ver Todo</button>
                <button type="button" class="filter-btn" data-filter="abrigos">Abrigos</button>
                <button type="button" class="filter-btn" data-filter="remeras">Remeras</button>
                <button type="button" class="filter-btn" data-filter="sweaters">Sweaters</button>
                <button type="button" class="filter-btn" data-filter="pantalones">Pantalones</button>
                <button type="button" class="filter-btn" data-filter="conjuntos">Conjuntos</button>
            </div>

            <!-- Grilla de Productos Dinámica -->
            <div class="product-grid" id="product-grid">
                <!-- Se renderizan automáticamente vía JS -->
            </div>
        </section>
    </main>

    <!-- Notificación Toast -->
    <div id="toast" class="toast">¡Acción realizada con éxito!</div>

    <!-- Footer -->
    <footer>
        <div class="footer-content">
            <h2>PORTOFINO</h2>
            <p>Streetwear & Urban Culture</p>
            <a href="https://www.instagram.com/portofinok_?igsh=MXh3ZDl5Zm9veDl2eQ==" target="_blank" rel="noopener" class="instagram-link">
                <i class="fa-brands fa-instagram"></i> Síguenos en Instagram
            </a>
            <p class="copyright">© 2026 Portofino. Todos los derechos reservados.</p>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>