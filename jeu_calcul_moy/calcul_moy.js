
function fonct_moy(){
    let note;
    let som=0;
    let moy;
    let i;

    let nb_notes =parseInt(prompt(`Combien de notes avez vous ?`));
    while(nb_notes<0){
        nb_notes= parseInt(prompt(`Entrer le nombre de notes positifs ?`) );
    }
    for(i=1; i<=nb_notes; i++){
        let note = parseInt(prompt("entrer votre "+i+"e note"));
        while(note<0){
            note= parseInt(prompt(`votre ${i}e note doit etre 0 ou superieur a zero ?`)) ;
        }
        note = parseInt(note);
        som=som+note;
    }
       
    moy=som/nb_notes;
    
    if (moy < 10) {
        alert(`😞 Insuffisant : vous avez entré ${nb_notes} notes pour un total de ${som} points, avec une moyenne de ${moy.toFixed(2)}`);
    } else if (moy <= 12) {
        alert(`😊 Passable : vous avez entré ${nb_notes} notes pour un total de ${som} points, avec une moyenne de ${moy.toFixed(2)}`);
    } else if (moy <= 16) {
    alert(`👌 Bien : vous avez entré ${nb_notes} notes pour un total de ${som} points, avec une moyenne de ${moy.toFixed(2)}`);
    } else {
        alert(`😁 Très Bien : vous avez entré ${nb_notes} notes pour un total de ${som} points, avec une moyenne de ${moy.toFixed(2)}`);
    }
}