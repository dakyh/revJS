// 🦁 Importe cette fonction
import { prompt } from "./helper.js";

console.log("NODE-MAILER ™️");
let mail = await prompt("Enter recipient your email : ");
let objet = await prompt("Enter your object : ");
let message = await prompt("Enter your message : ");

// 🦁 Récupère le mail, l'objet et le message

/* 
console.log(
  "The mail is sending... \n To user : ",
  mail,
  "\n Object :",
  objet,
  "\n Message",
  message
);
*/
if (mail.length === 0 || objet.length === 0 || message.length === 0) {
  console.log("un champs ne dois pas etre vide ");
} else {
  console.log(
    `The mail is sending... \nTo user : ${mail} \nObject : ${objet} \nMessage : ${message}`
  );
}

// 🦁 Affiche un log
// - Indiquant que le mail est en train d'être envoyé
// - Le mail du destinataire
// - L'objet du mail
// - Le message du mail
