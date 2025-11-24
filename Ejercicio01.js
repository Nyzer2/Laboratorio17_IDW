function GuardarError(){
    try{
        funcionInexistente();
    }catch(e){
        alert('¡Error!')
    }
}