document.addEventListener("DOMContentLoaded", () => {
    const cards = [...document.querySelectorAll(".card")];
    const board = document.querySelector('.board');
    const start = document.querySelector(".start-btn");
    const winms = document.querySelector(".status");
    const timeDisplay = document.querySelector(".timer");
    const movesDisplay = document.querySelector(".moving");
    const timeFinal = document.querySelector(".time-final");

    const isAdjaccent = (index1, index2) => {
        const [row1, col1] = [Math.floor(index1 / 4), index1 % 4];
        const [row2, col2] = [Math.floor(index2 / 4), index2 % 4];
        return (Math.abs(row1 - row2) + Math.abs(col1 - col2)) === 1;
    }

    const getAdjancentIndices = index => {
        const [row, col] = [Math.floor(index / 4), index % 4];
        return [
            row > 0 ? index - 4 : null,
            row < 3 - 1 ? index + 4 : null,
            col > 0 ? index - 1 : null,
            col < 4 - 1 ? index + 1 : null
        ].filter(n => n !== null);
    }

    const swapCard = (card1, card2) => {
        [card1.innerHTML, card2.innerHTML] = [card2.innerHTML, card1.innerHTML];
        [card1.dataset.type, card2.dataset.type] = [card2.dataset.type, card1.dataset.type];
        const tempClass = card1.className;
        card1.className = card2.className;
        card2.className = tempClass;
    }
    const isSolved = () => cards.slice(0, -1).every((card, i) => card.innerHTML === (i + 1).toString());

    const shuffle = () => {
        winms.classList.add("hidden");
        for (let i = 0; i < 100; i++) {
            const emptyCard = cards.find(card => card.classList.contains("empty"));
            const emptyIndex = cards.indexOf(emptyCard);
            const neighbor = getAdjancentIndices(emptyIndex);
            const randoNb = neighbor[Math.floor(Math.random() * neighbor.length)];
            swapCard(cards[randoNb], emptyCard);
        }
    }

    let moves = 0;

    document.addEventListener("keydown", e => {
        const emptyCard = cards.find(card => card.classList.contains("empty"));
        const emptyIndex = cards.indexOf(emptyCard);

        let targetIndex = null;

        switch (e.key) {
            case "w":
            case "ArrowUp":
                targetIndex = emptyIndex - 4;
                break;

            case "s":
            case "ArrowDown":
                targetIndex = emptyIndex + 4;
                break;

            case "a":
            case "ArrowLeft":
                targetIndex = emptyIndex - 1;
                break;

            case "d":
            case "ArrowRight":
                targetIndex = emptyIndex + 1;
                break;
        }


        if (targetIndex === null) return;
        if (targetIndex < 0 || targetIndex >= cards.length) return;

        const card = cards[targetIndex];

        if (card && isAdjaccent(targetIndex, emptyIndex)) {
            swapCard(card, emptyCard);

            moves++;
            if (isSolved()) {
                winms.classList.remove("hidden");
                movesDisplay.textContent = `${moves}`
                timeFinal.textContent = formatTime(seconds);
                stopTimer();
            }
        }
    });
    let seconds = 0;
    let timer = null;

    const formatTime = (s) => {
        const min = String(Math.floor(s / 60)).padStart(2, "0");
        const sec = String(s % 60).padStart(2, "0");
        return `${min}:${sec}`;
    };

    const startTimer = () => {
        if (timer) return;

        timer = setInterval(() => {
            seconds++;
            timeDisplay.textContent = formatTime(seconds);
        }, 1000);
    };

    const stopTimer = () => {
        clearInterval(timer);
        timer = null;
    };

    const resetTimer = () => {
        stopTimer();
        seconds = 0;
        timeDisplay.textContent = "00:00";
    };

    let isPlaying = false;

    start.addEventListener("click", () => {
        isPlaying = !isPlaying;

        if (isPlaying) {
            start.textContent = "Kết thúc";
            resetTimer();
            startTimer();
            shuffle();
        } else {
            start.textContent = "Bắt đầu";
            winms.classList.add("hidden");
        }
    });

})