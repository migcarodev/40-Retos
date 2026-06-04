const USUARIO_VALIDO = "admin";
const CONTRASEÑA_VALIDA = "secure123";

function login(usuario: string, contrasenia: string): string {
    if (!usuario.trim()) {
        return "Error: El nombre de usuario no puede estar vacío.";
    }
    if (contrasenia.length < 6) {
        return "Error: La contraseña debe tener al menos 6 caracteres.";
    }
    if (usuario !== USUARIO_VALIDO || contrasenia !== CONTRASEÑA_VALIDA) {
        return "Error: El usuario o la contraseña son incorrectos.";
    }
    return "Login exitoso";
}

console.log(login("", "123456"));
console.log(login("admin", "123"));
console.log(login("usuario_incorrecto", "secure123"));
console.log(login("admin", "secure123"));