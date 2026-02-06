let stage = 0;

function noClick() {

  const yes = document.querySelector('.yes');

  const no = document.querySelector('.no');

  stage++;

  if (stage === 1) {

    no.textContent = "Are you sure?";

    yes.style.transform = "scale(1.2)";

    no.style.transform = "scale(0.9)";

  } else if (stage === 2) {

    no.textContent = "Really sure?";

    yes.style.transform = "scale(1.4)";

    no.style.transform = "scale(0.75)";

  } else {

    no.textContent = "Please 🥺?";

    yes.style.transform = "scale(1.6)";

    no.style.transform = "scale(0.6)";

  }

}

function yesClick() {

  document.body.innerHTML =

    "<h1 style='font-family:Poppins;text-align:center;'>YAYYYY 💕<br>You just made me the happiest 🥰</h1>";

}