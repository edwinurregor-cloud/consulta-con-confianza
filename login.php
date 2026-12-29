<?php
session_start();
require_once "conexion.php";

// Verificar que los datos lleguen por POST
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    // Recibir correo y contraseña
    $correo = trim($_POST["correo"] ?? "");
    $contrasena = $_POST["contrasena"] ?? "";

    // Validar campos
    if ($correo === "" || $contrasena === "") {
        die("Debes completar todos los campos.");
    }

    try {

        // Buscar usuario en la base de datos
        $sql = "SELECT id, nombre, correo, contrasena
                FROM usuarios
                WHERE correo = ?";

        $consulta = $conexion->prepare($sql);
        $consulta->execute([$correo]);

        $datos = $consulta->fetch(PDO::FETCH_ASSOC);

        // Verificar contraseña
        if (
            $datos &&
            password_verify($contrasena, $datos["contrasena"])
        ) {

            // Proteger la sesión
            session_regenerate_id(true);

            // Guardar datos del usuario
            $_SESSION["id_usuario"] = $datos["id"];
            $_SESSION["correo"] = $datos["correo"];
            $_SESSION["nombre"] = $datos["nombre"];

            // Redirigir al panel
            header("Location: panel.php");
            exit();

        } else {
            echo "Correo o contraseña incorrectos.";
        }

    } catch (PDOException $e) {

        error_log($e->getMessage());
        echo "Ocurrió un error al iniciar sesión.";

    }

} else {

    header("Location: index.html");
    exit();

}
?>