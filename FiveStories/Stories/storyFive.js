//currently not working, I have to brush up on my basic javascript
let warning = document.getElementById('Warning');
let colorCounter = 1;

function flashing(){
    //console.log("Ran Function");
    if (colorCounter == 1){
        warning.style.color = 'red';
        colorCounter = 2;
        console.log("Red");
    }
    else {
        warning.style.color = 'yellow';
        colorCounter = 1;
        console.log("Yellow");
    }
}

setInterval(flashing, 600);
