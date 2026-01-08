document.addEventListener('DOMContentLoaded', () => {

  // 0 = kámen, 1 = nůžky, 2 = papír, 3 = tapír, 4 = spock
  const obrazky = ["kamen.png", "nuzky.png", "papir.png", "reptilian.png", "spock.png"];

  let button = document.querySelector('button');

  button.onclick = () => {
    do {
    vitez1.innerHTML = "Hráč 1";
    vitez2.innerHTML = "Hráč 2";
    vitez1.style.color = "";
    vitez2.style.color = "";

    hrac1 = Math.floor(Math.random() * 5);
    hrac2 = Math.floor(Math.random() * 5);

    obr1.src = obrazky[hrac1];
    obr2.src = obrazky[hrac2];

    if (hrac1 === hrac2) {
      remiza = true;
      console.log("Remíza.\nSpouštím další hru.");
    } else if (
      (hrac1 === 1 && (hrac2 === 2 || hrac2 === 3)) ||  // nůžky stříhají papír, utnou hlavu tapírovi
      (hrac1 === 2 && (hrac2 === 0 || hrac2 === 4)) ||  // papír balí kámen, usvědčí Spocka
      (hrac1 === 0 && (hrac2 === 3 || hrac2 === 1)) ||  // kámen drtí tapíra, tupí nůžky
      (hrac1 === 3 && (hrac2 === 4 || hrac2 === 2)) ||  // tapír otráví Spocka, sní papír
      (hrac1 === 4 && (hrac2 === 1 || hrac2 === 0))     // Spock ničí nůžky, vypaří kámen
    ) {
      vitez1.innerHTML = "Hráč 1<br/>vyhrál.";
      vitez1.style.color = "red";
      remiza = false;
    } else {
      vitez2.innerHTML = "Hráč 2<br/>vyhrál.";
      vitez2.style.color = "red";
      remiza = false;
    }
  } while (remiza);
}
});
