const temperaturasCelsius: number[] = [0, 15, 25, 30, -5, 40];

const temperaturasFahrenheit: number[] = temperaturasCelsius.map(celsius => celsius * 9 / 5 + 32);

console.log(temperaturasCelsius);
console.log(temperaturasFahrenheit);