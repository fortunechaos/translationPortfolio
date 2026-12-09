new p5();

let canvasWidth = windowWidth/2;
let canvasHeight;

let canvasSide = document.getElementById('painting');
let titleAndStuff = document.getElementById('paratext');
let stanzaOne = document.getElementById('stanza1');
let stanzaTwo = document.getElementById('stanza2');
let stanzaThree = document.getElementById('stanza3');
let easel;

let instruction;
let instructionText = "Click and drag on the painting.";
let instructionGate = false;

let title = "Landscape with the Fall of Icarus";
let titleElement;
let titleGate = false;

let epigrapgh = "About suffering they were never wrong,\nThe Old Masters: how well they understood\n— W. H. Auden, “Musée des Beaux Arts”"
let epigraphElement;
let epigraphGate = false;

let line1 = "Did anyone hear the splash?";
let line1Element;
let line1Gate = false;

let line2 = "Were you that far out at sea, Icarus?";
let line2Element;
let line2Gate = false;

let line3 = "Did you soar or plummet to reach the setting sun?";
let line3Element;
let line3Gate = false;

let line4 = "Your father, did he try to swoop and catch you";
let line4Element;
let line4Gate = false;

let line5 = "Only to falter when the waves threatened his own flight,";
let line5Element;
let line5Gate = false;

let line6 = "Or was he absent entirely, from the scene?";
let line6Element;
let line6Gate = false;

let line7 = "The birds, circling in the wind, perhaps felt pity";
let line7Element;
let line7Gate = false;

let line8 = "As you sunk in the shadows of the cliff-side";
let line8Element;
let line8Gate = false;

let line9 = "But only Helios followed you down into the water.";
let line9Element;
let line9Gate = false;

let painting;
let paintingWidth = 12265;
let paintingHeight = 8000;
let paintingWidthSized = canvasWidth;
let paintingHeightSized = (paintingHeight*paintingWidthSized/paintingWidth);
canvasHeight = paintingHeightSized;

let totalPixels;
let blackPixels;
let percentBlack = 0;

function checkPixelPercentage() {
    loadPixels();
    totalPixels = pixels.length/4;
    blackPixels = 0;
    for (let i = 0; i < pixels.length; i = i + 4){
        if(pixels[i] == 0 & pixels[i + 1] == 0 & pixels[i + 2] == 0 & pixels[i+3] == 255){
            blackPixels = blackPixels + 1;
        }
    }
    percentBlack = (blackPixels/totalPixels)*100;
}

function gatedPrinting() {
    if (frameCount >= 3600 & percentBlack < 1 & instructionGate == false){
        instruction = createP(instructionText).parent(canvasSide);
        instructionGate = true;
    }
    if (percentBlack >= 1 & titleGate == false){
        titleElement = createP(title).parent(titleAndStuff).id("title");
        titleGate = true;
    }
    if (percentBlack >= 10 & epigraphGate == false){
        epigraphElement = createP(epigrapgh).parent(titleAndStuff).id("epigraph");
        epigraphGate = true;
    }
    if (percentBlack >= 20 & line1Gate == false){
        line1Element = createP(line1).parent(stanzaOne).class("line");
        line1Gate = true;
    }
    if (percentBlack >= 30 & line2Gate == false){
        line2Element = createP(line2).parent(stanzaOne).class("line");
        line2Gate = true;
    }
    if (percentBlack >= 40 & line3Gate == false){
        line3Element = createP(line3).parent(stanzaOne).class("line");
        line3Gate = true;
    }
    if (percentBlack >= 50 & line4Gate == false){
        line4Element = createP(line4).parent(stanzaTwo).class("line");
        line4Gate = true;
    }
    if (percentBlack >= 60 & line5Gate == false){
        line5Element = createP(line5).parent(stanzaTwo).class("line");
        line5Gate = true;
    }
    if (percentBlack >= 70 & line6Gate == false){
        line6Element = createP(line6).parent(stanzaTwo).class("line");
        line6Gate = true;
    }
    if (percentBlack >= 80 & line7Gate == false){
        line7Element = createP(line7).parent(stanzaThree).class("line");
        line7Gate = true;
    }
    if (percentBlack >= 90 & line8Gate == false){
        line8Element = createP(line8).parent(stanzaThree).class("line");
        line8Gate = true;
    }
    if (percentBlack >= 100 & line9Gate == false){
        line9Element = createP(line9).parent(stanzaThree).class("line");
        line9Gate = true;
    }
}

async function setup(){
    painting = await loadImage('https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Pieter_Bruegel_the_Elder_-_Landscape_with_the_Fall_of_Icarus_-_Brussels%2C_Royal_Museums_of_Fine_Arts_of_Belgium_-_Google_Arts_%26_Culture.jpg/1280px-Pieter_Bruegel_the_Elder_-_Landscape_with_the_Fall_of_Icarus_-_Brussels%2C_Royal_Museums_of_Fine_Arts_of_Belgium_-_Google_Arts_%26_Culture.jpg?');
    easel = createCanvas(canvasWidth, canvasHeight).parent(canvasSide);
    image(painting, 0, 0, paintingWidthSized, paintingHeightSized);
}

function draw(){
    if (mouseIsPressed == true){
        fill('black');
        circle(mouseX, mouseY, 100);
    }
    if (frameCount%30 == 0){
        checkPixelPercentage();
        gatedPrinting();
    }
    
}
