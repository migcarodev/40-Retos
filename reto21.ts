const contrasenas: string[] = ["securePass123", "mySecretWord", "adminAccess9", "userPassword", "superValid78"];

const todasValidas = contrasenas.every(password => password.length >= 8);
const algunaEsAdmin = contrasenas.some(password => password.includes("admin"));

console.log("¿Todas tienen al menos 8 caracteres?: " + todasValidas);
console.log("¿Alguna contiene la palabra 'admin'?: " + algunaEsAdmin);