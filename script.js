// --- SISTEM TEMA GELAP/TERANG ---
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Cek memori browser
const savedTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', savedTheme);

// Pastikan tombol ada di halaman (mencegah error)
if (themeToggleBtn) {
    updateButtonText(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateButtonText(newTheme);
    });
}

function updateButtonText(theme) {
    if (theme === 'dark') {
        themeToggleBtn.textContent = 'Tema: Gelap';
        themeToggleBtn.style.backgroundColor = '#555';
    } else {
        themeToggleBtn.textContent = 'Tema: Terang';
        themeToggleBtn.style.backgroundColor = 'var(--accent-color)';
    }
}




                                    // menu1!!!!!!!!!!!!



// Database Huruf Katakana dan Hiragana di dtbKtknHrgn.js


// Fungsi untuk mencetak tombol ke dalam grid HTML
function renderKanaGrid(dataArray, containerDiv) {
    containerDiv.innerHTML = ''; // Kosongkan dulu sebelum diisi
    
    dataArray.forEach(item => {
        const btn = document.createElement('button');
        btn.className = 'kana-btn';
        
        // Isi tombol dengan HTML
        btn.innerHTML = `
            <div class="kana-char">${item.char}</div>
            <div class="kana-romaji">${item.romaji}</div>
        `;
        
        // Beri event klik untuk menampilkan detail
        btn.onclick = () => {
            // Hapus class 'active' dari semua tombol, lalu tambahkan ke tombol yang diklik
            document.querySelectorAll('.kana-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            showDetail(item.char, item.romaji, item.wordJp, item.wordMeaning, item.gif);
        };
        
        containerDiv.appendChild(btn);
    });
}

// 3. Fungsi untuk memperbarui panel detail (termasuk gambar)
function showDetail(char, romaji, wordJp, wordMeaning, gifPath) {
    document.getElementById('detail-char').innerText = char;
    document.getElementById('detail-romaji').innerText = romaji;
    document.getElementById('detail-word-jp').innerText = wordJp;
    document.getElementById('detail-word-meaning').innerText = wordMeaning;
    
    // Logika untuk menampilkan GIF atau teks placeholder
    const gifImg = document.getElementById('gif-image');
    const gifText = document.getElementById('gif-text');
    
    if (gifPath) {
        gifImg.src = gifPath;
        gifImg.style.display = 'block';
        gifText.style.display = 'none';
    } else {
        gifImg.style.display = 'none';
        gifText.style.display = 'block';
    }
}

// 4. Inisialisasi awal saat halaman dimuat
renderKanaGrid(hiraganaData, gridHiragana);
renderKanaGrid(katakanaData, gridKatakana);

// Otomatis klik tombol pertama sebagai default
if(gridHiragana.firstChild) gridHiragana.firstChild.click();

// 5. Logika Toggle Hiragana/Katakana
toggleBtn.addEventListener('change', function() {
    if (this.checked) {
        gridHiragana.classList.add('hidden');
        gridKatakana.classList.remove('hidden');
        labelHiragana.style.opacity = '0.5'; labelHiragana.style.color = 'var(--text-color)';
        labelKatakana.style.opacity = '1'; labelKatakana.style.color = '#457b9d';
        if(gridKatakana.firstChild) gridKatakana.firstChild.click();
    } else {
        gridKatakana.classList.add('hidden');
        gridHiragana.classList.remove('hidden');
        labelKatakana.style.opacity = '0.5'; labelKatakana.style.color = 'var(--text-color)';
        labelHiragana.style.opacity = '1'; labelHiragana.style.color = 'var(--accent-color)';
        if(gridHiragana.firstChild) gridHiragana.firstChild.click();
    }
});



