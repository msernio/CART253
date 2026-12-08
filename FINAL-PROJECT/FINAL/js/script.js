/**
 * ELEMENTS MEMORY MATCH
 * Mark Sernio
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

let cards = [];
let images = [];

let firstCard = null;
let secondCard = null;
let locked = false;

let shaking = false;
let matching = false;



/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
async function setup() {
    createCanvas(1000, 700);

    images.push(await loadImage("assets/images/Fire_2.png"));
    images.push(await loadImage("assets/images/Rain_2.png"));
    images.push(await loadImage("assets/images/Wave_2.png"));
    images.push(await loadImage("assets/images/Wind_2.png"));

    cards.push(createCard(140, 205, 0));
    cards.push(createCard(140, 495, 0));
    cards.push(createCard(380, 205, 1));
    cards.push(createCard(380, 495, 1));
    cards.push(createCard(620, 205, 2));
    cards.push(createCard(620, 495, 2));
    cards.push(createCard(860, 205, 3));
    cards.push(createCard(860, 495, 3));

    shuffleCards();

}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background(94, 179, 150);
    bgChange();

    push();
        textFont('Trebuchet MS');
        textSize(40);
        textAlign(CENTER, CENTER);
        fill(0,56,47);
        text('ELEMENTS MEMORY MATCH', width / 2, 50);
    pop();

    push();
        textFont('Trebuchet MS');
        textSize(20);
        textAlign(CENTER, CENTER);
        fill(255,255,255);
        text('Match a pair of Elements to clear the board!', width / 2, 650);
    pop();

    for (let card of cards){
    if (!card.matched) {
        drawCard(card);
    }

}

}



// FUNCTIONS

function createCard(x, y, value) {
    let newCard = {
        x: x,
        y: y,
        size: 200,
        height: 250,
        value: value,
        faceUp: false,
        matched: false
    };
    return newCard;
}


function drawCard(card) {
        let shakeX = 0;
        if (shaking && (card === firstCard || card === secondCard)) {
        shakeX = random(-6, 6);
         }


    push();
        noStroke();
        rectMode(CENTER);
        if (card.faceUp) {
            fill("white");
        } else {
            fill(0,56,47);
        }
        rect(card.x + shakeX, card.y, card.size, card.size, 52);

        if (card.faceUp) {
            imageMode(CENTER);
            image(images[card.value], card.x + shakeX, card.y, card.size, card.size);
        }
        
    pop();

}

function isInsideCard(card) {
    let left = card.x - card.size / 2;
    let right = card.x + card.size / 2;
    let top = card.y - card.height / 2;
    let bottom = card.y + card.height / 2;
    return (mouseX > left && mouseX < right && mouseY > top && mouseY < bottom);
}

function mousePressed() {

    if(locked) {
        return;
    }
    for (let card of cards) {
        if (isInsideCard(card) && !card.faceUp) {
            card.faceUp = true;
        
            if (firstCard === null) {
                firstCard = card;
            } 
            else {
                secondCard = card 
                checkPair();
            }
        } 
    }
}

function checkPair() {
    locked = true;

    if (firstCard.value === secondCard.value) {
        setTimeout(hideMatch, 800);
        matching = true;
    }
    else {
    shaking = true;
    setTimeout(stopShake, 200);
    setTimeout(flipBack, 1000);
    }
}


function flipBack() {
    firstCard.faceUp = false;
    secondCard.faceUp = false;
    locked = false;
    resetCards();   
}

function resetCards() {
    firstCard = null;
    secondCard = null;
}

function hideMatch() {
    firstCard.matched = true;
    secondCard.matched = true;
    locked = false;
    matching = false;
    resetCards();
}


function shuffleCards() {
    for (let i = 0; i < cards.length; i++) {
        let p = floor(random(cards.length));   // a random position

        let temp = cards[i].value;
        cards[i].value = cards[p].value;
        cards[p].value = temp;
    }
}

function stopShake() {
    shaking = false;
}



function bgChange() {
    if (shaking === true) {
        background(255, 0, 0);
    }
    else if (matching === true) {
        background(0, 254, 170);
    }

}
