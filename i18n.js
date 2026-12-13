/* PixiCoins · EN/ES translation layer.
   The app renders in English; when state.lang === 'es' every rendered text,
   placeholder and aria-label is translated in place (exact match, then
   " · "-separated segments, then patterns for dynamic strings). */
(function () {
  const ES = {
    "Gain PixiCoins": "Ganar PixiCoins",
    "☆ Not rated yet": "☆ Sin calificar",
    "Session summary": "Resumen de la sesión",
    "View details": "Ver detalles",
    "Go to My services": "Ir a Mis servicios",
    "View my details ›": "Ver mis datos ›",
    "November 2026": "Noviembre 2026",
    "Step by step": "Paso a paso",
    "Why 1 PixiCoin = 60 minutes?": "¿Por qué 1 PixiCoin = 60 minutos?",
    "Every session lasts a fixed 60 minutes and always costs 1 PixiCoin. Everyone’s hour is worth the same, so there is no bargaining and no math: you give one hour, you get one hour. You start with 2 coins (two free sessions) and earn the rest by helping others.": "Cada sesión dura 60 minutos fijos y siempre cuesta 1 PixiCoin. La hora de todos vale lo mismo, así que no hay regateo ni cuentas: das una hora y recibes una hora. Empiezas con 2 monedas (dos sesiones gratis) y ganas las demás ayudando a otros.",
    "Create your account": "Crea tu cuenta",
    "Tap Get started": "Toca Comenzar",
    "Enter your @university.edu email and a password": "Escribe tu correo @university.edu y una contraseña",
    "Choose what you want to learn and share": "Elige qué quieres aprender y compartir",
    "Receive your 2 welcome PixiCoins": "Recibe tus 2 PixiCoins de bienvenida",
    "Book a service": "Reserva un servicio",
    "Pick a service on Home": "Elige un servicio en Inicio",
    "Choose a time slot and format": "Escoge horario y modalidad",
    "Check the cost: 1 PixiCoin": "Revisa el costo: 1 PixiCoin",
    "Tap Confirm booking: your coin is reserved": "Toca Confirmar reserva: tu moneda queda reservada",
    "Open My services and tap Create service": "Abre Mis servicios y toca Crear servicio",
    "Upload a photo of your service": "Sube una foto de tu servicio",
    "Write the title, category and description": "Escribe título, categoría y descripción",
    "Choose days, times and format": "Elige días, horas y modalidad",
    "Preview it and tap Publish": "Revisa la vista previa y toca Publicar",
    "Attend your 60-minute session": "Asiste a tu sesión de 60 minutos",
    "Confirm you received the service": "Confirma que recibiste el servicio",
    "The reserved coin moves to your peer": "La moneda reservada pasa a tu compañero",
    "Rate the session from 1 to 5 stars": "Califica la sesión de 1 a 5 estrellas",
    "Use campus rewards": "Usa las recompensas del campus",
    "Open Profile, then Campus rewards": "Abre Perfil y luego Recompensas",
    "Compare each price (1 to 5 PixiCoins)": "Compara los precios (de 1 a 5 PixiCoins)",
    "Earn more coins by offering services if you need them": "Si te faltan monedas, gana más ofreciendo servicios",
    // Auth & onboarding
    'Campus timebank · 1 hour = 1 PixiCoin': 'Banco de tiempo del campus · 1 hora = 1 PixiCoin',
    'Exchange skills with your campus community': 'Intercambia habilidades con tu comunidad del campus',
    'Offer what you know and request help from verified students.': 'Ofrece lo que sabes y pide ayuda a estudiantes verificados.',
    'Create an account': 'Crear una cuenta',
    'Log in': 'Iniciar sesión',
    'Verified with your @university.edu email': 'Verificado con tu correo @university.edu',
    'Back to start': 'Volver al inicio',
    'Your skills have value': 'Tus habilidades tienen valor',
    'Welcome back': 'Bienvenido de nuevo',
    'Log in to your account to continue.': 'Inicia sesión en tu cuenta para continuar.',
    'Email': 'Correo',
    'Password': 'Contraseña',
    'Enter your password': 'Escribe tu contraseña',
    'Forgot your password?': '¿Olvidaste tu contraseña?',
    'No account yet?': '¿Aún no tienes cuenta?',
    'Already have an account?': '¿Ya tienes una cuenta?',
    'Show password': 'Mostrar contraseña',
    'Hide password': 'Ocultar contraseña',
    'Your community awaits.': 'Tu comunidad te espera.',
    'Create your account and set your preferences.': 'Crea tu cuenta y define tus preferencias.',
    'Full name': 'Nombre completo',
    'What is your name?': '¿Cómo te llamas?',
    'Create a secure password': 'Crea una contraseña segura',
    'At least 8 characters': 'Mínimo 8 caracteres',
    'One letter': 'Una letra',
    'One number': 'Un número',
    'By creating an account, you accept the': 'Al crear una cuenta, aceptas los',
    'terms of use': 'términos de uso',
    'Terms of use': 'Términos de uso',
    'Campus timebank terms': 'Términos del banco de tiempo',
    'Every 1 hour of peer service equals 1 PixiCoin. Accounts are verified with @university.edu and ratings are submitted only by the student receiving the service.':
      'Cada hora de servicio entre estudiantes equivale a 1 PixiCoin. Las cuentas se verifican con @university.edu y solo califica el estudiante que recibe el servicio.',
    'Your preferences': 'Tus preferencias',
    'Initial setup · only when you sign up': 'Configuración inicial · solo al registrarte',
    'First, make it yours': 'Primero, hazla tuya',
    'Which categories interest you to learn?': '¿Qué categorías te interesa aprender?',
    'What skills can you share with campus?': '¿Qué habilidades puedes compartir en el campus?',
    'PixiCoins work for all campus services': 'Los PixiCoins sirven para todos los servicios del campus',
    'Request or offer anytime — update preferences later in My profile.': 'Pide u ofrece cuando quieras; cambia tus preferencias luego en Mi perfil.',
    'Save and continue': 'Guardar y continuar',
    'Skip for now': 'Omitir por ahora',
    'Onboarding complete': 'Registro completo',
    'Your starting balance': 'Tu saldo inicial',
    'Welcome gift': 'Regalo de bienvenida',
    'How PixiCoins work': 'Cómo funcionan los PixiCoins',
    '1 hour = 1 PixiCoin': '1 hora = 1 PixiCoin',
    'Same fair time rate across all services': 'La misma tarifa justa en todos los servicios',
    'Request help anytime': 'Pide ayuda cuando quieras',
    'Tutoring, design, coding, baking or carpool': 'Tutorías, diseño, programación, repostería o carpool',
    'Offer skills to earn more': 'Ofrece habilidades para ganar más',
    'Publish your own services in My services': 'Publica tus servicios en Mis servicios',
    'Claim & go to Services →': 'Reclamar e ir a Servicios →',
    'No fees · Update preferences anytime in My profile': 'Sin comisiones · Cambia tus preferencias en Mi perfil',

    // Categories / options
    'All': 'Todos', 'Tutoring': 'Tutorías', 'Design': 'Diseño', 'Coding': 'Programación', 'Carpool': 'Carpool',
    'Practical': 'Práctico', 'Practical skills': 'Habilidades prácticas', 'Mathematics': 'Matemáticas',
    'Campus carpool': 'Carpool del campus', 'Baking': 'Repostería', 'Languages': 'Idiomas', 'Photography': 'Fotografía',
    'Other (custom)': 'Otra (personalizada)', 'More': 'Más', 'Less': 'Menos', 'Virtual': 'Virtual', 'In person': 'Presencial',

    // Services
    'What will you learn today?': '¿Qué vas a aprender hoy?',
    'Your available balance': 'Tu saldo disponible',
    'Invest in your knowledge.': 'Invierte en tu conocimiento.',
    'Search for tutoring, design, languages...': 'Busca tutorías, diseño, idiomas...',
    'Search campus services': 'Buscar servicios del campus',
    'Filter by category': 'Filtrar por categoría',
    'Filters': 'Filtros',
    'Service filters': 'Filtros de servicios',
    'Close filters': 'Cerrar filtros',
    'Minimum rating': 'Calificación mínima',
    'Any': 'Cualquiera',
    'Session format': 'Modalidad',
    'Sort by': 'Ordenar por',
    'Sort services': 'Ordenar servicios',
    'Change sort order': 'Cambiar orden',
    'Featured': 'Destacados',
    'Highest rated': 'Mejor calificados',
    'Rating': 'Calificación',
    'Reset': 'Restablecer',
    'For you': 'Para ti',
    'View all': 'Ver todos',
    'per session': 'por sesión',
    'Saved': 'Guardado',
    'New': 'Nuevo',
    'Open profile': 'Abrir perfil',
    'Open wallet': 'Abrir billetera',
    'Try another keyword or switch category to All.': 'Prueba otra palabra o cambia la categoría a Todos.',

    // Service titles & descriptions (sample catalog)
    'Calculus I tutoring': 'Tutoría de Cálculo I',
    'Presentation design': 'Diseño de presentaciones',
    'Python programming': 'Programación en Python',
    'Baking for beginners': 'Repostería para principiantes',
    'Morning campus carpool': 'Carpool matutino al campus',
    'Python basics': 'Python básico',
    'Calculus I': 'Cálculo I',
    'UI review': 'Revisión de UI',
    'Review limits, derivatives, and integrals with exercises adapted to your level. Bring your notes and questions.':
      'Repasa límites, derivadas e integrales con ejercicios adaptados a tu nivel. Trae tus apuntes y preguntas.',
    'Organize your presentation and improve its visual hierarchy. We will polish your slides to communicate clearly.':
      'Organiza tu presentación y mejora su jerarquía visual. Puliremos tus diapositivas para comunicar con claridad.',
    'Practice variables, loops, and functions in Python. Ask questions and build a small program step by step.':
      'Practica variables, ciclos y funciones en Python. Pregunta y construye un pequeño programa paso a paso.',
    'Learn basic baking techniques in a hands-on campus session. Includes basic ingredients and tools.':
      'Aprende técnicas básicas de repostería en una sesión práctica en el campus. Incluye ingredientes y utensilios.',
    'Shared morning ride to the engineering campus with pickup near the central metro station.':
      'Viaje compartido en la mañana al campus de ingeniería, con recogida cerca de la estación central del metro.',
    'Video call inside the app': 'Videollamada dentro de la app',
    'Video call within the app': 'Videollamada dentro de la app',
    'Campus kitchen': 'Cocina del campus',
    'Building B, ground floor': 'Edificio B, primer piso',
    'North Gate': 'Portería norte',
    'Main Avenue': 'Avenida principal',
    'On campus': 'En el campus',
    'agree on the spot in chat': 'acuerden el lugar por chat',

    // Detail
    'Service details': 'Detalle del servicio',
    'Go back': 'Volver',
    'Verified tutor': 'Tutor verificado',
    '60 minutes': '60 minutos',
    'Video call': 'Videollamada',
    'About this service': 'Sobre este servicio',
    'Reviews': 'Reseñas',
    'Engineering': 'Ingeniería', 'Architecture': 'Arquitectura', 'Computer Science': 'Ingeniería de Sistemas',
    '“Explained limits and derivatives step by step using my own class notes.”': '“Explicó límites y derivadas paso a paso con mis propios apuntes.”',
    '“Super patient and clear. I felt ready for my midterm in one hour.”': '“Muy paciente y claro. En una hora me sentí listo para el parcial.”',
    '“Helped me simplify 18 cluttered slides into a clean, readable deck.”': '“Me ayudó a convertir 18 diapositivas recargadas en una presentación limpia.”',
    '“Great feedback on typography hierarchy and spacing.”': '“Excelentes comentarios sobre tipografía, jerarquía y espaciado.”',
    '“Walked me through loops and functions without rushing. Very clear examples.”': '“Me explicó ciclos y funciones sin afanes. Ejemplos muy claros.”',
    '“Fixed my homework bug and taught me how to test edge cases myself.”': '“Arregló el error de mi tarea y me enseñó a probar casos límite.”',
    '“Fun, practical session in the campus kitchen. Left with clear measurements.”': '“Sesión divertida y práctica en la cocina del campus. Salí con medidas claras.”',
    '“Punctual pickup near North Gate and smooth ride to campus.”': '“Recogida puntual en la portería norte y un viaje tranquilo al campus.”',
    'This is your active listing': 'Esta es tu publicación activa',
    'Manage in My services': 'Gestionar en Mis servicios',
    'Book session': 'Reservar sesión',
    'per session · 60 min': 'por sesión · 60 min',

    // Booking
    'Booking': 'Reserva',
    'Confirm booking': 'Confirmar reserva',
    'One step closer to learning something new.': 'Estás a un paso de aprender algo nuevo.',
    'Date and time': 'Fecha y hora',
    'Change': 'Cambiar',
    'Done': 'Listo',
    'Change date and time': 'Cambiar fecha y hora',
    'Payment summary': 'Resumen de pago',
    'Cancel free of charge up to 24 hours before your session. PixiCoins are transferred only after you confirm you received the service.':
      'Cancela gratis hasta 24 horas antes de tu sesión. Los PixiCoins se transfieren solo cuando confirmas que recibiste el servicio.',
    'By confirming, you agree to the terms of service.': 'Al confirmar, aceptas los términos del servicio.',
    'Booking confirmed': 'Reserva confirmada',
    "You're booked!": '¡Reserva lista!',
    '1 PixiCoin reserved': '1 PixiCoin reservado',
    'View in Activity': 'Ver en Actividad',
    'Explore more services': 'Explorar más servicios',
    'Not enough PixiCoins': 'No tienes suficientes PixiCoins',
    'No PixiCoins deducted': 'No se descontaron PixiCoins',
    'Your request was not sent. Save this service for later, or offer a 1-hour skill to earn 1 PixiCoin.':
      'Tu solicitud no se envió. Guarda este servicio para después u ofrece una habilidad de 1 hora para ganar 1 PixiCoin.',
    'Offer a service': 'Ofrecer un servicio',
    'Save for later': 'Guardar para después',
    'Saved for later ✓': 'Guardado ✓',
    'Back to Services': 'Volver a Servicios',
    'Needed: 1 PC': 'Necesitas: 1 PC',

    // Activity, chat, session, rating
    'Activity': 'Actividad',
    'Upcoming bookings and completed sessions': 'Reservas próximas y sesiones completadas',
    'Filter activity': 'Filtrar actividad',
    'Upcoming': 'Próximas',
    'Past sessions': 'Sesiones pasadas',
    'Open session': 'Abrir sesión',
    'Service chat': 'Chat del servicio',
    'Rate service': 'Calificar',
    'Book again': 'Reservar de nuevo',
    'Needs rating': 'Por calificar',
    'Completed sessions will appear here.': 'Aquí aparecerán tus sesiones completadas.',
    'No upcoming sessions. Explore campus services to book one.': 'No tienes sesiones próximas. Explora servicios para reservar una.',
    'Write a message': 'Escribe un mensaje',
    'Write a message...': 'Escribe un mensaje...',
    'Send message': 'Enviar mensaje',
    'Go to virtual session': 'Ir a la sesión virtual',
    'Go to in-person session': 'Ir a la sesión presencial',
    'Hi Andrés, can you help me with my integration questions during our session?': 'Hola Andrés, ¿me ayudas con mis dudas de integrales en la sesión?',
    'Of course! Feel free to send your exercises ahead of time. See you at 16:00.': '¡Claro! Mándame los ejercicios antes si quieres. Nos vemos a las 16:00.',
    'Hi! Everything is ready in Building B kitchen for Thursday.': '¡Hola! Todo listo en la cocina del Edificio B para el jueves.',
    'Thanks for the slide deck feedback, Lucía!': '¡Gracias por los comentarios de las diapositivas, Lucía!',
    'Glad it helped! Good luck with your presentation.': '¡Me alegra que sirviera! Suerte en tu presentación.',
    'Let me know if you want to review Python dictionaries next time.': 'Avísame si quieres repasar diccionarios en Python la próxima vez.',
    'Your virtual session': 'Tu sesión virtual',
    'Your in-person session': 'Tu sesión presencial',
    'This session takes place by video call. When it ends, confirm and rate the service.': 'Esta sesión es por videollamada. Al terminar, confirma y califica el servicio.',
    'This is an in-person session. Confirm attendance and rate when finished.': 'Esta sesión es presencial. Confirma asistencia y califica al terminar.',
    'Meet on campus': 'Encuentro en el campus',
    'Show your student ID at the entrance. Basic tools are included.': 'Muestra tu carné en la entrada. Los utensilios básicos están incluidos.',
    'Finish and rate': 'Terminar y calificar',
    'Confirm attendance and finish': 'Confirmar asistencia y terminar',
    'Open chat': 'Abrir chat',
    'Cancel booking': 'Cancelar reserva',
    'Cancel this booking and refund 1 PixiCoin?': '¿Cancelar esta reserva y devolver 1 PixiCoin?',
    'Keep booking': 'Mantener reserva',
    'Yes, cancel': 'Sí, cancelar',
    'Rate the service': 'Calificar el servicio',
    'How was your service?': '¿Cómo estuvo tu servicio?',
    'You can only rate a service you received.': 'Solo puedes calificar un servicio que recibiste.',
    'Your rating': 'Tu calificación',
    'Select 1 to 5 stars': 'Elige de 1 a 5 estrellas',
    'Select 1 to 5 stars to continue.': 'Elige de 1 a 5 estrellas para continuar.',
    'Optional feedback': 'Comentario opcional',
    'Share how the session helped you...': 'Cuenta cómo te ayudó la sesión...',
    'Exchange confirmation': 'Confirmación del intercambio',
    'Confirm service and submit rating': 'Confirmar servicio y enviar calificación',
    'Thanks for your feedback': 'Gracias por tu opinión',
    'Your experience helps the campus community.': 'Tu experiencia ayuda a la comunidad del campus.',
    'Your rating was submitted': 'Tu calificación fue enviada',
    'Back to received services': 'Volver a servicios recibidos',

    // My services & create
    'My services': 'Mis servicios',
    'Share a skill · 1 hour = 1 PixiCoin': 'Comparte una habilidad · 1 hora = 1 PixiCoin',
    '+ New': '+ Nuevo',
    'Incoming requests': 'Solicitudes recibidas',
    'Accept requests and earn 1 PixiCoin per hour': 'Acepta solicitudes y gana 1 PixiCoin por hora',
    'Active': 'Activo', 'Paused': 'Pausado',
    'Edit': 'Editar', 'Pause': 'Pausar', 'Resume': 'Reanudar',
    'Delete this service?': '¿Eliminar este servicio?',
    'Cancel': 'Cancelar', 'Confirm': 'Confirmar', 'Delete': 'Eliminar',
    'Create a service': 'Crear un servicio',
    'Edit service': 'Editar servicio',
    'You offer · 1 hour = 1 PixiCoin': 'Ofreces · 1 hora = 1 PixiCoin',
    'Step 1 of 2': 'Paso 1 de 2', 'Step 2 of 2': 'Paso 2 de 2',
    'Service cover image': 'Imagen de portada',
    'Upload service image': 'Subir imagen del servicio',
    'Choose a photo (JPG, PNG, max 5 MB)': 'Elige una foto (JPG, PNG, máx. 5 MB)',
    'Category': 'Categoría',
    'Service category': 'Categoría del servicio',
    'Service title': 'Título del servicio',
    'e.g. Private Calculus I lessons': 'ej. Clases particulares de Cálculo I',
    'Description': 'Descripción',
    'Describe what you will cover in 60 minutes...': 'Describe lo que verán en 60 minutos...',
    'Next: Format & schedule': 'Siguiente: modalidad y horario',
    '1. Session type & location': '1. Modalidad y lugar',
    'e.g. Campus library · Study room 2': 'ej. Biblioteca · Sala de estudio 2',
    'Campus meeting location': 'Lugar de encuentro en el campus',
    '2. Available days': '2. Días disponibles',
    'Available days': 'Días disponibles',
    '3. Available time slots (1 hour each)': '3. Horarios disponibles (1 hora cada uno)',
    'Available time slots': 'Horarios disponibles',
    '+ Add 1h slot': '+ Agregar 1 h',
    'Custom start time (1 hour duration)': 'Hora de inicio (duración 1 hora)',
    'Need another time? Pick a start time and we add a 60-minute slot automatically.': '¿Otro horario? Elige la hora de inicio y agregamos una franja de 60 minutos.',
    'Select at least 1 day and 1 time slot': 'Elige al menos 1 día y 1 horario',
    'Preview & Publish service': 'Vista previa y publicar',
    'Back to details': 'Volver a los detalles',
    'Preview service': 'Vista previa',
    'How students will see it': 'Así lo verán los estudiantes',
    'Review your service card before publishing it to the campus catalog.': 'Revisa tu servicio antes de publicarlo en el catálogo del campus.',
    'Untitled service': 'Servicio sin título',
    'No description provided.': 'Sin descripción.',
    'Publish service': 'Publicar servicio',
    'Edit details': 'Editar detalles',
    'Service published': 'Servicio publicado',
    'Your service is now live on campus. Students can book it for 1 PixiCoin per hour.': 'Tu servicio ya está publicado. Los estudiantes pueden reservarlo por 1 PixiCoin la hora.',
    'View incoming requests': 'Ver solicitudes recibidas',
    'Back to My services': 'Volver a Mis servicios',
    'Accept': 'Aceptar', 'Decline': 'Rechazar', 'Declined': 'Rechazada',
    'Request accepted': 'Solicitud aceptada',
    'Your session is scheduled. You will earn 1 PixiCoin when it completes.': 'Tu sesión quedó agendada. Ganarás 1 PixiCoin cuando termine.',
    'You receive the ratings': 'Tú recibes las calificaciones',
    'Only the student receiving your service leaves a rating. Your reputation reflects their feedback.': 'Solo califica quien recibe tu servicio. Tu reputación refleja sus opiniones.',
    'View my reputation': 'Ver mi reputación',
    'Back to Requests': 'Volver a Solicitudes',
    'Peer Tutoring · 1-on-1': 'Tutoría entre pares · 1 a 1',
    'Available': 'Disponible',

    // Profile, wallet, settings
    'My profile': 'Mi perfil',
    'Profile': 'Perfil',
    'Home': 'Inicio',
    'Sessions': 'Sesiones',
    'PixiCoins': 'PixiCoins',
    'Preferences': 'Preferencias',
    'Appearance, skills and account': 'Apariencia, habilidades y cuenta',
    'My reviews': 'Mis reseñas',
    'Your ratings and reviews': 'Tus calificaciones y reseñas',
    'My bookings': 'Mis reservas',
    'Upcoming sessions and your history': 'Próximas sesiones e historial',
    'Help and support': 'Ayuda y soporte',
    'We are here to help': 'Estamos para ayudarte',
    'Log out': 'Cerrar sesión',
    'Log out of PixiCoins?': '¿Cerrar sesión en PixiCoins?',
    'Confirm log out': 'Confirmar cierre de sesión',
    'Stay signed in': 'Seguir conectado',
    'Yes, log out': 'Sí, cerrar sesión',
    'View profile details': 'Ver detalles del perfil',
    'My profile details': 'Detalles de mi perfil',
    'University account': 'Cuenta universitaria',
    'Academic program': 'Programa académico',
    'How you use PixiCoins': 'Cómo usas los PixiCoins',
    'Universal campus access: use PixiCoins to book any service or offer your skills anytime.': 'Acceso a todo el campus: usa PixiCoins para reservar cualquier servicio u ofrecer tus habilidades.',
    'Edit my preferences': 'Editar mis preferencias',
    'Back to My profile': 'Volver a Mi perfil',
    'User profile': 'Perfil del usuario',
    'Services offered': 'Servicios ofrecidos',
    'View service details': 'Ver detalle del servicio',
    'Wallet': 'Billetera',
    'Available balance': 'Saldo disponible',
    '1 hour of service = 1 PixiCoin': '1 hora de servicio = 1 PixiCoin',
    'Exchange history': 'Historial de intercambios',
    'Completed campus services offered by you': 'Servicios que completaste en el campus',
    'Welcome bonus': 'Bono de bienvenida',
    'Campus Rewards': 'Recompensas del campus',
    'Optional extra campus benefits': 'Beneficios extra opcionales',
    'Explore services': 'Explorar servicios',
    'My reputation': 'Mi reputación',
    'What people say about your services': 'Lo que dicen de tus servicios',
    'Here you only see the reviews you received. You cannot rate your own services.': 'Aquí solo ves las reseñas que recibiste. No puedes calificar tus propios servicios.',
    '“Explained things very clearly. Thank you!”': '“Explicó todo muy claro. ¡Gracias!”',
    '“Very patient, with practical examples.”': '“Muy paciente, con ejemplos prácticos.”',
    'Rewards': 'Recompensas',
    'Extra · Outside the booking flow': 'Extra · Fuera del flujo de reservas',
    'Campus benefits': 'Beneficios del campus',
    'Optional · Use extra PixiCoins here or save them for services.': 'Opcional · Usa tus PixiCoins extra aquí o guárdalos para servicios.',
    'Find a service first': 'Primero busca un servicio',
    'PixiCoins are designed for peer-to-peer campus exchanges.': 'Los PixiCoins están pensados para intercambios entre estudiantes.',
    'Optional campus perks': 'Beneficios opcionales del campus',
    'Campus café': 'Cafetería del campus', 'Snack voucher': 'Bono para snack',
    'Cinema pass': 'Entrada de cine', 'Single ticket': 'Una entrada',
    'Music perk': 'Beneficio de música', '1-month pass': 'Pase de 1 mes',
    'Study tools': 'Herramientas de estudio', 'Digital benefit': 'Beneficio digital',
    'Go to Wallet': 'Ir a la Billetera',
    'Settings': 'Configuración',
    'Verified account': 'Cuenta verificada',
    'Verified': 'Verificado',
    'Dark mode': 'Modo oscuro',
    'Light appearance is active': 'La apariencia clara está activa',
    'Dark appearance is active': 'La apariencia oscura está activa',
    'Learning & sharing preferences': 'Preferencias de aprendizaje',
    'Topics you want to learn and skills you share': 'Temas que quieres aprender y habilidades que compartes',
    'Optional campus benefits with PixiCoins': 'Beneficios opcionales con PixiCoins',
    'Edit your recommendations': 'Edita tus recomendaciones',
    'Categories you want to learn': 'Categorías que quieres aprender',
    'Skills you can share with campus': 'Habilidades que puedes compartir',
    'Add another skill (e.g. Photography)': 'Agrega otra habilidad (ej. Fotografía)',
    'Add custom skill': 'Agregar habilidad',
    'Change profile photo': 'Cambiar foto de perfil',
    'Accessibility': 'Accesibilidad',
    'Language and appearance': 'Idioma y apariencia',
    'Topics and skills you share': 'Temas y habilidades que compartes',
    'Account, reviews and support': 'Cuenta, reseñas y soporte',
    'Appearance': 'Apariencia',
    'Back to profile options': 'Volver a las opciones del perfil',
    'Biography': 'Biografía',
    'Tell us something about you': 'Cuéntanos algo sobre ti',
    'Your studies, what you love to teach or learn…': 'Tus estudios, lo que te gusta enseñar o aprender…',
    'Tell us something about you…': 'Cuéntanos algo sobre ti…',
    'Profile photo updated': 'Foto de perfil actualizada',
    'Please select a valid image file (JPG or PNG)': 'Selecciona una imagen válida (JPG o PNG)',
    'Image must be 5 MB or smaller': 'La imagen debe pesar 5 MB o menos',
    'Could not read image file. Try another photo.': 'No se pudo leer la imagen. Prueba con otra foto.',
    '+ Add': '+ Agregar',
    'Save preferences': 'Guardar preferencias',
    'Language': 'Idioma',
    'App language': 'Idioma de la app',
    'How can we help?': '¿Cómo te ayudamos?',
    'Answers for campus timebank exchanges.': 'Respuestas sobre los intercambios del banco de tiempo.',
    'How does 1 hour = 1 PixiCoin work?': '¿Cómo funciona 1 hora = 1 PixiCoin?',
    'Every 60-minute session equals 1 PixiCoin, regardless of the category. You earn 1 PC by offering a service and use 1 PC to book one.':
      'Cada sesión de 60 minutos equivale a 1 PixiCoin sin importar la categoría. Ganas 1 PC al ofrecer un servicio y usas 1 PC para reservar uno.',
    'When are PixiCoins transferred?': '¿Cuándo se transfieren los PixiCoins?',
    '1 PixiCoin is reserved when you book and transferred only after you confirm you received the service.': 'Se reserva 1 PixiCoin al reservar y se transfieren solo cuando confirmas que recibiste el servicio.',
    'Who can leave a rating?': '¿Quién puede calificar?',
    'Only the student receiving the service can rate the session, keeping feedback fair and safe.': 'Solo el estudiante que recibe el servicio puede calificar, para que las opiniones sean justas y seguras.',
    'Need direct support?': '¿Necesitas soporte directo?',
    'Describe your question or issue with a booking...': 'Describe tu pregunta o problema con una reserva...',
    'Send message to campus support': 'Enviar mensaje a soporte',
    'Back to Profile': 'Volver al Perfil',
    'Main navigation': 'Navegación principal',
    'Primary navigation': 'Navegación principal',
    'PixiCoins Home': 'Inicio de PixiCoins',
    'Completed service': 'Servicio completado',
    'Completed': 'Completado',
    'Reserved': 'Reservado',
    'Earned': 'Ganado',
    'Peer tutoring sessions': 'Tutorías entre pares',
    'Confirmed': 'Confirmada',

    // Toasts & errors
    'Enter a valid university email address.': 'Escribe un correo universitario válido.',
    'Enter your password.': 'Escribe tu contraseña.',
    'Enter your full name.': 'Escribe tu nombre completo.',
    'Enter a valid @university.edu email.': 'Escribe un correo @university.edu válido.',
    'Use at least 8 characters, including a letter and a number.': 'Usa mínimo 8 caracteres, con al menos una letra y un número.',
    'Enter your email first so we can send you a reset link.': 'Primero escribe tu correo para enviarte el enlace.',
    'Booking confirmed · 1 PixiCoin reserved': 'Reserva confirmada · 1 PixiCoin reservado',
    'Saved · you will find it in Services': 'Guardado · lo encontrarás en Servicios',
    'Removed from saved': 'Quitado de guardados',
    'Preferences saved': 'Preferencias guardadas',
    'Support message sent · We will reply by email': 'Mensaje enviado · Te responderemos por correo',
    'Choose a start time first': 'Primero elige la hora de inicio',
    'Pick at least one day and one time slot': 'Elige al menos un día y un horario',
    'Service paused': 'Servicio pausado',
    'Service resumed': 'Servicio reanudado',
    'Language: English': 'Idioma: inglés',
  };

  const DAYS = { Mon: 'Lun', Tue: 'Mar', Wed: 'Mié', Thu: 'Jue', Fri: 'Vie', Sat: 'Sáb', Sun: 'Dom' };
  const tr = (s) => ES[s] ?? null;

  const PATTERNS = [
    [/^(.+)’s profile$/, (m) => `Perfil de ${m[1]}`],
    [/^Services by (.+)$/, (m) => `Servicios de ${m[1]}`],
    [/^Hi, (.+)$/, (m) => `Hola, ${m[1]}`],
    [/^Welcome, (.+)$/, (m) => `Bienvenido, ${m[1]}`],
    [/^(With|with) (.+)$/, (m) => `con ${seg(m[2])}`],
    [/^Offered by (.+)$/, (m) => `Ofrecido por ${m[1]}`],
    [/^View (.+) profile$/, (m) => `Ver perfil de ${m[1]}`],
    [/^Video call with (.+)$/, (m) => `Videollamada con ${m[1]}`],
    [/^Rated ([\d.]+) out of 5 from (\d+) reviews$/, (m) => `Calificación ${m[1]} de 5 con ${m[2]} reseñas`],
    [/^Rated ([\d.]+) out of 5$/, (m) => `Calificación ${m[1]} de 5`],
    [/^(\d+) stars? selected$/, (m) => `${m[1]} estrella${m[1] === '1' ? '' : 's'} seleccionada${m[1] === '1' ? '' : 's'}`],
    [/^(\d+) stars?$/, (m) => `${m[1]} estrella${m[1] === '1' ? '' : 's'}`],
    [/^(\d+) services? shown$/, (m) => `${m[1]} servicio${m[1] === '1' ? '' : 's'}`],
    [/^(\d+) services?$/, (m) => `${m[1]} servicio${m[1] === '1' ? '' : 's'}`],
    [/^(\d+) PixiCoins?$/, (m) => `${m[1]} PixiCoin${m[1] === '1' ? '' : 's'}`],
    [/^Current balance: (\d+) PC$/, (m) => `Saldo actual: ${m[1]} PC`],
    [/^Your balance: (-?\d+) PC$/, (m) => `Tu saldo: ${m[1]} PC`],
    [/^(-?\d+) PC remaining$/, (m) => `Te quedan ${m[1]} PC`],
    [/^Need (\d+) more PC$/, (m) => `Te faltan ${m[1]} PC`],
    [/^You need (\d+) more PixiCoins? to book (.+)\.$/, (m) => `Te faltan ${m[1]} PixiCoins para reservar ${seg(m[2])}.`],
    [/^Remaining balance: (\d+) PC\. Transferred only after you confirm you received the service\.$/, (m) => `Saldo restante: ${m[1]} PC. Se transfieren solo cuando confirmas que recibiste el servicio.`],
    [/^Your session is scheduled with (.+)\.$/, (m) => `Tu sesión quedó agendada con ${m[1]}.`],
    [/^1 PixiCoin has been transferred to (.+) for (.+)\.$/, (m) => `Se transfirió 1 PixiCoin a ${m[1]} por ${seg(m[2])}.`],
    [/^When you confirm, 1 reserved PixiCoin is transferred to (.+)\.$/, (m) => `Al confirmar, el PixiCoin reservado se transfiere a ${m[1]}.`],
    [/^Your services \((\d+)\)$/, (m) => `Tus servicios (${m[1]})`],
    [/^Incoming requests \((\d+) pending\)$/, (m) => `Solicitudes recibidas (${m[1]} pendientes)`],
    [/^All \((\d+)\)$/, (m) => `Todas (${m[1]})`],
    [/^Upcoming \((\d+)\)$/, (m) => `Próximas (${m[1]})`],
    [/^Past \((\d+)\)$/, (m) => `Pasadas (${m[1]})`],
    [/^Pending \((\d+)\)$/, (m) => `Pendientes (${m[1]})`],
    [/^Providing \((\d+)\)$/, (m) => `Ofreciendo (${m[1]})`],
    [/^Sort by: (.+)$/, (m) => `Ordenar: ${tr(m[1]) || m[1]}`],
    [/^No services match "(.*)"$/, (m) => `Ningún servicio coincide con "${m[1]}"`],
    [/^Use your \+(\d+) welcome PixiCoins to book any service right away\.$/, (m) => `Usa tus +${m[1]} PixiCoins de bienvenida para reservar cualquier servicio.`],
    [/^Delete (.+)$/, (m) => `Eliminar ${seg(m[1])}`],
    [/^Reset link sent to (.+)$/, (m) => `Enlace enviado a ${m[1]}`],
    [/^★ (\d+) ratings? from people who booked$/, (m) => `★ ${m[1]} calificaciones de quienes reservaron`],
    [/^★ ([\d.]+) \((\d+) reviews\)$/, (m) => `★ ${m[1]} (${m[2]} reseñas)`],
    [/^(\d+) hours?$/, (m) => `${m[1]} hora${m[1] === '1' ? '' : 's'}`],
    [/^1 hour$/, () => '1 hora'],
    [/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (\d+) Nov(.*)$/, (m) => `${DAYS[m[1]]} ${m[2]} nov${m[3]}`],
    [/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)$/, (m) => DAYS[m[1]]],
    [/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)((?:, (?:Mon|Tue|Wed|Thu|Fri|Sat|Sun))+)$/, (m) => m[0].split(', ').map((d) => DAYS[d]).join(', ')],
    [/^(.+) · Your services$/, (m) => `${m[1]} · Tus servicios`],
    [/^(Reserved|Completed) · (.+)$/, (m) => `${tr(m[1])} · ${seg(m[2])}`],
    [/^Earned · Peer tutoring sessions \((\d+)\)$/, (m) => `Ganado · Tutorías entre pares (${m[1]})`],
  ];

  function seg(s) {
    const direct = tr(s);
    if (direct !== null) return direct;
    for (const [re, fn] of PATTERNS) {
      const m = s.match(re);
      if (m) return fn(m);
    }
    return s;
  }

  function translate(s) {
    const t = s.replace(/\s+/g, ' ').trim();
    if (!t || !/[A-Za-z]/.test(t)) return null;
    const direct = seg(t);
    if (direct !== t) return direct;
    for (const sep of [' · ', ' / ']) {
      if (t.includes(sep)) {
        const out = t.split(sep).map(seg).join(sep);
        if (out !== t) return out;
      }
    }
    return null;
  }

  const originals = new WeakMap();
  const ATTRS = ['placeholder', 'aria-label'];

  function translateTree(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      const orig = originals.has(n) ? originals.get(n) : n.nodeValue;
      const t = translate(orig);
      if (t) {
        if (!originals.has(n)) originals.set(n, orig);
        const lead = orig.match(/^\s*/)[0];
        const trail = orig.match(/\s*$/)[0];
        if (n.nodeValue !== lead + t + trail) n.nodeValue = lead + t + trail;
      }
    }
    const els = root.querySelectorAll ? root.querySelectorAll('[placeholder],[aria-label]') : [];
    els.forEach((el) => {
      ATTRS.forEach((a) => {
        if (!el.hasAttribute(a)) return;
        const key = `data-en-${a}`;
        const orig = el.getAttribute(key) ?? el.getAttribute(a);
        const t = translate(orig);
        if (t) {
          el.setAttribute(key, orig);
          if (el.getAttribute(a) !== t) el.setAttribute(a, t);
        }
      });
    });
  }

  function restoreTree(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) if (originals.has(n)) n.nodeValue = originals.get(n);
    root.querySelectorAll('[data-en-placeholder],[data-en-aria-label]').forEach((el) => {
      ATTRS.forEach((a) => {
        const key = `data-en-${a}`;
        if (el.hasAttribute(key)) el.setAttribute(a, el.getAttribute(key));
      });
    });
  }

  const isEs = () => typeof state !== 'undefined' && state.lang === 'es';
  let busy = false;
  function apply() {
    if (busy) return;
    busy = true;
    try {
      const es = isEs();
      document.documentElement.setAttribute('lang', es ? 'es' : 'en');
      if (es) {
        translateTree(document.body);
      } else {
        restoreTree(document.body);
      }
    } finally {
      busy = false;
    }
  }

  window.PixiI18n = { apply, translate };
  const observer = new MutationObserver(() => {
    if (isEs()) apply();
  });
  document.addEventListener('DOMContentLoaded', () => {
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    apply();
  });
})();
