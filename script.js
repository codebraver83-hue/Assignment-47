const display = document.getElementById("display");
// results instead of  result//
const result = document.getElementById("results"); 

function appendToDisplay(input){
    //display.value+=input
    display.value += input; 
}

function clearDisplay(){
    //result.innerHTML=0
    result.innerHTML=0; 
    //display.value = ""
    display.value = ""; 
}

function calculate(){
    try{
        //display.value=eval...
        // display.value//
        display.value = eval(display.value); 
    }
    catch{
        //display.value= "Error"...
        //"Error"//
        display.value ="Error" ; 
    }
}

function deleteDisplay(){
    const newDisplay = display.value;
    //length-1
    display.value = newDisplay.substring(0, newDisplay.length-1); 
}