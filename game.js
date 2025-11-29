// game.js

const CARD_SIZE = 5; 
const LETTERS = ['B', 'I', 'N', 'G', 'O'];

const cardElement = document.getElementById('bingo-card');
const gameMessageElement = document.getElementById('game-message');

// ቋሚ የቢንጎ ካርዶች ክምችት (Pool) - ይህ በኋላ DB ውስጥ ይቀመጣል
const STATIC_CARD_POOL = {
    // Card ID 1 (የመጀመሪያው ካርድ)
    'card-1': {
        'B': [1, 5, 8, 12, 14],
        'I': [17, 21, 25, 29, 30],
        'N': [32, 38, 'FREE', 42, 45], // 'FREE' የሚለው ቋሚ ነው
        'G': [46, 51, 55, 59, 60],
        'O': [61, 65, 70, 72, 75]
    },
    // Card ID 2 (ሁለተኛው ካርድ)
    'card-2': {
        'B': [2, 6, 9, 11, 15],
        'I': [16, 20, 24, 28, 30],
        'N': [31, 37, 'FREE', 43, 44],
        'G': [47, 52, 56, 58, 59],
        'O': [62, 66, 71, 73, 74]
    },
    // Card ID 3 (ሶስተኛው ካርድ)
    'card-3': {
        'B': [3, 7, 10, 13, 14],
        'I': [18, 22, 26, 27, 29],
        'N': [33, 36, 'FREE', 41, 45],
        'G': [48, 53, 57, 59, 60],
        'O': [63, 67, 72, 74, 75]
    }
    // ...ሌሎች 97 ካርዶችም እንደዚህ ሊቀመጡ ይችላሉ
};

// ካርድ የሚፈጥር ዋናው ተግባር (ከ Pool ላይ በ ID ይጭናል)
function createBingoCard(cardId) {
    const cardData = STATIC_CARD_POOL[cardId];

    if (!cardData) {
        gameMessageElement.textContent = `❌ ስህተት፡ ካርድ ID ${cardId} አልተገኘም!`;
        return null;
    }
    
    renderCard(cardData, cardId);
    return cardData;
}

// የተፈጠረውን ካርድ በ HTML ላይ የሚያሳይ ተግባር
function renderCard(cardData, cardId) {
    cardElement.innerHTML = ''; 
    cardElement.classList.add('bingo-card-grid');

    // ካርዱን መለያ መስጠት
    cardElement.dataset.cardId = cardId;
    gameMessageElement.textContent = `የእርስዎ የቢንጎ ካርድ: ${cardId}`;


    // ፊደሎቹን (Headers) ማሳየት
    LETTERS.forEach(letter => {
        const header = document.createElement('div');
        header.textContent = letter;
        header.classList.add('header');
        cardElement.appendChild(header);
    });

    // ቁጥሮችን መሙላት
    for (let row = 0; row < CARD_SIZE; row++) {
        LETTERS.forEach(letter => {
            const cell = document.createElement('div');
            const number = cardData[letter][row];
            
            cell.textContent = number;
            cell.classList.add('cell');

            if (number === 'FREE') {
                cell.classList.add('free-space', 'marked'); // FREE ቦታ እንደተመረጠ ይቆጠራል
            } else {
                cell.dataset.number = number;
                // ተጠቃሚው ሲነካው ማርክ እንዲያደርግ
                cell.addEventListener('click', () => markNumber(cell));
            }
            
            cardElement.appendChild(cell);
        });
    }
}

// ተጠቃሚው ቁጥር ሲነካ (ማርክ ሲያደርግ) የሚሰራ ተግባር
function markNumber(cell) {
    // እዚህ ላይ ማርክ የምናደርገው Backend የተጠራውን ቁጥር ስናገኝ ነው
    // አሁን ለሙከራ እንዲሰራ እናደርገዋለን
    cell.classList.toggle('marked'); 
}


// Mini App ሲጫን ወዲያውኑ ጨዋታውን ማስጀመር (ለሙከራ card-2 ን እንጠቀማለን)
document.addEventListener('DOMContentLoaded', () => {
    // እውነተኛው አፕ ከ Backend የተገዛውን ካርድ ID ይጠቀማል
    createBingoCard('card-2'); 
});