const frase: string = "programacion en typescript es genial y typescript es divertido";
const palabras: string[] = frase.split(" ");
const frecuenciaPalabras = new Map<string, number>();

for (const palabra of palabras) {
    const conteoActual = frecuenciaPalabras.get(palabra) || 0;
    frecuenciaPalabras.set(palabra, conteoActual + 1);
}

frecuenciaPalabras.forEach((frecuencia, palabra) => {
    console.log(palabra + ": " + frecuencia);
});