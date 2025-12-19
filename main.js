// VARIABLES

// An array with the file path names to the emojis
const emojis6 = [
	{ id: "./assets/images/crying.png", alt: "Crying Emoji" },
	{ id: "./assets/images/devil.png", alt: "Purple devil Emoji" },
	{ id: "./assets/images/sad.png", alt: "Sad Emoji" },
	{ id: "./assets/images/sleeping.png", alt: "Sleeping Emoji" },
	{ id: "./assets/images/smile.png", alt: "Smiling with hearts Emoji" },
	{ id: "./assets/images/smiling.png", alt: "Big smile Emoji" },
	{ id: "./assets/images/crying.png", alt: "Crying Emoji" },
	{ id: "./assets/images/devil.png", alt: "Purple devil Emoji" },
	{ id: "./assets/images/sad.png", alt: "Sad Emoji" },
	{ id: "./assets/images/sleeping.png", alt: "Sleeping Emoji" },
	{ id: "./assets/images/smile.png", alt: "Smiling with hearts Emoji" },
	{ id: "./assets/images/smiling.png", alt: "Big smile Emoji" },
];

const emojis8 = [
	{ id: "./assets/images/crying.png", alt: "Crying Emoji" },
	{ id: "./assets/images/devil.png", alt: "Purple devil Emoji" },
	{ id: "./assets/images/sad.png", alt: "Sad Emoji" },
	{ id: "./assets/images/sleeping.png", alt: "Sleeping Emoji" },
	{ id: "./assets/images/smile.png", alt: "Smiling with hearts Emoji" },
	{ id: "./assets/images/smiling.png", alt: "Big smile Emoji" },
	{ id: "./assets/images/angry.png", alt: "Red angry Emoji" },
	{ id: "./assets/images/cold.png", alt: "Blue cold Emoji" },
	{ id: "./assets/images/crying.png", alt: "Crying Emoji" },
	{ id: "./assets/images/devil.png", alt: "Purple devil Emoji" },
	{ id: "./assets/images/sad.png", alt: "Sad Emoji" },
	{ id: "./assets/images/sleeping.png", alt: "Sleeping Emoji" },
	{ id: "./assets/images/smile.png", alt: "Smiling with hearts Emoji" },
	{ id: "./assets/images/smiling.png", alt: "Big smile Emoji" },
	{ id: "./assets/images/angry.png", alt: "Red angry Emoji" },
	{ id: "./assets/images/cold.png", alt: "Blue cold Emoji" },
];

const emojis10 = [
	{ id: "./assets/images/crying.png", alt: "Crying Emoji" },
	{ id: "./assets/images/devil.png", alt: "Purple devil Emoji" },
	{ id: "./assets/images/sad.png", alt: "Sad Emoji" },
	{ id: "./assets/images/sleeping.png", alt: "Sleeping Emoji" },
	{ id: "./assets/images/smile.png", alt: "Smiling with hearts Emoji" },
	{ id: "./assets/images/smiling.png", alt: "Big smile Emoji" },
	{ id: "./assets/images/angry.png", alt: "Red angry Emoji" },
	{ id: "./assets/images/cold.png", alt: "Blue cold Emoji" },
	{ id: "./assets/images/happy.png", alt: "Happy cowboy Emoji" },
	{
		id: "./assets/images/check.png",
		alt: "Green square with white checkmark Emoji",
	},
	{ id: "./assets/images/crying.png", alt: "Crying Emoji" },
	{ id: "./assets/images/devil.png", alt: "Purple devil Emoji" },
	{ id: "./assets/images/sad.png", alt: "Sad Emoji" },
	{ id: "./assets/images/sleeping.png", alt: "Sleeping Emoji" },
	{ id: "./assets/images/smile.png", alt: "Smiling with hearts Emoji" },
	{ id: "./assets/images/smiling.png", alt: "Big smile Emoji" },
	{ id: "./assets/images/angry.png", alt: "Red angry Emoji" },
	{ id: "./assets/images/cold.png", alt: "Blue cold Emoji" },
	{ id: "./assets/images/happy.png", alt: "Happy cowboy Emoji" },
	{
		id: "./assets/images/check.png",
		alt: "Green square with white checkmark Emoji",
	},
];

// Game board
const gameBoard = document.querySelector("#game-board");

// Cards
let firstCard = null;
let secondCard = null;

// Stats
let moves = 0;
let matches = 0;

// Locks board
let lockBoard = false;

// Difficulty
let easy = true;
let medium = false;
let hard = false;

// Sound effect
const flipSound = new Audio("./assets/audio/flipcard-91468.mp3");
const winSound = new Audio("./assets/audio/winner-game-sound-404167.mp3");
const matchSound = new Audio("./assets/audio/success-videogame-sfx-423626.mp3");
let soundEffects = true;

//___________________________________________________________________________________________

// Adds in the emoji cards to the game board and makes them clickable.
function startGame() {
	// Adds in an emoji array depending on the difficulty setting
	if (easy) {
		gameDifficulty(emojis6);
	}

	if (medium) {
		gameDifficulty(emojis8);
	}

	if (hard) {
		gameDifficulty(emojis10);
	}

	// Updates the stats
	UpdateStats();
}

//_______________________________Game Difficulty__________________________________________________

function gameDifficulty(array) {
	// empties it out the game board whenever a new game starts
	gameBoard.innerHTML = "";

	// bring the stats back to their original values whenever a new game starts
	firstCard = null;
	secondCard = null;
	moves = 0;
	matches = 0;

	// A variable to randomize the emoji array
	const randomEmoji = array.sort(() => Math.random() - 0.5);

	//adds in the amount of cards based on the length of the emoji array and makes them clickable
	for (let i = 0; i < array.length; i++) {
		// Creates a div and gives it a name
		const card = document.createElement("div");
		card.className = "card";

		// Adds the back and front of the card using HTML format with the emoji added using template literal.
		card.innerHTML = `
                <div class="card-front"></div>
                <div class="card-back"><img src="${array[i].id}" alt="${array[i].alt}" /></div>
        `;

		// Adds an "onclick" to the card, using the flipCard function when card is clicked
		card.onclick = flipCard;

		// Adds an image dataset to the cards that goes through the randomized emoji variable
		card.dataset.image = randomEmoji[i].id;

		// Adds the card to the gameBoard
		gameBoard.appendChild(card);
	}
}

function easyDifficulty() {
	// Changes only easy to true and changes the rest to False in case any of them becomes true at any point
	easy = true;
	medium = false;
	hard = false;

	// Changes the grid columns to be 4.
	// Incase you picked hard that has 5 columns, which will change it back to 4 columns once easy is picked again
	gameBoard.style.gridTemplateColumns = "repeat(4, 1fr)";

	newGame();
}

function mediumDifficulty() {
	// Changes only medium to true and changes the rest to False in case any of them becomes true at any point
	easy = false;
	medium = true;
	hard = false;

	// Changes the grid columns to be 4.
	// Incase you picked hard that has 5 columns, which will change it back to 4 columns once medium is picked again
	gameBoard.style.gridTemplateColumns = "repeat(4, 1fr)";

	newGame();
}

function hardDifficulty() {
	// Changes only hard to true and changes the rest to False in case any of them becomes true at any point
	easy = false;
	medium = false;
	hard = true;

	// Changes the grid columns to be 5.
	gameBoard.style.gridTemplateColumns = "repeat(5, 1fr)";

	newGame();
}

//_____________________________________Cards___________________________________________________

// Flips a card when it is clicked. Checks that firstCard and secondCard are flipped before match checking
function flipCard() {
	// If lockBoard is true, stops the rest of the function from running
	if (lockBoard) return;

	// Plays a sound effect when card is flipped if soundEffects in true/on
	if (soundEffects) {
		flipSound.play();
	}

	// Adds a new "flipped" class to the card class, which will flip the card using CSS
	// In CSS: Uses "pointer-events: none;" in the "flipped" class To stop users from clicking a flipped card twice.
	this.classList.add("flipped");

	// Checks if the cards are null and gives them a new value to be checked during matching.
	if (firstCard === null) {
		// Replaces null in the firstCard with a card.
		firstCard = this;
	} else {
		// Replaces null in the secondCard with a card.
		secondCard = this;

		// Locks the board.
		// Stops user from clicking other cards during the matching process
		lockBoard = true;

		// Adds to the moves variable and updates the stats
		moves++;
		UpdateStats();

		// Checks if the two flipped cards match or not
		checkMatch();
	}
}

// Checks if the cards are matching or not
function checkMatch() {
	// Checks if the dataset image from the card is the same on both firstCard and SecondCard
	if (firstCard.dataset.image === secondCard.dataset.image) {
		// A timeout of 600 to let the player see the cards for a bit before showing that they are matched using CSS
		setTimeout(() => {
			// Plays a sound effect when the match is made if soundEffects are true/on
			if (soundEffects) {
				matchSound.play();
			}

			// Adds a classname to the first and second card
			firstCard.classList.add("matched");
			secondCard.classList.add("matched");

			// Adds to the matches variable and updates the stats
			matches++;
			UpdateStats();

			// Unlocks the board
			lockBoard = false;

			// Resets the cards value
			resetCard();

			// Shows End Game screen once all matches are found depending on difficulty
			if (easy) {
				if (matches === 6) {
					setTimeout(() => {
						endGame();
					}, 400);
				}
			}
			if (medium) {
				if (matches === 8) {
					setTimeout(() => {
						endGame();
					}, 400);
				}
			}
			if (hard) {
				if (matches === 10) {
					setTimeout(() => {
						endGame();
					}, 400);
				}
			}
		}, 600);
	} else {
		// A timeout of 1000 to let the cards show for a certain amount of time before flipping back again
		setTimeout(() => {
			// Removes the "flipped" class from the first and second card
			firstCard.classList.remove("flipped");
			secondCard.classList.remove("flipped");

			// Unlocks the board
			lockBoard = false;

			// Reset the cards values
			resetCard();
		}, 1000);
	}
}

function resetCard() {
	firstCard = null;
	secondCard = null;
}

//________________________________________Stats_________________________________________________

function UpdateStats() {
	// Grabs the turns id element and updates the turn stats text
	const turns = document.querySelector("#turns");
	turns.textContent = moves;

	// grabs the maches and difficulty elements and changes them depending on dificulty
	const match = document.querySelector("#matches");
	const difficulty = document.querySelector("#difficulty");

	// Updates the match and difficulty text based on how many matches are found and what difficulty is currently picked
	if (easy) {
		match.textContent = `${matches}/6`;
		difficulty.textContent = "Easy";
	}

	if (medium) {
		match.textContent = `${matches}/8`;
		difficulty.textContent = "Medium";
	}

	if (hard) {
		match.textContent = `${matches}/10`;
		difficulty.textContent = "Hard";
	}
}

//________________________________________Game start and end_________________________________________________

function newGame() {
	// Removes the win modal from screen before starting a new game
	const modal = document.querySelector(".modal");
	modal.classList.remove("show");
	startGame();
}

function endGame() {
	// Plays a win sound effect once game ends if soundEffects are true/on
	if (soundEffects) {
		winSound.play();
	}

	// Grabs the modul and adds a show class, which will show the modal using CSS
	const modal = document.querySelector(".modal");
	modal.classList.add("show");

	// Grabs the final turns and changes it to the final moves
	const finalTurns = document.querySelector("#final-turns");
	finalTurns.textContent = moves;

	// Grabs the difficulty-type and changes the text based on the difficulty
	const difficulty = document.querySelector("#difficulty-type");
	if (easy) {
		difficulty.textContent = "Easy";
	}

	if (medium) {
		difficulty.textContent = "Medium";
	}

	if (hard) {
		difficulty.textContent = "Hard";
	}
}

//________________________________________Sound_________________________________________________

// A toggle to turn sound effects on or off
function soundEffectToggle() {
	// A switch that goes back and forth between true or false whenever the function runs
	soundEffects = !soundEffects;

	// Gets the soundEffectsValue and changes the textcontent of it based on if soundEffects is true or false.
	// True is "On" and False is "Off"
	const soundEffectValue = document.querySelector("#sound-effects");
	if (soundEffects) {
		soundEffectValue.textContent = "On";
	} else {
		soundEffectValue.textContent = "Off";
	}
}

// Starts the game immediatly once the Emoji Memory Game web browser is open.
startGame();
