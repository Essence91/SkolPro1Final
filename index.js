// Funktion för att växla mellan ljust och mörkt läge på navbaren
function toggleDarkMode() {
    const header = document.querySelector('.header');   
    const button = event.target;                        // knappen som klickades räknas som event > target

    if (header.classList.contains('dark-mode')) {
        // Tillbaka till ljust läge
        header.classList.remove('dark-mode');
        button.textContent = "Nattläge";
    } else {
        // Aktivera mörkt läge på navbaren
        header.classList.add('dark-mode');
        button.textContent = "Dagläge";
    }
}

// Körs när sidan laddas – så att nattläge sparas mellan sidladdningar
document.addEventListener("DOMContentLoaded", function() {
    if (localStorage.getItem("darkMode") === "enabled") {  // darkMode är en ID som ör kopplad till css för mörkt läge
        document.querySelector('.header').classList.add('dark-mode'); // Kopplas till .header 
        const button = document.querySelector('button[onclick="toggleDarkMode()"]');
        if (button) button.textContent = "Dagläge";
    }
});
// Ladda sparat läge när sidan öppnas
if (localStorage.getItem("darkMode") === "enabled") {
  document.body.style.backgroundColor = "#1e1e1e";
  document.body.style.color = "#e0e0e0";
  document.querySelector("button").textContent = "Dagläge";
}


// Detta är function för alert trycker man på knappen får man detta medelande
function showAlert() {   
  alert("Vi älskar JS Script!");
}


// Detta är funktion för kontaktformulär validering
function kontakt()    {
    const form = document.getElementById("kontaktform"); 

    form.addEventListener("submit", function(event) {
        event.preventDefault(); 

        let felmedelande = [];

        let namn = document.getElementById("namn").value.trim();
        let email = document.getElementById("email").value.trim();
        let meddelande = document.getElementById("meddelande").value.trim();

        if (namn === "") {
            felmedelande.push("Du måste fylla i ditt namn");
        }
        if (email === "") {
            felmedelande.push("Du måste fylla i din e-postadress");
        }
        if (meddelande === "") {
            felmedelande.push("Du måste skriva ett meddelande");
        }

        if (felmedelande.length > 0) {
            alert("Fel i formuläret:\n\n" + felmedelande.join("\n"));
        } else {
            alert("Tack! Formuläret är korrekt ifyllt.");
           
        }
    });
};

// Funktion för att byta bakgrundsbild
function backgroundpic() {
  document.body.style.backgroundImage = "url('https://img.wallpapic.se/i279-313-37/thumb/himmel-natur-horisont-tropikerna-bakgrundsbild.jpg')";  // Lägg i en URL Länk här för backgrundsbild
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundAttachment = "fixed";
}
// Funktion för att återställa bakgrundsbild
function resetbackground() {
  document.body.style.backgroundImage = "url('bild2.jpg')";
}


// Funktion för ålderskontroll

function checkAge() {
  
  let ageInput = prompt("Hur gammal är du?", ""); 

  if (ageInput === null) {
    alert("Du måste ange din ålder för att fortsätta.");
    return false;
  }

  
  let age = parseInt(ageInput, 10);

  if (isNaN(age) || age < 0) {
    alert("Vänligen ange en giltig ålder.");
    return false;
  }

  
  if (age >= 18) {
    alert("Välkommen! Du är myndig.");
    return true;
  } 

  else {
    let continueAnyway = confirm("Du är under 18 år. Vill du fortsätta ändå?");
    if (continueAnyway) {
      alert("Okej, du får fortsätta (på egen risk).");
      return true;
    } else {
      alert("Du valde att inte fortsätta. Hej då!");
      return false;
    }
  }
}  
// Funktion för att visa aktuell datum och tid
function displayDate() {
    document.getElementById("dateDisplay").innerHTML = Date();
     
}


// Gör så att muspekaren blir "pointer" på alla element med JS event
  document.addEventListener("DOMContentLoaded", function () {  // events betyder när man håller över nåt klickbart/klickar på nåt är ett event så alla typer som mouseover etc gör så det blir samma pointer över allt på sidan.
    const events = ["onclick", "ondblclick", "onmouseover", "onmouseout", 
                    "onmousedown", "onmouseup", "onmousemove", "oncontextmenu"];

    document.querySelectorAll("*").forEach(element => {
      let hasJsEvent = false;

      events.forEach(event => {
        if (element[event] || element.getAttribute(event)) {
          hasJsEvent = true;
        }
      });

      // Kollar också efter vanliga event listeners exempel addEventListener
      if (element._listeners || element.dataset.click || element.dataset.hover) {
        hasJsEvent = true;
      }

      if (hasJsEvent) {
        element.style.cursor = "pointer";
      }
    });
  });
