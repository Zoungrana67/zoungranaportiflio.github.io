 function choisirPhrasesOuMots() {
            let choix = prompt("Choisissez entre mots ou phrases pour continuer");
            while (choix !== "mots" && choix !== "phrases") {
                choix = prompt("Veuillez répondre par 'mots' ou 'phrases' uniquement.");
            }
            return choix;
        }


        function lancerBoucleDeJeu(tableau) {
            let score = 0;
        for (let i = 0; i < tableau.length; i++) {
            let saisie = prompt(`Tapez : ${tableau[i]}`);
            if (saisie === tableau[i]) {
                score++;
            }
        }
        return score;
        }


       function afficherResultat(resultat, nb_motsPropose) {
            let message = `Votre score est ${resultat} sur ${nb_motsPropose} proposé(s).`;
            alert(message); 
        }

        
        function lancerJeu() {
            let score = 0;
            let choix = choisirPhrasesOuMots();
            let nb_motsPropose = 0;
            if(choix === "mots"){
               score = lancerBoucleDeJeu(listeMots);
                nb_motsPropose = listeMots.length;
            }else{
               score =  lancerBoucleDeJeu(listePhrases);
                nb_motsPropose = listePhrases.length;
            }
            afficherResultat(score, nb_motsPropose);
        }

      
      