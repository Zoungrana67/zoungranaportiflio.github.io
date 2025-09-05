function nb_aletoire(max){
    return Math.floor(Math.random()* max);
}

let secret = nb_aletoire(10);

function isRight(n){
    return secret === n;
} 

function guess(){
    console.log(secret)
    let rest=3;
    let nom = prompt("Quel est votre nom ?😊")
    for(let i=1;i<=3;i++){
        let nb = parseInt(prompt(`Quel chiffre vous choisissez ${nom} ?`));
            
        if(isRight(nb)){
            alert(` felicitation😎 ${nom} Vous avez gagner le chiffre etait ${nb} `)
            return true;
        }
        else{
            rest --;
            if (rest>0){
                alert(`essayer encore il vous reste ${rest} tentative(s) 😊`)
            }else{
                alert(`Dommage ${nom} 😒! le bon chiffre etait ${secret}`)
            }
        }
    }
    return false
}