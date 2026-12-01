function verif2() {
  let ville = document.getElementById("ville").value;
  if (!(ville.length <= 20) || ville.length == 0) {
    res.innerHTML +=
      "Veuillez saisir une ville <b>inférieure ou égale</b> à 20 caractères.<br>";
    return false;
  }
  let taille = document.getElementById("taille").value;
  let bt1 = document.getElementById("bt1").checked;
  let bt2 = document.getElementById("bt2").checked;
  let bt3 = document.getElementById("bt3").checked;
  if (!bt1 && !bt2 && !bt3 && taille == "") {
    document.querySelector(".res").innerText = "Veuillez saisir une taille";
    return false;
  }
}
