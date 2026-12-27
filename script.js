const PROJECTS = [
    {
        title: 'Raymundo Motos',
        logo: 'images/raymundo-logo.png',
        font: { name: 'Archivo', file: 'fonts/archivo.woff2', weight: 800 },
        description: { es: 'Tienda de motos', en: 'Motorcycle store' },
        summary: {
            es: 'Permite comparar motos, ver los colores disponibles y enviar el pedido por WhatsApp. Desde el panel de administración se actualizan los modelos, las fotos y los precios.',
            en: 'Shoppers can compare motorcycles, preview available colors and send orders via WhatsApp. The store manages models, photos and prices from its dashboard.'
        },
        tech: {
            js: {
                service: { es: 'Catálogo y pedidos', en: 'Catalog and orders' },
                use: { es: 'Filtra las motos, cambia la vista según el color elegido y genera el pedido en PDF para enviarlo por WhatsApp.', en: 'JavaScript filters motorcycles, previews colors and generates a PDF order to share on WhatsApp.' }
            },
            node: {
                service: { es: 'Panel de administración y asistente', en: 'Admin dashboard and assistant' },
                use: { es: 'Guarda productos y precios en Vercel Blob y conecta a Gemini con el catálogo publicado mediante Vercel AI Gateway.', en: 'Node.js stores products and prices in Vercel Blob and connects Gemini to the public catalog through Vercel AI Gateway.' }
            },
            html: {
                service: { es: 'Fichas y formulario de pedido', en: 'Product pages and order form' },
                use: { es: 'Organiza las especificaciones de cada moto y valida los campos obligatorios del pedido.', en: 'HTML structures motorcycle specifications and validates required order fields.' }
            },
            css: {
                service: { es: 'Catálogo adaptable', en: 'Responsive catalog' },
                use: { es: 'Ajusta los filtros y las tarjetas de producto al espacio disponible en celulares y computadoras.', en: 'CSS adapts filters and product cards to mobile and desktop screens.' }
            },
            git: {
                service: { es: 'Publicación de la tienda', en: 'Store deployment' },
                use: { es: 'Cada actualización de la rama principal en GitHub publica una nueva versión en Vercel.', en: 'Each push to the main branch on GitHub deploys the store to Vercel.' }
            },
            'Vercel Blob': {},
            'Gemini': {}
        },
        image: 'images/raymundo-motos.webp',
        link: 'https://raymundo-motos.vercel.app/',
        code: 'https://github.com/AbigailRV/raymundo-motos',
        lights: ['#ff271c', '#99151a']
    },
    {
        title: 'Rueda',
        logo: 'images/rueda-logo.svg?v=2',
        wordmark: 'images/rueda-marca.svg',
        coverBrand: 'rueda',
        font: { name: 'Manrope', file: 'fonts/manrope.woff2', weight: 800 },
        description: { es: 'Inventario y ventas', en: 'Inventory and sales' },
        summary: {
            es: 'La tienda puede registrar clientes y productos a partir de fotos, controlar el stock y las ventas, y llevar el seguimiento de pagos y trámites de placas.',
            en: 'Store staff can add customers and products from photos, manage stock and sales, and track payments and vehicle registrations.'
        },
        tech: {
            spring: {
                service: { es: 'Registro de ventas', en: 'Sales' },
                use: { es: 'Registra venta, pago y stock en una sola transacción, y bloquea los productos para no vender dos veces la misma moto.', en: 'It records the sale, payment, and stock in one transaction, and locks the products so the same motorcycle is never sold twice.' }
            },
            sql: {
                service: { es: 'Base de datos del inventario', en: 'Inventory database' },
                use: { es: 'Relaciona ventas, compras y unidades en PostgreSQL. Un trigger actualiza el stock con cada movimiento.', en: 'It links sales, purchases, and units in PostgreSQL. A trigger updates the stock with every movement.' }
            },
            angular: {
                service: { es: 'Sesión y rutas', en: 'Session and routes' },
                use: { es: 'Agrega el token JWT a cada petición y abre solo las secciones que permite cada rol.', en: 'It adds the JWT token to every request and opens only the sections each role can access.' }
            },
            ts: {
                service: { es: 'Modelos de datos', en: 'Data models' },
                use: { es: 'Define los datos de la API y activa el giro de la rueda cuando la sección entra en pantalla.', en: 'TypeScript defines API data types and starts the wheel animation when its section comes into view.' }
            },
            html: {
                service: { es: 'Formularios', en: 'Forms' },
                use: { es: 'Estructura las ventas, compras y clientes con un nombre visible en cada campo.', en: 'It structures sales, purchases, and customers with a visible label on every field.' }
            },
            css: {
                service: { es: 'Interfaz y animaciones', en: 'Interface and animations' },
                use: { es: 'Adapta el panel a móviles, define los temas claro y oscuro y anima la moto y las etiquetas de la portada.', en: 'CSS adapts the dashboard to mobile, defines light and dark themes and animates the scooter and labels on the homepage.' }
            },
            git: {
                service: { es: 'Repositorios e integración continua', en: 'Repositories and continuous integration' },
                use: { es: 'Versiona el backend y el frontend por separado. Cada push ejecuta las pruebas en GitHub Actions.', en: 'It versions the backend and frontend separately. Every push runs the tests on GitHub Actions.' }
            }
        },
        image: 'images/rueda.webp?v=moto-roja',
        frontend: 'https://github.com/AbigailRV/rueda-frontend',
        link: 'https://rueda-frontend.vercel.app',
        code: 'https://github.com/AbigailRV/rueda-backend',
        lights: ['#ffd23f', '#d43d3d']
    },
    {
        title: 'Cuarto',
        logo: 'images/cuarto-logo.svg?v=serif',
        wordmark: 'images/cuarto-marca.svg?v=serif',
        coverBrand: 'cuarto',
        font: { name: 'Sora', file: 'fonts/sora.woff2', weight: 700 },
        description: { es: 'Reservas de hotel', en: 'Hotel reservations' },
        summary: {
            es: 'Los huéspedes pueden consultar fechas disponibles y reservar una habitación. Recepción gestiona la ocupación, las entradas, las salidas y los cobros desde un calendario.',
            en: 'Guests can check availability and book a room. The front desk uses a calendar to manage occupancy, check-ins, check-outs and payments.'
        },
        tech: {
            react: {
                service: { es: 'Reservas y recepción', en: 'Bookings and front desk' },
                use: { es: 'El buscador muestra las habitaciones disponibles y el calendario se actualiza al registrar una reserva.', en: 'The search shows available rooms and the calendar updates when a booking is made.' }
            },
            js: {
                service: { es: 'Disponibilidad y tarifas', en: 'Availability and rates' },
                use: { es: 'Comprueba si las fechas se cruzan con otra reserva y calcula el total según las noches y la tarifa de fin de semana.', en: 'JavaScript checks for overlapping bookings and calculates the total using nightly and weekend rates.' }
            },
            tailwind: {
                service: { es: 'Buscador de habitaciones', en: 'Room search' },
                use: { es: 'Distribuye los controles de fechas y huéspedes según el ancho de la pantalla.', en: 'Utility classes arrange the date and guest controls to fit the screen.' }
            },
            html: {
                service: { es: 'Formulario de reserva', en: 'Booking form' },
                use: { es: 'Los campos de fecha y correo validan los datos antes de confirmar la reserva de prueba.', en: 'Date and email fields validate guest details before confirming a test booking.' }
            },
            css: {
                service: { es: 'Calendario de recepción', en: 'Front desk calendar' },
                use: { es: 'Distingue las estancias por color y separa las llegadas y salidas del calendario.', en: 'CSS distinguishes stay statuses by color and separates arrivals and departures from the calendar.' }
            },
            git: {
                service: { es: 'Publicación en Vercel', en: 'Vercel deployment' },
                use: { es: 'Cada cambio en la rama principal de GitHub activa un despliegue de la demo en Vercel.', en: 'Each push to the main branch on GitHub triggers a demo deployment on Vercel.' }
            }
        },
        image: 'images/cuarto.webp?v=portada-completa',
        link: 'https://cuarto-frontend.vercel.app/',
        code: 'https://github.com/AbigailRV/cuarto-frontend',
        lights: ['#ffcf8c', '#785246']
    },
];

const SITE = {
    title: { es: 'Este portafolio', en: 'This portfolio' },
    logo: 'images/icono.svg',
    tech: {
        js: {
            service: { es: 'Interacción de la página', en: 'Page interaction' },
            use: { es: 'Mueve las luces, dibuja este diagrama y abre el cuadro de cada proyecto, sin librerías.', en: 'It moves the lights, draws this diagram, and opens each project, without libraries.' }
        }
    }
};

const SKILLS = {
    tailwind: {
        name: 'Tailwind CSS', color: '#38D6E8', x: 12, y: 8, links: ["css", "react"]
    },
    css: {
        name: 'CSS', color: '#3FA9FF', x: 37, y: 8, links: ["html"]
    },
    html: {
        name: 'HTML', color: '#FF6A3D', x: 63, y: 8, links: ["js"]
    },
    git: {
        name: 'Git', color: '#FF7A5C', x: 88, y: 8, links: []
    },
    react: {
        name: 'React', color: '#FF5C9A', x: 12, y: 37, links: ["js"]
    },
    js: {
        name: 'JavaScript', color: '#F7DF1E', x: 37, y: 37, links: ["ts", "node"]
    },
    ts: {
        name: 'TypeScript', color: '#6EA8FF', x: 63, y: 37, links: ["angular"]
    },
    angular: {
        name: 'Angular', color: '#FF5573', x: 88, y: 37, links: ["spring"]
    },
    node: {
        name: 'Node.js', color: '#8BD450', x: 25, y: 65, links: ["sql"]
    },
    python: {
        name: 'Python', color: '#FFC83D', x: 50, y: 65, links: ["sql"]
    },
    spring: {
        name: 'Spring Boot', color: '#7BD88F', x: 75, y: 65, links: ["sql"]
    },
    sql: {
        name: 'SQL', color: '#B79CFF', x: 50, y: 92, links: []
    }
};

const ICONS = {
    tailwind: ['0 0 24 24', 'M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z'],
    css: ['0 0 384 512', 'M0 32l34.9 395.8L192 480l157.1-52.2L384 32H0zm313.1 80l-4.8 47.3L193 208.6l-.3.1h111.5l-12.8 146.6-98.2 28.7-98.8-29.2-6.4-73.9h48.9l3.2 38.3 52.6 13.3 54.7-15.4 3.7-61.6-166.3-.5v-.1l-.2.1-3.6-46.3L193.1 162l6.5-2.7H76.7L70.9 112h242.2z'],
    html: ['0 0 384 512', 'M0 32l34.9 395.8L191.5 480l157.6-52.2L384 32H0zm308.2 127.9H124.4l4.1 49.4h175.6l-13.6 148.4-97.9 27v.3h-1.1l-98.7-27.3-6-75.8h47.7L138 320l53.5 14.5 53.7-14.5 6-62.2H84.3L71.5 112.2h241.1l-4.4 47.7z'],
    git: ['0 0 448 512', 'M439.55 236.05L244 40.45a28.87 28.87 0 0 0-40.81 0l-40.66 40.63 51.52 51.52c27.06-9.14 52.68 16.77 43.39 43.68l49.66 49.66c34.23-11.8 61.18 31 35.47 56.69-26.49 26.49-70.21-2.87-56-37.34L240.22 199v121.85c25.3 12.54 22.26 41.85 9.08 55a34.34 34.34 0 0 1-48.55 0c-17.57-17.6-11.07-46.91 11.25-56v-123c-20.8-8.51-24.6-30.74-18.64-45L142.57 101 8.45 235.14a28.86 28.86 0 0 0 0 40.81l195.61 195.6a28.86 28.86 0 0 0 40.8 0l194.69-194.69a28.86 28.86 0 0 0 0-40.81z'],
    react: ['0 0 512 512', 'M418.2 177.2c-5.4-1.8-10.8-3.5-16.2-5.1.9-3.7 1.7-7.4 2.5-11.1 12.3-59.6 4.2-107.5-23.1-123.3-26.3-15.1-69.2.6-112.6 38.4-4.3 3.7-8.5 7.6-12.5 11.5-2.7-2.6-5.5-5.2-8.3-7.7-45.5-40.4-91.1-57.4-118.4-41.5-26.2 15.2-34 60.3-23 116.7 1.1 5.6 2.3 11.1 3.7 16.7-6.4 1.8-12.7 3.8-18.6 5.9C38.3 196.2 0 225.4 0 255.6c0 31.2 40.8 62.5 96.3 81.5 4.5 1.5 9 3 13.6 4.3-1.5 6-2.8 11.9-4 18-10.5 55.5-2.3 99.5 23.9 114.6 27 15.6 72.4-.4 116.6-39.1 3.5-3.1 7-6.3 10.5-9.7 4.4 4.3 9 8.4 13.6 12.4 42.8 36.8 85.1 51.7 111.2 36.6 27-15.6 35.8-62.9 24.4-120.5-.9-4.4-1.9-8.9-3-13.5 3.2-.9 6.3-1.9 9.4-2.9 57.7-19.1 99.5-50 99.5-81.7 0-30.3-39.4-59.7-93.8-78.4zM282.9 92.3c37.2-32.4 71.9-45.1 87.7-36 16.9 9.7 23.4 48.9 12.8 100.4-.7 3.4-1.4 6.7-2.3 10-22.2-5-44.7-8.6-67.3-10.6-13-18.6-27.2-36.4-42.6-53.1 3.9-3.7 7.7-7.2 11.7-10.7zM167.2 307.5c5.1 8.7 10.3 17.4 15.8 25.9-15.6-1.7-31.1-4.2-46.4-7.5 4.4-14.4 9.9-29.3 16.3-44.5 4.6 8.8 9.3 17.5 14.3 26.1zm-30.3-120.3c14.4-3.2 29.7-5.8 45.6-7.8-5.3 8.3-10.5 16.8-15.4 25.4-4.9 8.5-9.7 17.2-14.2 26-6.3-14.9-11.6-29.5-16-43.6zm27.4 68.9c6.6-13.8 13.8-27.3 21.4-40.6s15.8-26.2 24.4-38.9c15-1.1 30.3-1.7 45.9-1.7s31 .6 45.9 1.7c8.5 12.6 16.6 25.5 24.3 38.7s14.9 26.7 21.7 40.4c-6.7 13.8-13.9 27.4-21.6 40.8-7.6 13.3-15.7 26.2-24.2 39-14.9 1.1-30.4 1.6-46.1 1.6s-30.9-.5-45.6-1.4c-8.7-12.7-16.9-25.7-24.6-39s-14.8-26.8-21.5-40.6zm180.6 51.2c5.1-8.8 9.9-17.7 14.6-26.7 6.4 14.5 12 29.2 16.9 44.3-15.5 3.5-31.2 6.2-47 8 5.4-8.4 10.5-17 15.5-25.6zm14.4-76.5c-4.7-8.8-9.5-17.6-14.5-26.2-4.9-8.5-10-16.9-15.3-25.2 16.1 2 31.5 4.7 45.9 8-4.6 14.8-10 29.2-16.1 43.4zM256.2 118.3c10.5 11.4 20.4 23.4 29.6 35.8-19.8-.9-39.7-.9-59.5 0 9.8-12.9 19.9-24.9 29.9-35.8zM140.2 57c16.8-9.8 54.1 4.2 93.4 39 2.5 2.2 5 4.6 7.6 7-15.5 16.7-29.8 34.5-42.9 53.1-22.6 2-45 5.5-67.2 10.4-1.3-5.1-2.4-10.3-3.5-15.5-9.4-48.4-3.2-84.9 12.6-94zm-24.5 263.6c-4.2-1.2-8.3-2.5-12.4-3.9-21.3-6.7-45.5-17.3-63-31.2-10.1-7-16.9-17.8-18.8-29.9 0-18.3 31.6-41.7 77.2-57.6 5.7-2 11.5-3.8 17.3-5.5 6.8 21.7 15 43 24.5 63.6-9.6 20.9-17.9 42.5-24.8 64.5zm116.6 98c-16.5 15.1-35.6 27.1-56.4 35.3-11.1 5.3-23.9 5.8-35.3 1.3-15.9-9.2-22.5-44.5-13.5-92 1.1-5.6 2.3-11.2 3.7-16.7 22.4 4.8 45 8.1 67.9 9.8 13.2 18.7 27.7 36.6 43.2 53.4-3.2 3.1-6.4 6.1-9.6 8.9zm24.5-24.3c-10.2-11-20.4-23.2-30.3-36.3 9.6.4 19.5.6 29.5.6 10.3 0 20.4-.2 30.4-.7-9.2 12.7-19.1 24.8-29.6 36.4zm130.7 30c-.9 12.2-6.9 23.6-16.5 31.3-15.9 9.2-49.8-2.8-86.4-34.2-4.2-3.6-8.4-7.5-12.7-11.5 15.3-16.9 29.4-34.8 42.2-53.6 22.9-1.9 45.7-5.4 68.2-10.5 1 4.1 1.9 8.2 2.7 12.2 4.9 21.6 5.7 44.1 2.5 66.3zm18.2-107.5c-2.8.9-5.6 1.8-8.5 2.6-7-21.8-15.6-43.1-25.5-63.8 9.6-20.4 17.7-41.4 24.5-62.9 5.2 1.5 10.2 3.1 15 4.7 46.6 16 79.3 39.8 79.3 58 0 19.6-34.9 44.9-84.8 61.4zm-149.7-15c25.3 0 45.8-20.5 45.8-45.8s-20.5-45.8-45.8-45.8c-25.3 0-45.8 20.5-45.8 45.8s20.5 45.8 45.8 45.8z'],
    js: ['0 0 448 512', 'M0 32v448h448V32H0zm243.8 349.4c0 43.6-25.6 63.5-62.9 63.5-33.7 0-53.2-17.4-63.2-38.5l34.3-20.7c6.6 11.7 12.6 21.6 27.1 21.6 13.8 0 22.6-5.4 22.6-26.5V237.7h42.1v143.7zm99.6 63.5c-39.1 0-64.4-18.6-76.7-43l34.3-19.8c9 14.7 20.8 25.6 41.5 25.6 17.4 0 28.6-8.7 28.6-20.8 0-14.4-11.4-19.5-30.7-28l-10.5-4.5c-30.4-12.9-50.5-29.2-50.5-63.5 0-31.6 24.1-55.6 61.6-55.6 26.8 0 46 9.3 59.8 33.7L368 290c-7.2-12.9-15-18-27.1-18-12.3 0-20.1 7.8-20.1 18 0 12.6 7.8 17.7 25.9 25.6l10.5 4.5c35.8 15.3 55.9 31 55.9 66.2 0 37.8-29.8 58.6-69.7 58.6z'],
    ts: ['0 0 24 24', 'M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z'],
    angular: ['0 0 448 512', 'M185.7 268.1h76.2l-38.1-91.6-38.1 91.6zM223.8 32L16 106.4l31.8 275.7 176 97.9 176-97.9 31.8-275.7zM354 373.8h-48.6l-26.2-65.4H168.6l-26.2 65.4H93.7L223.8 81.5z'],
    node: ['0 0 448 512', 'M224 508c-6.7 0-13.5-1.8-19.4-5.2l-61.7-36.5c-9.2-5.2-4.7-7-1.7-8 12.3-4.3 14.8-5.2 27.9-12.7 1.4-.8 3.2-.5 4.6.4l47.4 28.1c1.7 1 4.1 1 5.7 0l184.7-106.6c1.7-1 2.8-3 2.8-5V149.3c0-2.1-1.1-4-2.9-5.1L226.8 37.7c-1.7-1-4-1-5.7 0L36.6 144.3c-1.8 1-2.9 3-2.9 5.1v213.1c0 2 1.1 4 2.9 4.9l50.6 29.2c27.5 13.7 44.3-2.4 44.3-18.7V167.5c0-3 2.4-5.3 5.4-5.3h23.4c2.9 0 5.4 2.3 5.4 5.3V378c0 36.6-20 57.6-54.7 57.6-10.7 0-19.1 0-42.5-11.6l-48.4-27.9C8.1 389.2.7 376.3.7 362.4V149.3c0-13.8 7.4-26.8 19.4-33.7L204.6 9c11.7-6.6 27.2-6.6 38.8 0l184.7 106.7c12 6.9 19.4 19.8 19.4 33.7v213.1c0 13.8-7.4 26.7-19.4 33.7L243.4 502.8c-5.9 3.4-12.6 5.2-19.4 5.2zm149.1-210.1c0-39.9-27-50.5-83.7-58-57.4-7.6-63.2-11.5-63.2-24.9 0-11.1 4.9-25.9 47.4-25.9 37.9 0 51.9 8.2 57.7 33.8.5 2.4 2.7 4.2 5.2 4.2h24c1.5 0 2.9-.6 3.9-1.7s1.5-2.6 1.4-4.1c-3.7-44.1-33-64.6-92.2-64.6-52.7 0-84.1 22.2-84.1 59.5 0 40.4 31.3 51.6 81.8 56.6 60.5 5.9 65.2 14.8 65.2 26.7 0 20.6-16.6 29.4-55.5 29.4-48.9 0-59.6-12.3-63.2-36.6-.4-2.6-2.6-4.5-5.3-4.5h-23.9c-3 0-5.3 2.4-5.3 5.3 0 31.1 16.9 68.2 97.8 68.2 58.4-.1 92-23.2 92-63.4z'],
    python: ['0 0 448 512', 'M439.8 200.5c-7.7-30.9-22.3-54.2-53.4-54.2h-40.1v47.4c0 36.8-31.2 67.8-66.8 67.8H172.7c-29.2 0-53.4 25-53.4 54.3v101.8c0 29 25.2 46 53.4 54.3 33.8 9.9 66.3 11.7 106.8 0 26.9-7.8 53.4-23.5 53.4-54.3v-40.7H226.2v-13.6h160.2c31.1 0 42.6-21.7 53.4-54.2 11.2-33.5 10.7-65.7 0-108.6zM286.2 404c11.1 0 20.1 9.1 20.1 20.3 0 11.3-9 20.4-20.1 20.4-11 0-20.1-9.2-20.1-20.4.1-11.3 9.1-20.3 20.1-20.3zM167.8 248.1h106.8c29.7 0 53.4-24.5 53.4-54.3V91.9c0-29-24.4-50.7-53.4-55.6-35.8-5.9-74.7-5.6-106.8.1-45.2 8-53.4 24.7-53.4 55.6v40.7h106.9v13.6h-147c-31.1 0-58.3 18.7-66.8 54.2-9.8 40.7-10.2 66.1 0 108.6 7.6 31.6 25.7 54.2 56.8 54.2H101v-48.8c0-35.3 30.5-66.4 66.8-66.4zm-6.7-142.6c-11.1 0-20.1-9.1-20.1-20.3.1-11.3 9-20.4 20.1-20.4 11 0 20.1 9.2 20.1 20.4s-9 20.3-20.1 20.3z'],
    spring: ['0 0 24 24', 'm23.693 10.7058-4.73-8.1844c-.4094-.7106-1.4166-1.2942-2.2402-1.2942H7.2725c-.819 0-1.8308.5836-2.2402 1.2942L.307 10.7058c-.4095.7106-.4095 1.873 0 2.5837l4.7252 8.189c.4094.7107 1.4166 1.2943 2.2402 1.2943h9.455c.819 0 1.826-.5836 2.2402-1.2942l4.7252-8.189c.4095-.7107.4095-1.8732 0-2.5838zM10.9763 5.7547c0-.5365.4377-.9742.9742-.9742s.9742.4377.9742.9742v5.8217c0 .5366-.4377.9742-.9742.9742s-.9742-.4376-.9742-.9742zm.9742 12.4294c-3.6427 0-6.6077-2.965-6.6077-6.6077.0047-2.0896.993-4.0521 2.6685-5.304a.8657.8657 0 0 1 1.2142.1788.8657.8657 0 0 1-.1788 1.2143c-2.1602 1.6048-2.612 4.6592-1.0072 6.8194 1.6049 2.1603 4.6593 2.612 6.8195 1.0072 1.2378-.9177 1.9673-2.372 1.9673-3.9157a4.8972 4.8972 0 0 0-1.9861-3.925c-.386-.2824-.466-.8284-.1836-1.2143.2824-.386.8283-.466 1.2143-.1835 1.6895 1.2471 2.6826 3.2238 2.6873 5.3228 0 3.6474-2.965 6.6077-6.6077 6.6077z'],
    sql: ['0 0 448 512', 'M448 80v48c0 44.2-100.3 80-224 80S0 172.2 0 128V80C0 35.8 100.3 0 224 0S448 35.8 448 80zM393.2 214.7c20.8-7.4 39.9-16.9 54.8-28.6V288c0 44.2-100.3 80-224 80S0 332.2 0 288V186.1c14.9 11.8 34 21.2 54.8 28.6C99.7 230.7 159.5 240 224 240s124.3-9.3 169.2-25.3zM0 346.1c14.9 11.8 34 21.2 54.8 28.6C99.7 390.7 159.5 400 224 400s124.3-9.3 169.2-25.3c20.8-7.4 39.9-16.9 54.8-28.6V432c0 44.2-100.3 80-224 80S0 476.2 0 432V346.1z']
};

const TEXT = {
    es: {
        'nav.about': 'Sobre mí', 'nav.skills': 'Tecnologías', 'nav.projects': 'Proyectos', 'nav.contact': 'Contacto', 'nav.menu': 'Menú',
        'nav.lang': 'Cambiar a inglés',
        'home.intro': 'Hola, soy', 'home.role': "Estudiante de Ingeniería de Software. Sistemas web, servicios, bases de datos e interfaces.",
        'home.contact': 'Contactarme', 'home.github': 'Ver GitHub',
        'about.title': 'Sobre mí',
        'about.text': "Soy estudiante de Ingeniería de Software de séptimo ciclo en la UPC, con asignaturas adelantadas de octavo ciclo. Desarrollo sistemas web y servicios, y cuido tanto la arquitectura del código como la parte visual.",
        'about.focusLabel': 'Enfoque', 'about.focus': "Desarrollo full stack y diseño de interfaces",
        'about.langLabel': 'Idiomas', 'about.lang': "Español e inglés intermedio/avanzado",
        'about.avatar': 'Ilustración de Abigail',
        'skills.title': 'Tecnologías',
        'skills.text': 'Selecciona una para ver en qué servicio la usé y para qué.',
        'skills.service': 'Servicio', 'skills.use': 'Para qué', 'skills.soon': 'La usaré en uno de mis próximos proyectos.',
        'projects.title': 'Proyectos',
        'projects.empty': 'Estoy preparando esta sección. Cada proyecto se presentará con esta estructura.',
        'projects.hint': 'Haz clic en un logo para ver el proyecto.', 'projects.open': 'Abrir', 'projects.prev': 'Anterior', 'projects.next': 'Siguiente', 'projects.close': 'Cerrar',
        'projects.view': 'Ver proyecto', 'projects.code': 'Ver código', 'projects.tech': 'Tecnologías',
        'sketch.image': 'Captura del proyecto', 'sketch.name': 'Nombre', 'sketch.problem': 'Problema que resuelve', 'sketch.tech': 'Tecnologías',
        'contact.title': 'Contacto', 'contact.text': '¿Tienes un proyecto o una oportunidad? Escríbeme.',
        'contact.copy': 'Haz clic en el correo para copiarlo',
        'contact.copied': 'Correo copiado', 'contact.failed': 'No se pudo copiar. Usa el enlace de abajo.',
        'contact.write': 'Enviar un correo', 'contact.github': 'Ver GitHub'
    },
    en: {
        'nav.about': 'About', 'nav.skills': 'Skills', 'nav.projects': 'Projects', 'nav.contact': 'Contact', 'nav.menu': 'Menu',
        'nav.lang': 'Switch to Spanish',
        'home.intro': "Hi, I'm", 'home.role': "Software Engineering student. Web systems, services, databases, and interfaces.",
        'home.contact': 'Contact me', 'home.github': 'View GitHub',
        'about.title': 'About me',
        'about.text': "I'm a seventh-semester Software Engineering student at UPC, already taking some eighth-semester courses. I develop web systems and services, with equal care for code architecture and visual design.",
        'about.focusLabel': 'Focus', 'about.focus': "Full-stack development and interface design",
        'about.langLabel': 'Languages', 'about.lang': "Spanish and upper-intermediate/advanced English",
        'about.avatar': 'Illustration of Abigail',
        'skills.title': 'Technologies',
        'skills.text': 'Select one to see which service I used it in, and what for.',
        'skills.service': 'Service', 'skills.use': 'Purpose', 'skills.soon': 'I will use it in one of my next projects.',
        'projects.title': 'Projects',
        'projects.empty': "I'm preparing this section. Each project will follow this structure.",
        'projects.hint': 'Click a logo to see the project.', 'projects.open': 'Open', 'projects.prev': 'Previous', 'projects.next': 'Next', 'projects.close': 'Close',
        'projects.view': 'View project', 'projects.code': 'View code', 'projects.tech': 'Technologies',
        'sketch.image': 'Project screenshot', 'sketch.name': 'Name', 'sketch.problem': 'Problem it solves', 'sketch.tech': 'Technologies',
        'contact.title': 'Contact', 'contact.text': 'Do you have a project or an opportunity? Write to me.',
        'contact.copy': 'Click the email to copy it',
        'contact.copied': 'Email copied', 'contact.failed': "Couldn't copy it. Use the link below.",
        'contact.write': 'Send an email', 'contact.github': 'View GitHub'
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const $ = (s, p = document) => p.querySelector(s);
    const $$ = (s, p = document) => [...p.querySelectorAll(s)];
    const el = (tag, cls, text) => {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text) n.textContent = text;
        return n;
    };
    const root = document.documentElement;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touch = matchMedia('(hover: none)').matches;

    let lang = navigator.language.startsWith('es') ? 'es' : 'en';
    try { lang = localStorage.getItem('lang') || lang; } catch (e) {}
    const t = key => TEXT[lang][key];

    const letters = [];
    $$('.word').forEach(word => {
        const chars = [...word.textContent];
        word.textContent = '';
        word.setAttribute('aria-hidden', 'true');
        chars.forEach(c => {
            const s = el('span', 'letter', c);
            word.append(s);
            letters.push({ node: s, x: 0, y: 0, glow: 0 });
        });
    });

    PROJECTS.forEach(p => {
        if (!p.font || !p.font.file) return;
        new FontFace(p.font.name, `url(${p.font.file})`, { weight: '200 800' }).load()
            .then(f => { document.fonts.add(f); measure(); }, () => {});
    });
    function brand(node, p) {
        node.classList.toggle('brand-name', Boolean(p.font));
        node.style.fontFamily = p.font ? `'${p.font.name}', var(--text)` : '';
        node.style.fontWeight = p.font ? p.font.weight : '';
    }

    const map = $('#techMap');
    const detail = $('#skillDetail');
    const lines = [];
    let selected = 'spring';
    const icon = id => {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', ICONS[id][0]);
        svg.setAttribute('aria-hidden', 'true');
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', ICONS[id][1]);
        svg.append(path);
        return svg;
    };

    Object.entries(SKILLS).forEach(([id, s]) => {
        s.links.forEach(other => {
            const o = SKILLS[other];
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            Object.entries({ x1: s.x, y1: s.y, x2: o.x, y2: o.y, pathLength: 1 }).forEach(([k, v]) => line.setAttribute(k, v));
            $('#lines').append(line);
            lines.push({ line, a: id, b: other });
        });
        const node = el('button', 'tech');
        node.type = 'button';
        node.dataset.skill = id;
        node.setAttribute('aria-pressed', 'false');
        node.style.cssText = `--x:${s.x}%;--y:${s.y}%;--star:${s.color}`;
        const badge = el('i');
        if (ICONS[id]) badge.append(icon(id));
        node.append(badge, el('span', '', s.name));
        node.addEventListener('click', () => { selected = id; showSkill(); applyTint(true); });
        map.append(node);
    });

    function showSkill() {
        $$('.tech').forEach(s => s.setAttribute('aria-pressed', String(s.dataset.skill === selected)));
        lines.forEach(({ line, a, b }) => {
            const on = a === selected || b === selected;
            line.classList.toggle('on', on);
            if (on) line.style.setProperty('--star', SKILLS[selected].color);
        });
        detail.replaceChildren();
        const s = SKILLS[selected];
        detail.style.setProperty('--star', s.color);
        detail.append(el('h3', '', s.name));
        const uses = [...PROJECTS, SITE].filter(p => p.tech && p.tech[selected]);
        uses.forEach(p => {
            const use = p.tech[selected];
            const item = el('div', 'use');
            const name = el('p', 'use-name');
            const logo = el('img');
            logo.src = p.logo; logo.alt = '';
            const label = el('span', '', p.title[lang] || p.title);
            brand(label, p);
            name.append(logo, label);
            const facts = el('dl');
            [['skills.service', use.service], ['skills.use', use.use]].forEach(([key, value]) => {
                const row = el('div');
                row.append(el('dt', '', t(key)), el('dd', '', value[lang]));
                facts.append(row);
            });
            item.append(name, facts);
            detail.append(item);
        });
        if (!uses.length) detail.append(el('p', 'use-none', t('skills.soon')));
    }

    new IntersectionObserver((entries, obs) => entries.forEach(e => {
        if (e.isIntersecting) { map.classList.add('in'); obs.disconnect(); }
    }), { threshold: 0.3 }).observe(map);

    const track = $('#projectList');
    const box = $('#projectBox');

    function renderProjects() {
        $('#projectsEmpty').hidden = PROJECTS.length > 0;
        $('#projectsEmpty').style.display = PROJECTS.length ? 'none' : '';
        $('#projectsShow').hidden = !PROJECTS.length;
        $('#prevProject').setAttribute('aria-label', t('projects.prev'));
        $('#nextProject').setAttribute('aria-label', t('projects.next'));
        $('#closeProject').setAttribute('aria-label', t('projects.close'));
        track.replaceChildren(...PROJECTS.map(p => {
            const item = el('li', 'project');
            const open = el('button', 'project-logo');
            open.type = 'button';
            open.setAttribute('aria-haspopup', 'dialog');
            open.setAttribute('aria-label', `${t('projects.open')} ${p.title}`);
            const logo = el('img');
            logo.src = p.logo; logo.alt = '';
            open.append(logo);
            open.addEventListener('click', () => openProject(p));
            const name = el('h3', '', p.title);
            brand(name, p);
            item.append(open, name, el('p', 'body-text', p.description[lang]));
            if (p.image) new Image().src = p.image;
            return item;
        }));
        updateArrows();
    }

    function openProject(p) {
        $('#projectName').textContent = p.title;
        brand($('#projectName'), p);
        if (p.wordmark) {
            const mark = el('img', 'project-wordmark');
            mark.src = p.wordmark;
            mark.alt = p.title;
            $('#projectName').replaceChildren(mark);
        }
        $('#projectSummary').textContent = p.summary[lang];
        const shot = $('#projectShot');
        shot.parentElement.dataset.brand = p.coverBrand || '';
        shot.hidden = !p.image;
        if (p.image) { shot.src = p.image; shot.alt = `${t('sketch.image')}: ${p.title}`; }
        $('#projectTech').textContent = Object.keys(p.tech || {}).map(k => SKILLS[k] ? SKILLS[k].name : k).join(', ');
        const go = (url, text, style) => {
            const a = el('a', style, text);
            a.href = url; a.target = '_blank'; a.rel = 'noopener';
            return a;
        };
        $('#projectActions').replaceChildren(
            ...(p.link ? [go(p.link, t('projects.view'), 'button')] : []),
            ...(p.frontend ? [go(p.frontend, 'Frontend', 'button button-line')] : []),
            ...(p.code ? [go(p.code, p.frontend ? 'Backend' : t('projects.code'), 'button button-line')] : [])
        );
        if (p.lights) {
            root.style.setProperty('--light-a', p.lights[0]);
            root.style.setProperty('--light-b', p.lights[1]);
        }
        box.showModal();
        box.scrollTop = 0;
    }
    $('#closeProject').addEventListener('click', () => box.close());
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    box.addEventListener('close', () => applyTint(true));

    function updateArrows() {
        const room = track.scrollWidth - track.clientWidth;
        $('#prevProject').hidden = $('#nextProject').hidden = room < 4;
        $('#prevProject').disabled = track.scrollLeft < 4;
        $('#nextProject').disabled = track.scrollLeft > room - 4;
    }
    const slide = way => track.scrollBy({ left: way * track.firstElementChild.offsetWidth, behavior: calm ? 'auto' : 'smooth' });
    $('#prevProject').addEventListener('click', () => slide(-1));
    $('#nextProject').addEventListener('click', () => slide(1));
    track.addEventListener('scroll', () => {
        updateArrows();
    }, { passive: true });
    addEventListener('resize', updateArrows);

    function setLang(next) {
        lang = next;
        try { localStorage.setItem('lang', lang); } catch (e) {}
        root.lang = lang;
        $$('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
        $$('#langBtn span').forEach(s => s.classList.toggle('on', s.dataset.lang === lang));
        $('#langBtn').setAttribute('aria-label', t('nav.lang'));
        $('#avatar').setAttribute('aria-label', t('about.avatar'));
        renderProjects();
        showSkill();
        measure();
    }
    $('#langBtn').addEventListener('click', () => setLang(lang === 'es' ? 'en' : 'es'));

    const menu = open => {
        $('#navLinks').classList.toggle('open', open);
        $('#menuBtn').setAttribute('aria-expanded', String(open));
    };
    $('#menuBtn').addEventListener('click', e => { e.stopPropagation(); menu(!$('#navLinks').classList.contains('open')); });
    document.addEventListener('click', () => menu(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });

    function measure() {
        letters.forEach(l => {
            const r = l.node.getBoundingClientRect();
            l.x = r.left + r.width / 2 + scrollX;
            l.y = r.top + r.height / 2 + scrollY;
        });
    }
    let resizeTimer;
    addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(measure, 150); });
    if (document.fonts) document.fonts.ready.then(measure);
    addEventListener('load', measure);

    let current = null;
    function applyTint(force) {
        const middle = innerHeight / 2;
        const here = $$('[data-tint]').filter(n => {
            const r = n.getBoundingClientRect();
            return r.top <= middle && r.bottom > middle;
        }).pop();
        const section = here && here.closest('section');
        $$('.nav-links a').forEach(link => {
            if (section && link.hash === `#${section.id}`) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
        root.classList.toggle('lit', $('#contact').getBoundingClientRect().top < innerHeight * 0.5);
        if (!here || (here === current && !force)) return;
        current = here;
        let [a, b] = here.dataset.tint.split(',');
        if (here.id === 'skills') a = SKILLS[selected].color;
        root.style.setProperty('--light-a', a);
        root.style.setProperty('--light-b', b);
    }
    addEventListener('scroll', () => applyTint(), { passive: true });

    const target = { x: innerWidth * 0.5, y: innerHeight * 0.45 };
    const a = { x: innerWidth * (calm ? 0.5 : -0.1), y: innerHeight * 0.42 };
    const b = { x: innerWidth * 0.2, y: innerHeight * 0.8 };
    let lastMove = -Infinity;
    let start = null;
    const follow = e => { target.x = e.clientX; target.y = e.clientY; lastMove = performance.now(); };
    addEventListener('pointermove', follow, { passive: true });
    addEventListener('pointerdown', follow, { passive: true });
    addEventListener('touchmove', e => follow(e.touches[0]), { passive: true });

    const avatar = $('#avatar');
    const irises = $$('.iris');
    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

    function frame(now) {
        const idle = touch ? now - lastMove > 1500 : lastMove === -Infinity;
        if (start === null) start = now;
        const intro = !calm && now - start < 1900 && lastMove === -Infinity;
        if (intro) {
            target.x = innerWidth * (-0.1 + 1.05 * (now - start) / 1900);
        } else if (idle && !calm) {
            target.x = innerWidth * (0.5 + 0.34 * Math.sin((now - start) / 2600 + 0.85));
            target.y = innerHeight * (0.48 + 0.2 * Math.sin(now / 1900 + 1));
        }
        const k = calm ? 1 : intro ? 0.12 : idle ? 0.04 : 0.16;
        a.x += (target.x - a.x) * k;
        a.y += (target.y - a.y) * k;

        const lit = root.classList.contains('lit');
        const bx = lit ? a.x : innerWidth - a.x * 0.7;
        const by = lit ? a.y : innerHeight - a.y * 0.5;
        b.x += (bx - b.x) * (calm ? 1 : 0.025);
        b.y += (by - b.y) * (calm ? 1 : 0.025);
        $('.light-a').style.transform = `translate(${a.x}px, ${a.y}px)`;
        $('.light-b').style.transform = `translate(${b.x}px, ${b.y}px)`;

        const face = avatar.getBoundingClientRect();

        if (scrollY < innerHeight) {
            const reach = Math.max(130, innerWidth * 0.13);
            letters.forEach(l => {
                const d = Math.hypot(l.x - scrollX - a.x, l.y - scrollY - a.y);
                const glow = clamp(1 - d / reach, 0, 1);
                if (Math.abs(glow - l.glow) < 0.004) return;
                l.glow = glow;
                l.node.style.fontWeight = Math.round(400 + 300 * glow);
                l.node.style.opacity = (0.72 + 0.28 * Math.min(1, glow * 1.6)).toFixed(3);
            });
        }

        if (face.bottom > 0 && face.top < innerHeight) {
            const dx = a.x - (face.left + face.width * 0.48);
            const dy = a.y - (face.top + face.height * 0.3);
            const d = Math.hypot(dx, dy) || 1;
            const pull = Math.min(1, d / 220);
            irises.forEach(i => i.setAttribute('transform', `translate(${dx / d * pull * 17} ${dy / d * pull * 8})`));
            avatar.style.setProperty('--glow', lit ? 1 : (0.62 + 0.43 * clamp(1 - d / 700, 0, 1)).toFixed(3));
        }
        requestAnimationFrame(frame);
    }

    let laughTimer;
    avatar.addEventListener('click', () => {
        avatar.classList.remove('laugh');
        void avatar.offsetWidth;
        avatar.classList.add('laugh');
        clearTimeout(laughTimer);
        laughTimer = setTimeout(() => avatar.classList.remove('laugh'), 1700);
    });
    if (!calm) setInterval(() => {
        avatar.classList.add('blink');
        setTimeout(() => avatar.classList.remove('blink'), 130);
    }, 4200);

    let copyTimer;
    $('#emailBtn').addEventListener('click', async () => {
        let ok = true;
        try { await navigator.clipboard.writeText($('#emailBtn').textContent); } catch (e) { ok = false; }
        $('#emailStatus').textContent = t(ok ? 'contact.copied' : 'contact.failed');
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => { $('#emailStatus').textContent = t('contact.copy'); }, 3000);
    });

    setLang(lang);
    applyTint();
    requestAnimationFrame(frame);
});
