function toggleMenu() {
    const menu = document.querySelector('.menu');
    menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}

// Fitur Input Teks di Main Page (Muncul di Halaman)
document.getElementById('input-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const userInput = document.getElementById('user-input').value.trim();
    const displayArea = document.getElementById('display-area');
    
    if (userInput) {
        displayArea.innerHTML = `<p><strong>Teks yang Anda ketik:</strong> ${userInput}</p>`;
        displayArea.style.display = 'block';
        document.getElementById('user-input').value = ''; // Reset input
    } else {
        alert('Silakan ketik sesuatu terlebih dahulu!');
    }
});

// Fitur Login dengan Redirect Langsung ke Profil
document.getElementById('login-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const message = document.getElementById('login-message');
    
    // Placeholder validasi sederhana (ganti dengan backend jika perlu)
    if (username && password) {
        message.textContent = `Login berhasil untuk ${username}! Mengalihkan ke profil...`;
        message.style.color = 'green';
        // Redirect langsung ke profile.html setelah 2 detik
        setTimeout(() => {
            window.location.href = 'profile.html';
        }, 2000);
    } else {
        message.textContent = 'Username dan password diperlukan!';
        message.style.color = 'red';
    }
});