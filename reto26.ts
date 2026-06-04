interface Perfil {
    nombre: string;
    profesion: string;
    experiencia: number;
    habilidades: string[];
}

const perfilOriginal: Perfil = {
    nombre: "Miguel Caro",
    profesion: "Desarrollador de Software",
    experiencia: 2,
    habilidades: ["TypeScript", "Git", "Node.js"]
};

const perfilClonado: Perfil = {
    ...perfilOriginal,
    nombre: "Angel Suarez",
    experiencia: 5
};

console.log(perfilOriginal);
console.log(perfilClonado);

const claves = Object.keys(perfilOriginal);
console.log(claves);