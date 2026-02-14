// =============   VARIABLES GLOBALES   ============= //
let USUARIOS = {
    admin: "admin123",
    usuario: "1234",
    demo: "demo"
};
let usuarioActual = null;
let peliculasGlobales = [];
let peliculaEnEdiccion = null;
let slideActual = 0;
let cantidadSlidesPorPantalla = 3;
let busqueda = "";
let generoFiltro = "Todos";

// =============   INICIALIZACION DE APP   ============= //
document.addEventListener("DOMContentLoaded", ()=>{
    inicializarApp(); // Cargar aplicación //
    eventos();  // Cargar eventos //
    });


    function inicializarApp(){
        // Cargar usuarios registrados en localStorage
        cargarUsuariosRegistrados();

        //   Verificar si hay un usuario logueado   //
        let userLogged = localStorage.getItem("usuarioLogueado");
        if(userLogged){
            usuarioActual = JSON.parse(userLogged);
            mostrarDashboard();
        }

        // Cargar datos de peliculas de ejemplo la primera vez
        if (!localStorage.getItem("peliculas")){
            cargarDatosEjemplo();
        }
    }

    function cargarUsuariosRegistrados(){
        // obtener usuarios de localStorage y agregarlos a la variable USUARIOS
        let usuariosRegistrados = JSON.parse(localStorage.getItem("usuariosRegistrados"));
        if (usuariosRegistrados){
            Object.assign(USUARIOS, usuariosRegistrados);
        }
    }

    // =============   Eventos del usuario   ============= //
    function eventos (){
        //  Boton Login  //
        document.querySelector("#formLogin").addEventListener("submit", login);
        //  Boton Logout  //
        document.querySelector("#btnSalir").addEventListener("click", logout);
        //  Boton Register  //
        document.querySelector("#formRegister").addEventListener("submit", register);
        //  Boton Guardar  //
        document.querySelector("#btnGuardarPelicula").addEventListener("click", guardarPelicula);
        // Buscador y filtro
        let inputBuscar = document.querySelector("#inputBuscar");
        if (inputBuscar){
            inputBuscar.addEventListener("input", function(e){
                busqueda = e.target.value.trim().toLowerCase();
                aplicarFiltros();
            });
        }

        let selectGenero = document.querySelector("#selectGeneroFiltro");
        if (selectGenero){
            selectGenero.addEventListener("change", function(e){
                generoFiltro = e.target.value;
                aplicarFiltros();
            });
        }

        let btnLimpiar = document.querySelector("#btnLimpiarFiltros");
        if (btnLimpiar){
            btnLimpiar.addEventListener("click", function(){
                if (inputBuscar) inputBuscar.value = "";
                if (selectGenero) selectGenero.value = "Todos";
                busqueda = "";
                generoFiltro = "Todos";
                aplicarFiltros();
            });
        }
    }


    function login(e){
        e.preventDefault();
        let user = document.querySelector("#inputUser").value;
        let password = document.querySelector("#inputPassword").value;

        if (USUARIOS[user] && USUARIOS[user] === password){
            usuarioActual = user;
            localStorage.setItem("usuarioLogueado", JSON.stringify(user));
            mostrarDashboard();
            document.querySelector("#formLogin").reset();
        }else{
            alert("El usuario y contraseña no son validos");
        }
    }

    function mostrarDashboard(){
        document.querySelector("#loginSection").style.display = "none";
        document.querySelector("#btnEntrar").style.display = "none";
        document.querySelector("#dashboard").style.display = "block";
        document.querySelector("#btnSalir").style.display = "block";
        document.querySelector(".userLogged").textContent = usuarioActual;
        // Cargar peliculas
        cargarPeliculas();
    }

    function mostrarLogin(){
        document.querySelector("#loginSection").style.display = "flex";
        document.querySelector("#btnEntrar").style.display = "block";
        document.querySelector("#dashboard").style.display = "none";
        document.querySelector("#btnSalir").style.display = "none";
    }

    function logout(){
        let confirmar = confirm("¿Desea cerrar sesión?");
        if (confirmar){
            usuarioActual = null;
            localStorage.removeItem("usuarioLogueado");
            mostrarLogin();
            document.querySelector("#formLogin").reset();
        }
    }

    function register(e) {
        e.preventDefault();
        let nombre = document.querySelector("#inputNombre").value.trim();
        let email = document.querySelector("#inputEmail").value.trim();
        let usuario = document.querySelector("#inputUserReg").value.trim();
        let password = document.querySelector("#inputPasswordReg").value.trim();
        let confirmPassword = document.querySelector("#inputConfirmPassword").value.trim();

        // Validaciones
        if (!nombre || !email || !usuario || !password || !confirmPassword) {
            alert("Por favor completar todos los campos");
            return;
        }

        if (usuario.length < 4) {
            alert("El usuario debe contener minimo 4 caracteres");
            return;
        }

        if (password.length < 6) {
            alert("La contraseña debe contener minimo 6 caracteres");
            return;
        }

        if (password !== confirmPassword) {
            alert("Las contraseñas no coinciden");
            return;
        }

        // Verificar si el usuario ya existe
        if(USUARIOS[usuario]){
            alert("El usuario ya existe, por favor elige otro");
            return;
        }

        // Agregar usuario y guardar en localStorage (clave en minúsculas)
        USUARIOS[usuario] = password;
        let usuariosRegistrados = JSON.parse(localStorage.getItem("usuariosRegistrados")) || {};
        usuariosRegistrados[usuario] = password;
        localStorage.setItem("usuariosRegistrados", JSON.stringify(usuariosRegistrados));

        // exito
        alert("Usuario "+usuario+" registrado exitosamente ✅, inicia Sesión");

        // Limpiar formulario de registro
        document.querySelector("#formRegister").reset();
        document.querySelector("#Login-tab").click();
    }

    /* PELICULAS DE EJEMPLO */
    function cargarDatosEjemplo(){
        let peliculasEjemplo = [
            {
                id: 1,
                titulo: "Inception",
                genero: "Ciencia Ficcion",
                director: "Christopher Nolan",
                Ano: 2010,
                calificacion: 8.8,
                descripcion: "Un ladrón que roba secretos a través del uso de la tecnología, de compartir sueños es dado la tarea inversa de plantar una idea en la mente de un CEO.",
                imagen: "https://m.media-amazon.com/images/I/51s+qjv9ZlL._AC_.jpg"
            },
            {
                id: 2,
                titulo: "The Dark Knight",
                genero: "Accion",
                director: "Christopher Nolan",
                Ano: 2008,
                calificacion: 9.0,
                descripcion: "Cuando el Joker, un criminal psicópata, desata el caos en Gotham, Batman debe aceptar una de las pruebas más duras de su compromiso con la justicia.",
                imagen: "https://m.media-amazon.com/images/I/51s+qjv9ZlL._AC_.jpg"
            },
            {
                id: 3,
                titulo: "Forrest Gump",
                genero: "Drama",
                director: "Robert Zemeckis",
                Ano: 1994,
                calificacion: 8.8,
                descripcion: "La presidencia de Kennedy, la guerra de Vietnam, el escándalo de Watergate y otros eventos históricos se desarrollan a través de los ojos de un hombre común con un corazón extraordinario.",
                imagen: "https://m.media-amazon.com/images/I/51s+qjv9ZlL._AC_.jpg"
            }
        ];

        // Guardar en localStorage
        localStorage.setItem("peliculas", JSON.stringify(peliculasEjemplo));
    }

        // =============   cargar peliculas de ejemplo   ============= //
        function cargarPeliculas(){
            let peliculas = localStorage.getItem("peliculas");
            peliculasGlobales = peliculas ? JSON.parse(peliculas) : [];
            aplicarFiltros();
        }

        // =============   Aplicar filtros de búsqueda y género   ============= //
 // =============   Aplicar filtros de búsqueda y género   ============= //
function aplicarFiltros() {
    // Nos aseguramos de trabajar con los datos más recientes de localStorage
    let pelisData = localStorage.getItem("peliculas");
    peliculasGlobales = pelisData ? JSON.parse(pelisData) : [];
    
    let pelis = peliculasGlobales;

    // Actualizar opciones del filtro de géneros
    actualizarFiltroGeneros(pelis);

    let filtradas = pelis.filter(p => {
        let matchSearch = true;
        if (busqueda) {
            let hay = (p.titulo + " " + (p.director || "") + " " + (p.descripcion || "")).toLowerCase();
            matchSearch = hay.includes(busqueda);
        }
        let matchGenero = (generoFiltro === "Todos" || !generoFiltro) ? true : (p.genero === generoFiltro);
        return matchSearch && matchGenero;
    });

    // Renderizamos AMBAS secciones con los datos filtrados/actualizados
    renderizarSlides(filtradas);
    renderizarGrid(filtradas);
}
        function actualizarFiltroGeneros(pelis){
            let select = document.querySelector('#selectGeneroFiltro');
            if (!select) return;
            let current = select.value || 'Todos';
            let generos = Array.from(new Set((pelis||[]).map(p => p.genero).filter(Boolean)));
            select.innerHTML = '<option value="Todos">Todos los géneros</option>' + generos.map(g => `<option value="${g}">${g}</option>`).join('');
            if (generos.includes(current) || current === 'Todos') select.value = current; else select.value = 'Todos';
            generoFiltro = select.value;
        }

        // =============   Renderizar Peliculas   ============= //
        function renderizarGrid( pelis ){
            let grid = document.querySelector("#gridPeliculas");
            let sinResultados = document.querySelector("#sinResultados");

            if (pelis.length === 0){
                grid.innerHTML = "";
                sinResultados.style.display = "block";
                return;
            }

            sinResultados.style.display = "none";
            grid.innerHTML = pelis.map( p =>
                `
                <div class="col-md-6 col-lg-4 col-xl-3">
                    <div class="movie-card">
                        <img src="${p.imagen}" class="movie-image" onerror="this.src='https://via.placeholder.com/300x450?text=No+Image'">
                        <div class="movie-content">
                            <h5 class="movie-title">${p.titulo}</h5>
                            <span class="movie-genero">${p.genero}</span>
                            <div class="movie-meta"><b>${p.Ano}</b> - ${p.director}</div>
                            <div class="movie-rating">✨ ${p.calificacion}/10</div>
                            <p class="movie-descripcion">${p.descripcion}</p>
                            <div class="movie-actions">
                                <button class="btn btn-info btn-sm" onclick="verDetalles(${p.id})"> <i class="bi bi-eye"></i> Detalles</button>
                                <button class="btn btn-warning btn-sm" onclick="editarPelicula(${p.id})"> <i class="bi bi-pencil-square"></i> Editar</button>
                                <button class="btn btn-danger btn-sm" onclick="eliminarPelicula(${p.id})"> <i class="bi bi-trash"></i>Eliminar</button>
                            </div>
                        </div>
                    </div>
                </div>
                `
            ).join("");
        }

        // =============   Renderizar Slides   ============= //
        function renderizarSlides(pelis){
            let slideContainer = document.querySelector("#slideContainer");
            let slideIndicadores = document.querySelector("#slideIndicadores");

            if (pelis.length === 0){
                slideContainer.innerHTML = "";
                slideIndicadores.innerHTML = "";
                return;
            }

            // Resetear posición
            slideActual = 0;

            // Generar slides
            slideContainer.innerHTML = pelis.map((p, index) =>
                `
                <div class="slide-item" data-index="${index}">
                    <img src="${p.imagen}" class="slide-image" onerror="this.src='https://via.placeholder.com/300x450?text=No+Image'" alt="${p.titulo}">
                    <div class="slide-info">
                        <h6 class="slide-title">${p.titulo}</h6>
                        <small class="slide-genero">${p.genero}</small>
                        <div class="slide-meta">${p.director} • ${p.Ano}</div>
                        <div class="slide-rating">⭐ ${p.calificacion}/10</div>
                        <p class="slide-descripcion">${p.descripcion}</p>
                    </div>
                </div>
                `
            ).join("");

            // Generar indicadores
            let totalSlides = Math.ceil(pelis.length / cantidadSlidesPorPantalla);
            slideIndicadores.innerHTML = Array.from({length: totalSlides}, (_, i) =>
                `<button class="slide-punto ${i === 0 ? 'active' : ''}" data-slide="${i}" onclick="irAlSlide(${i})"></button>`
            ).join("");

            actualizarPosicionSlides();
        }

        // =============   Actualizar posición de slides   ============= //
        function actualizarPosicionSlides(){
            let slideContainer = document.querySelector("#slideContainer");
            let slides = document.querySelectorAll(".slide-item");
            let anchoSlide = 100 / cantidadSlidesPorPantalla;
            let desplazamiento = -(slideActual * cantidadSlidesPorPantalla * anchoSlide);
            
            slideContainer.style.transform = `translateX(${desplazamiento}%)`;
            
            // Actualizar indicadores
            document.querySelectorAll(".slide-punto").forEach((btn, index) => {
                btn.classList.toggle("active", index === slideActual);
            });
        }

        // =============   Deslizar al siguiente   ============= //
        function deslizarSiguiente(){
            let totalSlides = Math.ceil(peliculasGlobales.length / cantidadSlidesPorPantalla);
            if (slideActual < totalSlides - 1){
                slideActual++;
                actualizarPosicionSlides();
            }
        }

        // =============   Deslizar al anterior   ============= //
        function deslizarAnterior(){
            if (slideActual > 0){
                slideActual--;
                actualizarPosicionSlides();
            }
        }

        // =============   Ir a un slide específico   ============= //
        function irAlSlide(index){
            slideActual = index;
            actualizarPosicionSlides();
        }

        // =============   Renderizar Carrusel   ============= //
        function guardarPelicula(){
            let titulo = document.querySelector("#inputTitulo").value.trim();
            let genero = document.querySelector("#inputGenero").value;
            let director = document.querySelector("#inputDirector").value.trim();
            let ano = document.querySelector("#inputAno").value;
            let calificacion = document.querySelector("#inputCalificacion").value;
            let descripcion = document.querySelector("#inputDescripcion").value.trim();
            let imagen = document.querySelector("#inputImagen").value.trim();

            if (!titulo || !genero || !director || !ano || !calificacion || !descripcion || !imagen){
                alert("Por favor completar todos los campos");
                return;
            }

            if (peliculaEnEdiccion){
                // MODO EDICIÓN: Actualizar película existente
                let peliculaIndex = peliculasGlobales.findIndex(p => p.id === peliculaEnEdiccion);
                if (peliculaIndex !== -1){
                    peliculasGlobales[peliculaIndex] = {
                        id: peliculaEnEdiccion,
                        titulo: titulo,
                        genero: genero,
                        director: director,
                        Ano: parseInt(ano),
                        calificacion: parseFloat(calificacion),
                        descripcion: descripcion,
                        imagen: imagen
                    };
                    localStorage.setItem("peliculas", JSON.stringify(peliculasGlobales));
                    alert("Película actualizada exitosamente ✅");
                }
            } else {
                // MODO AGREGAR: Crear película nueva
                let nuevaPelicula = {
                    id: Date.now(),
                    titulo: titulo,
                    genero: genero,
                    director: director,
                    Ano: parseInt(ano),
                    calificacion: parseFloat(calificacion),
                    descripcion: descripcion,
                    imagen: imagen
                };
                peliculasGlobales.push(nuevaPelicula);
                localStorage.setItem("peliculas", JSON.stringify(peliculasGlobales));
                alert("Película agregada exitosamente ✅");
            }
            
            // ACTUALIZAR CARRUSEL Y GRID PRIMERO (aplicar filtros actuales)
            aplicarFiltros();
            
            // Limpiar y cerrar después
            peliculaEnEdiccion = null;
            document.querySelector("#formPelicula").reset();
            document.querySelector("#modalAppLabel").textContent = "Agregar Película";
            
            // Cerrar modal de forma segura
            try {
                let modalElement = document.querySelector("#modalApp");
                if (modalElement) {
                    bootstrap.Modal.getOrCreateInstance(modalElement).hide();
                }
            } catch(e) {
                console.log("Modal cerrado");
            }
        }

        // =============   Eliminar Película   ============= //

        function eliminarPelicula(id) {
    let confirmar = confirm("¿Desea eliminar esta película?");
    if (!confirmar) return;

    // Filtramos el array global
    peliculasGlobales = peliculasGlobales.filter(p => p.id !== id);
    
    // Guardamos en LocalStorage
    localStorage.setItem("peliculas", JSON.stringify(peliculasGlobales));
    
    // Refrescamos toda la interfaz (Grid y Carrusel)
    aplicarFiltros(); 
    
    alert("Película eliminada exitosamente ✅");
}

        // =============   Ver Detalles   ============= //
        function verDetalles(id){
            let pelicula = peliculasGlobales.find(p => p.id === id);
            if (pelicula){
                alert(`${pelicula.titulo}\n\nGénero: ${pelicula.genero}\nDirector: ${pelicula.director}\nAño: ${pelicula.Ano}\nCalificación: ${pelicula.calificacion}/10\n\nDescripción:\n${pelicula.descripcion}`);
            }
        }

        // =============   Editar Película   ============= //
        function editarPelicula(id){
            let pelicula = peliculasGlobales.find(p => p.id === id);
            if (!pelicula) return;

            // Establecer que estamos en modo edición
            peliculaEnEdiccion = id;

            document.querySelector("#inputTitulo").value = pelicula.titulo;
            document.querySelector("#inputGenero").value = pelicula.genero;
            document.querySelector("#inputDirector").value = pelicula.director;
            document.querySelector("#inputAno").value = pelicula.Ano;
            document.querySelector("#inputCalificacion").value = pelicula.calificacion;
            document.querySelector("#inputDescripcion").value = pelicula.descripcion;
            document.querySelector("#inputImagen").value = pelicula.imagen;

            // Cambiar titulo del modal
            document.querySelector("#modalAppLabel").textContent = "Editar Película";

            // Abrir modal
            let modalElement = document.querySelector("#modalApp");
            let modal = new bootstrap.Modal(modalElement);
            modal.show();
        }

        // =============   Resetear formulario cuando se abre modal para agregar ============= //
        if (document.querySelector("#modalApp")){
            document.querySelector("#modalApp").addEventListener("show.bs.modal", function(){
                // Si NO estamos editando, resetear el formulario
                if (!peliculaEnEdiccion){
                    document.querySelector("#formPelicula").reset();
                    document.querySelector("#modalAppLabel").textContent = "Agregar Película";
                }
            });
        }