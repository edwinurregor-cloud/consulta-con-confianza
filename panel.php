<?php
session_start();

if (!isset($_SESSION["id_usuario"])) {
    header("Location: index.html");
    exit();
}

$nombre = htmlspecialchars(
    $_SESSION["nombre"] ?? "Usuario",
    ENT_QUOTES,
    "UTF-8"
);
?>

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Panel - Consulta con Confianza</title>

    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="panel.css">
</head>

<body>

    <header class="encabezado">

        <a href="panel.php" class="logo">
            <img src="imagenes/logo.png"
                 alt="Logo Consulta con Confianza">
        </a>

        <nav class="menu">
            <a href="panel.php">Mi panel</a>
            <a href="servicios.html">Servicios</a>
            <a href="guias.html">Guías</a>
            <a href="nosotros.html">Nosotros</a>
            <a href="contacto.html">Contacto</a>
            <a href="cerrar_sesion.php">Cerrar sesión</a>
        </nav>

    </header>

    <main class="panel-contenedor">

        <section class="panel-bienvenida">

            <h1>¡Bienvenido, <?php echo $nombre; ?>!</h1>

            <p>
                Has iniciado sesión correctamente.
                Bienvenido a Consulta con Confianza.
            </p>

        </section>

        <section class="panel-opciones">

            <h2>¿Qué deseas hacer hoy?</h2>

            <div class="panel-tarjetas">

                <a href="servicios.html" class="panel-tarjeta">
                    <span class="panel-icono">💻</span>
                    <h3>Servicios</h3>
                    <p>Explora nuestros servicios digitales.</p>
                </a>

                <a href="guias.html" class="panel-tarjeta">
                    <span class="panel-icono">📚</span>
                    <h3>Guías</h3>
                    <p>Aprende a utilizar herramientas digitales.</p>
                </a>

                <a href="nosotros.html" class="panel-tarjeta">
                    <span class="panel-icono">🤝</span>
                    <h3>Nosotros</h3>
                    <p>Conoce nuestro proyecto.</p>
                </a>

                <a href="contacto.html" class="panel-tarjeta">
                    <span class="panel-icono">📞</span>
                    <h3>Contacto</h3>
                    <p>Estamos aquí para ayudarte.</p>
                </a>

            </div>

        </section>

        <section class="panel-lecciones">

            <h2>Continúa aprendiendo</h2>

            <p>Descubre nuestras guías digitales.</p>

            <a href="guias.html" class="panel-boton">
                Ver guías
            </a>

        </section>

        <div class="panel-salir">
            <a href="cerrar_sesion.php">Cerrar sesión</a>
        </div>

    </main>

</body>
</html>