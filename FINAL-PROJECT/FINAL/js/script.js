/**
 * MEMORY
 * Mark Sernio
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

let cards = [];

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
function setup() {
    createCanvas(1000, 700);

    cards.push(createCard(140, 205, "A"));
    cards.push(createCard(140, 495, "A"));
    cards.push(createCard(380, 205, "B"));
    cards.push(createCard(380, 495, "B"));
    cards.push(createCard(620, 205, "C"));
    cards.push(createCard(620, 495, "C"));
    cards.push(createCard(860, 205, "D"));
    cards.push(createCard(860, 495, "D"));

}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background(255, 174, 0);

    for (let card of cards){
        drawCard(card);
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
    push();
        rectMode(CENTER);
        if (card.faceUp) {
            fill("white");
        } else {
            fill("grey");
        }
        rect(card.x, card.y, card.size, card.height);

        if (card.faceUp) {
            fill("black");
            textSize(60);
            textAlign(CENTER, CENTER);
            text(card.value, card.x, card.y);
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
    for (let card of cards) {
        if (isInsideCard(card) && !card.faceUp) {
            card.faceUp = true;
        }
    }
}