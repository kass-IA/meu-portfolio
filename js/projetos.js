(function () {
    const track   = document.getElementById('agentes-track');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');

    if (!track) return;

    let index = 0;

    function cards() {
        return Array.from(track.querySelectorAll('.agente-card'));
    }

    function atualizar() {
        const lista = cards();
        if (!lista.length) return;
        const largura = lista[0].offsetWidth + 24; // largura do card + gap
        track.style.transform = `translateX(-${index * largura}px)`;
        btnPrev.disabled = index === 0;
        btnNext.disabled = index >= lista.length - 1;
    }

    btnPrev.addEventListener('click', function () {
        if (index > 0) { index--; atualizar(); }
    });

    btnNext.addEventListener('click', function () {
        if (index < cards().length - 1) { index++; atualizar(); }
    });

    atualizar();
})();
