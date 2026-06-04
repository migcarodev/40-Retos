const contactos = new Map<string, string>();

contactos.set("Carlos", "555-1234");
contactos.set("Ana", "555-5678");
contactos.set("Luis", "555-9012");
contactos.set("Sofia", "555-3456");
contactos.set("Pedro", "555-7890");

console.log(contactos.get("Ana"));
console.log(contactos.get("Sofia"));

contactos.delete("Luis");

contactos.forEach((telefono, nombre) => {
    console.log(nombre + ": " + telefono);
});