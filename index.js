// execice1
//var x = 5
//let y = 10
//const z = 15

//x = 4;
//y = 10;
//z = 9;

// execice2
// function testscope(){
//     if(true)
//     {
//         var a = "var visible partout";
//         let b = "let visible ici seulement";
//     }
//     console.log(a);
//     console.log(b); // Pourquoi erreur ?

// }
// testscope();

// execice3
// console.log(sayHello("siham"));
// function sayHello(name) {
//   return `Bonjour ${name}`;
// }

// const sayHelloArrow = (name) => `Bonjour ${name}`;


// console.log(sayHelloArrow("Aya"));

// fonction classique peut etre appeler avant de la definir le contaire de fonction fleche

// execice4
// const person = {
//   name: "Sara",
//   sayHello: function () {
//     console.log("Bonjour " + this.name);
//   },
//   sayHelloArrow: () => {
//     console.log("Bonjour " + this.name);
//   },
// };

// person.sayHello();
// person.sayHelloArrow();

// suite exercice4
// index.js
// import message, { PI, carre } from "./mathUtils.js";

// message(); // 📘 Module mathUtils chargé !
// console.log("PI =", PI);
// console.log("Carré de 5 =", carre(5));

// exercice5
// const fruits = ["pomme", "banane", "orange"];
//fruits.push("kiwi");
// fruits.pop();
// console.log(fruits);

// exercice6
// const nums = [1, 2, 3, 4, 5];


// Multiplie chaque nombre par 2
// console.log(nums.map(n => n * 2));


// Garde seulement les nombres pairs
// console.log(nums.filter(n => n % 2 === 0));


// Calcule la somme totale
// console.log(nums.reduce((sum, n) => sum + n, 0));

// exercice7
// console.log(nums.find(n => n > 3));
// console.log(nums.some(n => n < 0));
// console.log(nums.every(n => n > 0));

// exercice8
// const user = { id: 1, name: "Ali", city: "Rabat" };


// Déstructuration
// const { name, city } = user;
// console.log(`${name} habite à ${city}`);


// Renommage
// const { name: fullName, ...rest } = user;
// console.log(fullName);
// console.log(rest);

// exercice9
// const p = new Promise((resolve) => {
//   setTimeout(() => resolve("Opération terminée !"), 2000);
// });


// p.then(result => console.log(result));

// exercice10
// async function getUsers() {
//   try {
//     const res = await fetch("https://jsonplaceholder.typicode.com/users");
//     const data = await res.json();
//     console.log(data);
//   } catch (e) {
//     console.error("Erreur :", e.message);
//   }
// }


// getUsers();

// exercice11
// const name = "Nadia";
// const hour = new Date().getHours();
// console.log(`Bonjour ${name}, il est ${hour}h`);

// exercice12
// const arr1 = [1, 2];
// const arr2 = [...arr1, 3, 4];
// console.log(arr2);

// function sum(...numbers) {
//   return numbers.reduce((a, b) => a + b, 0);
// }
// console.log(sum(1, 2, 3, 4));

// exercice13
// const settings = { theme: null };
// console.log(settings.theme ?? "light"); // light


// const user2 = { profile: { email: "x@y.com" } };
// console.log(user2.profile?.email); // x@y.com
// console.log(user2.address?.city);  // undefined

const produits=[
    {nom: "Lait", prix: 7, dateexpir: "2025-12-01"},
    {nom: "fromage", prix: 10, dateexpir: "2024-01-01"},
    {nom: "creme", prix: 20, dateexpir: "2026-02-15"},
];
const aujourdHui = new Date();


const valides = produits.filter(p => new Date(p.dateexpir) > aujourdHui);
const total = valides.reduce((s, p) => s + p.prix, 0);


// console.log("Produits valides :", valides);
console.log("Total :", total, "DH");
