function login() {
    const username = document.getElementById('user').value;
    const password = document.getElementById('pw').value;

    if (!user || !pw) return;

    if (user.value === 'irsa' && pw.value === 'asri') {
        localStorage.setItem('login', 'true');
        window.location.href = 'index2.html';
    }
    else {
        alert('login gagal')
    }
}