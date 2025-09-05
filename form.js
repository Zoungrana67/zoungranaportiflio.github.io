const form = document.querySelector("form");
form.addEventListener("submit", function(envoyer) {
    envoyer.preventDefault(); 
    const name = document.getElementById("name").value;
    const prenom = document.getElementById("prenom").value;   
    const confirmation = confirm(` ${name} ${prenom} , Vous voulez confirmer l'envoie  ? `);
    if(confirmation){
        form.submit();
    } 
});