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
    background(255, 174, 0);

    cards.push(createCard(100, 100, "A"));
    cards.push(createCard(200, 100, "B"));

}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {

}




function createCard(x, y, value) {
    let newCard = {
        x: x,
        y: y,
        size: 80,
        value: value,
        faceUp: false,
        matched: false
    };
    return newCard;
}


function drawCard(card) {
    push();
        fill("grey");
        rect(card.x, card.y, card.size, card.size);
    pop();
}


