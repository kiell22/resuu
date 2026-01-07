// Array quote motivasi
const motivationalQuotes = [
    "✨ Kamu lebih kuat dari yang kamu kira!",
    "🌟 Setiap hari adalah kesempatan baru untuk bersinar.",
    "💪 Kegagalan hanyalah batu loncatan menuju kesuksesan.",
    "🌈 Setelah hujan, selalu ada pelangi.",
    "🦋 Perubahan itu indah, seperti kepompong yang menjadi kupu-kupu.",
    "🌱 Kamu sedang tumbuh, dan itu membutuhkan waktu.",
    "⭐ Bintang tidak bisa bersinar tanpa kegelapan.",
    "🎯 Fokus pada progres, bukan kesempurnaan.",
    "💖 Kamu dicintai apa adanya.",
    "🚀 Langit bukan batasmu, tapi titik awalmu!"
];

// Fungsi untuk membuat confetti
function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const colors = ['#fd79a8', '#fdcb6e', '#a29bfe', '#6c5ce7', '#e17055'];
    
    for (let i = 0; i < 50; i++) {
        const confettiPiece = document.createElement('div');
        confettiPiece.className = 'confetti-piece';
        confettiPiece.style.left = Math.random() * 100 + '%';
        confettiPiece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confettiPiece.style.animationDelay = Math.random() * 3 + 's';
        confettiPiece.style.animationDuration = (Math.random() * 2 + 2) + 's';
        
        confettiContainer.appendChild(confettiPiece);
        
        // Hapus confetti setelah animasi selesai
        setTimeout(() => {
            if (confettiPiece.parentNode) {
                confettiPiece.parentNode.removeChild(confettiPiece);
            }
        }, 5000);
    }
}

// Event listener untuk tombol pelukan
document.getElementById('hugBtn').addEventListener('click', function() {
    const hugMessage = document.getElementById('hugMessage');
    const quoteMessage = document.getElementById('quoteMessage');
    
    // Sembunyikan quote message jika sedang tampil
    quoteMessage.classList.add('hidden');
    
    // Toggle pesan pelukan
    if (hugMessage.classList.contains('hidden')) {
        hugMessage.classList.remove('hidden');
        createConfetti();
    } else {
        hugMessage.classList.add('hidden');
    }
});

// Event listener untuk tombol quote
document.getElementById('quoteBtn').addEventListener('click', function() {
    const quoteMessage = document.getElementById('quoteMessage');
    const hugMessage = document.getElementById('hugMessage');
    const randomQuoteElement = document.getElementById('randomQuote');
    
    // Sembunyikan hug message jika sedang tampil
    hugMessage.classList.add('hidden');
    
    // Pilih quote acak
    const randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
    randomQuoteElement.textContent = motivationalQuotes[randomIndex];
    
    // Tampilkan pesan quote
    quoteMessage.classList.remove('hidden');
    createConfetti();
});

// Animasi saat halaman dimuat
window.addEventListener('load', function() {
    // Tambahkan sedikit delay untuk animasi yang lebih smooth
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Efek hover pada message cards
document.querySelectorAll('.message-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Efek klik pada elemen list
document.querySelectorAll('li').forEach(item => {
    item.addEventListener('click', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.2s ease';
        
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });
});