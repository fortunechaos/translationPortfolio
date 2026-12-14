new p5();

popUpLink = document.getElementById('popUp');
linkText = document.getElementById('popUpTrigger');

function clickLink() {
    popUpLink.style.display = 'flex';
    console.log("Click");
    linkText.style.color = 'purple';
}

let warning = document.getElementById('warningFlash');
let colorCounter = 1;

function flashing(){
    if (colorCounter == 1){
        warning.style.color = 'red';
        colorCounter = 2;
    }
    else {
        warning.style.color = 'yellow';
        colorCounter = 1;
    }
}

setInterval(flashing, 600);