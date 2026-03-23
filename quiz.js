let quizState = { total: 10, current: 0, correct: 0, wrong: 0, data: [], questions: [] };

        function shuffleArray(array) {
            let shuffled = [...array];
            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }
            return shuffled;
        }

        function startGame(type) {
            let inputCount = parseInt(document.getElementById('question-count').value);
            if (isNaN(inputCount) || inputCount < 1) inputCount = 10;
            
            quizState.data = type === 'hiragana' ? hiraganaData : katakanaData;
            quizState.total = Math.min(inputCount, quizState.data.length);
            quizState.current = 0;
            quizState.correct = 0;
            quizState.wrong = 0;
            quizState.questions = shuffleArray(quizState.data).slice(0, quizState.total);

            document.getElementById('game-setup').classList.add('hidden');
            document.getElementById('game-area').classList.remove('hidden');
            
            loadNextQuestion();
        }

        function loadNextQuestion() {
            if (quizState.current >= quizState.total) {
                showResult();
                return;
            }

            const currentQ = quizState.questions[quizState.current];
            document.getElementById('question-counter').innerText = `Soal ${quizState.current + 1} / ${quizState.total}`;
            document.getElementById('question-char').innerText = currentQ.char;

            let answers = [currentQ.romaji];
            let allOtherRomajis = quizState.data.map(d => d.romaji).filter(r => r !== currentQ.romaji);
            let shuffledWrong = shuffleArray(allOtherRomajis);
            
            answers.push(shuffledWrong[0], shuffledWrong[1], shuffledWrong[2]);
            answers = shuffleArray(answers);

            const btnContainer = document.getElementById('answer-buttons');
            btnContainer.innerHTML = '';
            
            answers.forEach(ans => {
                const btn = document.createElement('button');
                btn.className = 'kana-btn';
                btn.style.fontSize = '1.8rem';
                btn.style.padding = '1.5rem';
                btn.innerText = ans;
                
                btn.onclick = () => {
                    if (ans === currentQ.romaji) quizState.correct++;
                    else quizState.wrong++;
                    
                    quizState.current++;
                    loadNextQuestion();
                };
                
                btnContainer.appendChild(btn);
            });
        }

        function showResult() {
            document.getElementById('game-area').classList.add('hidden');
            const modal = document.getElementById('result-modal');
            modal.style.display = 'flex';

            let rate = (quizState.correct / quizState.total) * 100;
            document.getElementById('res-correct').innerText = quizState.correct;
            document.getElementById('res-wrong').innerText = quizState.wrong;
            document.getElementById('res-rate').innerText = rate.toFixed(0) + '%';
        }

        function returnToMenu() {
            document.getElementById('result-modal').style.display = 'none';
            document.getElementById('game-setup').classList.remove('hidden');
        }