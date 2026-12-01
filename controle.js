function verif() {
  let nom = document.getElementById("nom").value;
  let tel = document.getElementById("tel").value;
  let ville = document.getElementById("ville").value;
  let res = document.getElementById("res");
  res.innerHTML = "";

  if (!(nom.length <= 20) || nom.length == 0) {
    res.innerHTML +=
      "Veuillez saisir un nom <b>inférieur ou égal</b> à 20 caractères.<br>";
    return false;
  }

  if (tel.length != 8 || isNaN(tel)) {
    let p = document.createElement("p");
    let t1 = document.createTextNode("Veuillez saisir un numéro de téléphone ");
    let b = document.createElement("b");
    let t2 = document.createTextNode("de 8 chiffres");
    let t3 = document.createTextNode(".");

    b.appendChild(t2);
    p.appendChild(t1);
    p.appendChild(b);
    p.appendChild(t3);
    res.appendChild(p);
    return false;
  }

  if (!(ville.length <= 20) || ville.length == 0) {
    res.innerHTML +=
      "Veuillez saisir une ville <b>inférieure ou égale</b> à 20 caractères.<br>";
    return false;
  }
  btn = document.getElementsByClassName("taille").checked;
  if (!btn) {
    document.getElementById("res").innerText = "Veillez Cocher un taille !!!!!";
  }

  let ti = document.querySelectorAll(".ti");
  for (let i = 0; i < ti.length; i++) {
    ti[i].style.fontStyle = "italic";
  }
}
