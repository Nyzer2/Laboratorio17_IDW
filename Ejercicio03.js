function intentarLoguear(){
    console.log("Intentanto imprimir...");
    console.log(variablenoDefinida());
}
try{
    console.log("Iniciando el bloque try...");
}catch(e){
    console.log("falló");
}finally{
    console.log("siempre se ejecuta");
}
