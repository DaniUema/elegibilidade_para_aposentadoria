function verificar(){

    let idade= parseInt(document.getElementById("idade").value)
    let tempodecontribuicao= parseInt(document.getElementById("tempodecontribuicao").value)
    

    if(idade >= 65 || tempodecontribuicao >=30){
        document.getElementById("resultado").innerHTML="Você pode se aposentar."
        console.log("Aprovado")
    }else{
        document.getElementById("resultado").innerHTML="Você ainda não pode se aposentar."
        console.log("Reprovado")
    }
}