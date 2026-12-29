<?php

require_once "conexion.php";

// Verificar el método de envío
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: contacto.html");
    exit();
}

// Recibir los datos del formulario
$nombre = trim($_POST["nombre"] ?? "");
$correo = trim($_POST["correo"] ?? "");
$mensaje = trim($_POST["mensaje"] ?? "");

// Validar los datos
if (
    $nombre === "" ||
    $mensaje === "" ||
    !filter_var($correo, FILTER_VALIDATE_EMAIL) ||
    strlen($nombre) > 100 ||
    strlen($correo) > 150 ||
    strlen($mensaje) > 10000
) {
    http_response_code(400);
    die("Por favor, verifica los datos del formulario.");
}

try {

    // Guardar la consulta en MySQL
    $sql = "INSERT INTO mensajes_contacto
            (nombre, correo, mensaje)
            VALUES (?, ?, ?)";

    $consulta = $conexion->prepare($sql);

    $consulta->execute([
        $nombre,
        $correo,
        $mensaje
    ]);

    // Mostrar confirmación
    echo "<!DOCTYPE html>
    <html lang='es'>
    <head>
        <meta charset='UTF-8'>
        <meta name='viewport' content='width=device-width, initial-scale=1.0'>
        <title>Consulta registrada</title>
        <link rel='stylesheet' href='style.css'>
    </head>
    <body>

        <main class='contenido-pagina'>

            <h1>¡Consulta registrada correctamente!</h1>

            <p>
                Gracias por comunicarte con Consulta con Confianza.
                Tu mensaje ha sido guardado correctamente.
            </p>

            <a href='contacto.html'>
                Volver a contacto
            </a>

        </main>

    </body>
    </html>";

} catch (PDOException $e) {

    error_log($e->getMessage());

    http_response_code(500);

    echo "Ocurrió un error al guardar la consulta.";
}