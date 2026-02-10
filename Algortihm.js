function analyzeSentence() {
  let nbc = 0;
  let nbw = 1;
  let nbv = 0;
  const sentc = prompt("type the sentence");

  do {
    if (sentc[nbc] === " ") {
      nbw = nbw + 1;
    }

    if (["a", "e", "u", "i", "o", "y"].includes(sentc[nbc].toLowerCase())) {
      nbv = nbv + 1;
    }

    nbc = nbc + 1;
  } while (sentc[nbc] !== ".");

  console.log("le nombre de caractere est " + (nbc + 1));
  console.log("le nombre de mot est " + nbw);
  console.log("le nombre de voyelle est " + nbv);
}

analyzeSentence();
