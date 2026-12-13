/**
 * ELEMENTS MEMORY MATCH
 * Mark Sernio
 * 
 * This is a memory card game. Basically eight face-down cards hide four pairs of elemental
 * icons (Fire, Rain, Wave/Water and Wind/Air). The user needs to click two cards to flip them. If they
 * match, the background flashes green and the pair disappears. If they don't, the cards shake, the 
 * background flashes red, and they flip back. The aim is to clear the board by matching every pair.
 *
 * 
 * Credits:
 * - The Fire, Rain, Wave/Water and Wind/Air icons are my own designs from my Digital
 *   Media Studio class.
 * - Built on ideas from my earlier prototypes and the class array examples.
 *
 * Uses:
 * p5.js
 * https://p5js.org
 * Claud.ai - used to help calculate position numbers of each card and for debugging when I couldn't figure it out.
 * Class 8 Example Code - used to help with the shuffleCards() function.
 */



"use strict";

// Array for all the card objects 
let cards = [];

// Array for the 4 image icons
let images = [];

// The first and second cards the user has picked (null means none yet).
let firstCard = null;
let secondCard = null;

// Remains true while the game is waiting to flip or hide a pair, so clicks are ignored.
let locked = false;

let shaking = false;
let matching = false;



/**
 * Builds the Canvas, loads the images for the cards, creates the card objects, and shuffles them.
*/
async function setup() {
    createCanvas(1000, 700);

    // Load the images for the cards
    images.push(await loadImage("assets/images/Fire_2.png"));
    images.push(await loadImage("assets/images/Rain_2.png"));
    images.push(await loadImage("assets/images/Wave_2.png"));
    images.push(await loadImage("assets/images/Wind_2.png"));

    // Create the card objects and adds them to the cards array based on the position outlined in that final value.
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
 * Draws the game elements on the canvas such as the background, the cards, the text, etc.
 */
function draw() {
        background(94, 179, 150);
        bgChange();

        // Title Line
        push();
            textFont('Trebuchet MS');
            textSize(40);
            textAlign(CENTER, CENTER);
            fill(0,56,47);
            text('ELEMENTS MEMORY MATCH', width / 2, 50);
        pop();

        // Instruction Line
        push();
            textFont('Trebuchet MS');
            textSize(20);
            textAlign(CENTER, CENTER);
            fill(255,255,255);
            text('Match a pair of Elements to clear the board!', width / 2, 650);
        pop();

        // Draw each card, skipping any that have been matched
        for (let card of cards){
        if (!card.matched) {
            drawCard(card);
        }

    }

}






// FUNCTIONS


// Function that builds and returns a new card object. Takes: x and y (the card's centre) and value (which icon it shows).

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

// Function that draws whichever card it is handed. Shows a plain back when face down, or the card with its icon when face up.
// If the card is one of the two picked in a wrong pair, it is moved a random amount sideways to shake.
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



// Function that returns true if the mouse is inside the card it is handed.
function isInsideCard(card) {
    let left = card.x - card.size / 2;
    let right = card.x + card.size / 2;
    let top = card.y - card.height / 2;
    let bottom = card.y + card.height / 2;
    return (mouseX > left && mouseX < right && mouseY > top && mouseY < bottom);
}


// Function that runs once per click. Ignores clicks while the game is 'locked'. Otherwise flips the clicked card, 
// remembers it as the first or second pick, and checks the pair once two are chosen to verify if they match or not.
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


// Function that compares the two picked cards. Locks clicks while the player looks at them (preventing them from clicking more cards). 
// If they match, hides them after a short delay. If they don't match, shakes them for a short time and then flips them back after a short delay.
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

// Function that turns both picked cards face down again, unlocks clicks and clears the picks.
function flipBack() {
    firstCard.faceUp = false;
    secondCard.faceUp = false;
    locked = false;
    resetCards();   
}

// Function that clears the first and second card picks so the next one counts as a first pick and doesn't break the logic.
function resetCards() {
    firstCard = null;
    secondCard = null;
}

// Marks the matched cards so they are no longer drawn, ends the background flash, unlocks clicks and clears the card picks.
function hideMatch() {
    firstCard.matched = true;
    secondCard.matched = true;
    locked = false;
    matching = false;
    resetCards();
}

// Shuffles the cards by swapping values between random positions. Positions stay fixed, only the icons move, 
// so every icon still appears exactly twice. temp holds one value so it isn't lost in the swap. (used class code example from Class 8 to help with writing this)
function shuffleCards() {
    for (let i = 0; i < cards.length; i++) {
        let p = floor(random(cards.length));   // a random position

        let temp = cards[i].value;
        cards[i].value = cards[p].value;
        cards[p].value = temp;
    }
}

// Function that stops the cards from shaking after being called by a timer when a wrong pair is picked.
function stopShake() {
    shaking = false;
}

// Function that changes the background colour while a flash is active (red for a wrong pair, green for a correct one)
function bgChange() {
    if (shaking === true) {
        background(255, 0, 0);
    }
    else if (matching === true) {
        background(0, 254, 170);
    }

}
