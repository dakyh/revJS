import { prompt } from "./helper.js";

console.log("ADDITION-MASTER ™️");

// 🦁 Affiche une log en utilisant les template string pour expliquer que l'utilisateur doit choisir entre
// 1. Addition
// 2. Soustraction

// 🦁 Demande avec `await prompt` la réponse de l'utilisateur. (dans une variable `operator`)

// 🦁 Si la réponse n'est pas égale à 1 ou 2, affiche une log d'erreur et quitte le programme avec `process.exit(1)`
// 💡 Pour ça, on va utiliser deux conditions dans notre if
// 📖 https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND
// 💡 if (condition1 && condition2)
// 💡 On vérifie que la condition1 est vraie mais AUSSI la condition2 !

const firstNumber = Number(await prompt("Enter the first number : "));

if (Number.isNaN(firstNumber)) {
  console.log("Error : firstNumber is not a number");
  process.exit(1);
}

const secondNumber = Number(await prompt("Enter the second number : "));

if (Number.isNaN(secondNumber)) {
  console.log("Error : secondNumber is not a number");
  process.exit(1);
}

/*let choix = await prompt("choisis 1 pour (+) ou 2 pour (-) ");
if (choix == "1") {
  console.log(`le resultat est : ${firstNumber + secondNumber}`);
} else if (choix == "2") {
  console.log(`le resultat est : ${firstNumber - secondNumber}`);
} else {
  console.log("il faut choisir entre 1 ou 2");
  process.exit(1);
}*/
if (
  firstNumber > -100000000000000 &&
  firstNumber < 100000000000000 &&
  secondNumber > -100000000000000 &&
  secondNumber < 100000000000000
) {
  let choix;
  while (choix != "1" && choix != "2" && choix != "3" && choix != "4") {
    choix = await prompt(
      "choisis : 1 pour (+) , 2 pour (-) , 3 pour (*) , 4 pour (/) "
    );
  }

  switch (choix) {
    case "1":
      console.log(`le resultat est : ${firstNumber + secondNumber}`);
      break;

    case "2":
      console.log(`le resultat est : ${firstNumber - secondNumber}`);
      break;
    case "3":
      console.log(`le resultat est : ${firstNumber * secondNumber}`);
      break;

    case "4":
      if (secondNumber == 0) {
        console.log("la division par zero est impossible");
        process.exit(1);
      } else {
        console.log(`le resultat est : ${firstNumber / secondNumber}`);
        break;
      }

    default:
      console.log("il faut choisir entre 1 ou 2");
      process.exit(1);
  }
} else {
  console.log(
    "donner des nombres compris entre a -100000000000000 et 100000000000000 "
  );
}
// 🦁 Utilise switch pour gérer les différents cas
// 📖 https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch
// 💡 switch (operator) {
// 💡   case '1':
// 💡     ...
// 💡     break;
// 💡   ...
// 💡 }
