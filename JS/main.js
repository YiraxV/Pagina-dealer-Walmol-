//carrusel
const carousel = document.getElementById("carousel");
const next = document.getElementById("next");
const prev = document.getElementById("prev")
const cards = [...carousel.children]

 //aqui duplico las cartas para crear el efecto infinito
cards.forEach(card => {
    carousel.appendChild(card.cloneNode(true));
});

let position = 0;
const cardWidth = 212; // 180px + gap

next.addEventListener("click", () => {
    position++;

    carousel.style.transition = "transform .5s";
    carousel.style.transform = `translateX(-${position * cardWidth}px)`;

    if (position >= cards.length) {
        setTimeout(() => {
            carousel.style.transition = "none";
            position = 0;
            carousel.style.transform = `translateX(0px)`;
        }, 500);
    }
});

prev.addEventListener("click", () => {

    if(position === 0){

        carousel.style.transition="none";
        position = cards.length;
        carousel.style.transform=`translateX(-${position*cardWidth}px)`;

        setTimeout(()=>{
            position--;
            carousel.style.transition="transform .5s";
            carousel.style.transform=`translateX(-${position*cardWidth}px)`;
        },20);

    }else{

        position--;
        carousel.style.transition="transform .5s";
        carousel.style.transform=`translateX(-${position*cardWidth}px)`;

    }

});


// contactanos
const Cnombre = document.getElementById("C-nombre");
const Ccorreo = document.getElementById("C-email");
const Cnumero = document.getElementById("C-numero");
const Cmensaje = document.getElementById("C-comentario");

const contactos = document.getElementById("contacto");
const EnviarMensaje = document.getElementById("enviar-mensaje");
const mensajeContacto = document.getElementById("mensaje-contacto");

if (contactos) {

    contactos.addEventListener("submit", function (e) {

        e.preventDefault();

        const ContactoInfo = {

            nombre: Cnombre.value,
            correo: Ccorreo.value,
            numero: Cnumero.value,
            mensaje: Cmensaje.value

        };

        const clientes = JSON.parse(localStorage.getItem("ContactoClientes")) || [];

        clientes.push(ContactoInfo);

        localStorage.setItem("ContactoClientes", JSON.stringify(clientes));

        console.log(clientes);

        // Cambiar texto del botón
        EnviarMensaje.textContent = "Enviado correctamente";

        // Mostrar mensaje
        mensajeContacto.classList.remove("hidden");
        mensajeContacto.classList.add("flex");

        // Limpiar formulario
        contactos.reset();

        // Ocultar mensaje después de 4 segundos
        setTimeout(function () {

            mensajeContacto.classList.add("hidden");
            mensajeContacto.classList.remove("flex");

            EnviarMensaje.textContent = "Enviar Mensaje";

        }, 4000);

    });

}





// buscador
const buscador = document.querySelector("#buscador");
const vehiculos = document.querySelectorAll(".vehiculo");

if (buscador) {
    buscador.addEventListener("input", function () {

        const texto = this.value.toLowerCase().trim();

        vehiculos.forEach(function (vehiculo) {

            const nombre = vehiculo.dataset.nombre.toLowerCase();

            if (nombre.includes(texto)) {
                vehiculo.classList.remove("hidden");
            } else {
                vehiculo.classList.add("hidden");
            }

        });
        

    });
}



// financiamiento form
const Nombre = document.getElementById("Nombre");
const Apellido = document.getElementById("Apellido");
const Correo = document.getElementById("Correo");
const Telefono = document.getElementById("Telefono");
const Vehiculo = document.getElementById("Vehiculo");
const MontoAFinanciar = document.getElementById("Monto");
const IngresosMensuales = document.getElementById("Ingresos");
const TiempoLaborando = document.getElementById("Tiempo-laborando");
const Comentario = document.getElementById("Comentario");

const solicitar = document.getElementById("Solicitar");
const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");

if (formulario) {

    formulario.addEventListener("submit", function (e) {

        e.preventDefault();

        // Crear objeto con los datos
        const datos = {

            nombre: Nombre.value,
            apellido: Apellido.value,
            correo: Correo.value,
            telefono: Telefono.value,
            vehiculo: Vehiculo.value,
            montoAFinanciar: MontoAFinanciar.value,
            ingresosMensuales: IngresosMensuales.value,
            tiempoLaborando: TiempoLaborando.value,
            comentario: Comentario.value

        };

        // Obtener clientes guardados
        const clientes = JSON.parse(localStorage.getItem("clientes")) || [];

        // Agregar nuevo cliente
        clientes.push(datos);

        // Guardar nuevamente
        localStorage.setItem("clientes", JSON.stringify(clientes));

        // Cambiar texto del botón
        solicitar.textContent = "Enviado correctamente";

        // Mostrar mensaje
        mensaje.classList.remove("hidden");
        mensaje.classList.add("flex");

        // Limpiar formulario
        formulario.reset();

        // Mostrar en consola
        console.log(JSON.parse(localStorage.getItem("clientes")));

        // Ocultar mensaje después de 4 segundos
        setTimeout(function () {

            mensaje.classList.add("hidden");
            mensaje.classList.remove("flex");

            solicitar.textContent = "Solicitar Financiamiento";

        }, 4000);

    });

}



const menuBtn = document.getElementById("menu-btn");
const menuMobile = document.getElementById("menu-mobile");

if(menuBtn && menuMobile){

    menuBtn.addEventListener("click", ()=>{

        menuMobile.classList.toggle("hidden");

        if(menuMobile.classList.contains("hidden")){

            menuBtn.textContent="☰";

        }else{

            menuBtn.textContent="✕";

        }

    });

}