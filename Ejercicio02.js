function provocarError(){
    const jsonInvalido = "{'clave': 'valor'}";
    try{
        JSON.parse(jsonInvalido);
    }catch(e){
        console.log("Error capturado",e.name);
        console.log("ocurrio un error:",e.message);

    }
}