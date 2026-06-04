const etiquetas = new Set<string>();

etiquetas.add("tecnología");
etiquetas.add("IA");
etiquetas.add("tecnología");
etiquetas.add("desarrollo");
etiquetas.add("IA");

console.log(etiquetas.size);
etiquetas.forEach(etiqueta => console.log(etiqueta));

console.log(etiquetas.has("IA"));

etiquetas.delete("desarrollo");

etiquetas.forEach(etiqueta => console.log(etiqueta));