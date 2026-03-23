let currentIndex = 0;
        let currentVocab = [...vocabData]; 

        const flashcard = document.getElementById('flashcard');

        function flipCard() {
            flashcard.classList.toggle('flipped');
        }

        function updateCardDisplay() {
            const word = currentVocab[currentIndex];
            flashcard.classList.remove('flipped');

            setTimeout(() => {
                // KEAJAIBAN TERJADI DI SINI:
                // Mengubah romaji (misal: 'gakkou') menjadi hiragana ('がっこう') secara otomatis
                const hurufHiragana = wanakana.toHiragana(word.romaji);
                
                // Masukkan ke dalam HTML
                document.getElementById('fc-kana').innerText = hurufHiragana;
                document.getElementById('fc-romaji').innerText = word.romaji;
                document.getElementById('fc-meaning').innerText = word.meaning;
                
                document.getElementById('card-counter').innerText = `${currentIndex + 1} / ${currentVocab.length}`;
            }, 150);
        }

        function nextCard() {
            if (currentIndex < currentVocab.length - 1) {
                currentIndex++;
                updateCardDisplay();
            }
        }

        function prevCard() {
            if (currentIndex > 0) {
                currentIndex--;
                updateCardDisplay();
            }
        }

        function shuffleCards() {
            for (let i = currentVocab.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [currentVocab[i], currentVocab[j]] = [currentVocab[j], currentVocab[i]];
            }
            currentIndex = 0;
            updateCardDisplay();
        }

        window.onload = updateCardDisplay;



        // dark theme


        
    function updateButtonText(theme) {
    if (theme === 'dark') {
        themeToggleBtn.textContent = 'Tema: Gelap';
        themeToggleBtn.style.backgroundColor = '#555';
    } else {
        themeToggleBtn.textContent = 'Tema: Terang';
        themeToggleBtn.style.backgroundColor = 'var(--accent-color)';
    }
}