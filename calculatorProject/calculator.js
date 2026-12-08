let result = document.getElementById("result");

function appendvalue(value){
    result.value += value;
}
function clearResult(){
    result.value = "";
}
function deleteLast(){
    result.value = result.value.slice(0, -1);
}
function calculator(){
    try{
        result.value = eval(result.value);

    } catch{
        result.value = "Error"
    }
}

