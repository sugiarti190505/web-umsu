// 1. Fitur Dark Mode Total
const btn = document.getElementById('dark-mode-toggle');
btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    
    if (document.body.classList.contains('dark-theme')) {
        btn.innerText = "☀️ Light";
    } else {
        btn.innerText = "🌙 Dark";
    }
});

// 2. Animasi Angka (Counter)
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
    counter.innerText = '0';
    const update = () => {
        const target = +counter.getAttribute('data-target');
        const c = +counter.innerText;
        const increment = target / 100;
        if (c < target) {
            counter.innerText = `${Math.ceil(c + increment)}`;
            setTimeout(update, 20);
        } else {
            counter.innerText = target.toLocaleString() + "+";
        }
    };
    update();
});