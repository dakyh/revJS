// 🦁 Importe cette fonction
import { prompt } from "./helper.js";
<<<<<<< Updated upstream
let num1 = Number(await prompt("donnner un nombre "));
let num2 = Number(await prompt("donner un autre nombre "));
if (Number.isNaN(num1) && Number.isNaN(num2)) {
  console.log("DONNER DES NOMBRES POUR FAIRE LE CALCUL");
} else {
  let addition = num1 + num2;
  let soustraction = num1 - num2;
  let division;
  console.log("ADDITION-MASTER ™️= ", addition);
  console.log("SOUSTRACTION-MASTER ™️= ", soustraction);
  if (num2 != 0) {
    division = num1 / num2;
    console.log("le resultat de la division est : ", division);
  } else {
    console.log("la division par zero n'est pas possible ");
  }
}
=======
>>>>>>> Stashed changes

// 🦁 Utilise la fonction "prompt" pour demander le premier nombre à l'utilisateur
// 🦁 Stocke le résultat dans une variable "firstNumber" et utilise `Number()` pour convertir la valeur en nombre
// 💡 await prompt('Enter your name: ') permet de récupérer la valeur saisie par l'utilisateur

<<<<<<< Updated upstream
// 🦁 Fais la même chose pour la variable "secondNumber"
=======
const mail = prompt("Enter recipient your email: jeanmichel@gmail.com ");
const object = prompt("Enter your object : Rdv à 15h ");
const message = prompt(
  "Enter your message : On avait rendez-vous à 15h, où es-tu ! C'est urgent."
);

// 🦁 Récupère le mail, l'objet et le message
>>>>>>> Stashed changes

// 🦁 Affiche l'addition des deux nombres
