<?php
require_once "conexion.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $nombre = trim($_POST["nombre"] ?? "");
    $correo = trim($_POST["correo"] ?? "");
    $contrasena = $_POST["contrasena"] ?? "";

    // Validar los datos
    if (
        $nombre === "" ||
        !filter_var($correo, FILTER_VALIDATE_EMAIL) ||
        strlen($contrasena) < 8
    ) {
        die("Verifica tus datos. La contraseña debe tener mínimo 8 caracteres.");
    }

    try {
        // Verificar si el correo ya existe
        $sql = "SELECT id FROM usuarios WHERE correo = ?";
        $consulta = $conexion->prepare($sql);
        $consulta->execute([$correo]);

        if ($consulta->fetch()) {
            die("Este correo ya está registrado.");
        }

        // Proteger contraseña
        $clave_segura = password_hash(
            $contrasena,
            PASSWORD_DEFAULT
        );

        // Guardar usuario
        $sql = "INSERT INTO usuarios
                (nombre, correo, contrasena)
                VALUES (?, ?, ?)";

        $consulta = $conexion->prepare($sql);

        $consulta->execute([
            $nombre,
            $correo,
            $clave_segura
        ]);

        echo "Usuario registrado correctamente.";

    } catch (PDOException $e) {
        error_log($e->getMessage());
        echo "No se pudo completar el registro.";
    }
}
?>