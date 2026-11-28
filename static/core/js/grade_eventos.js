// Grade de eventos (agenda, página de calendário e página de turma):
// abre no horário do primeiro evento da semana (ou às 6h, sem eventos) e lembra a posição do scroll
// de cada página, então trocar a data não muda o horário que a pessoa está vendo.
(function () {
    const container = document.querySelector('.scroll-container');
    if (!container || container.dataset.scrollIniciado) {
        return;
    }
    container.dataset.scrollIniciado = 'sim';

    const HORA_PADRAO = 6;
    const chave = `posicaoGradeEventos:${window.location.pathname}`;
    let posicaoAplicada = false;

    function lerPosicaoSalva() {
        try {
            return JSON.parse(sessionStorage.getItem(chave));
        } catch (erro) {
            return null;
        }
    }

    function salvarPosicao() {
        if (!posicaoAplicada) {
            return;
        }
        try {
            sessionStorage.setItem(chave, JSON.stringify({
                x: container.scrollLeft,
                y: container.scrollTop,
            }));
        } catch (erro) {
            // Sem armazenamento disponível: a grade só não lembra a posição.
        }
    }

    // Primeiro horário (em minutos do dia) com algum evento visível na semana, ou null se não houver.
    // Eventos ocultos pelo menu lateral não contam: a grade não mostra eles.
    function minutoDoPrimeiroEvento() {
        let menor = null;
        container.querySelectorAll('.evento-calendario:not(.evento-calendario--oculto)').forEach(function (evento) {
            const partes = (evento.dataset.inicio || '').split(':');
            const minutos = Number(partes[0]) * 60 + Number(partes[1]);
            if (Number.isFinite(minutos) && (menor === null || minutos < menor)) {
                menor = minutos;
            }
        });
        return menor;
    }

    // Posição em que o primeiro evento da semana (ou a linha das 6h, sem eventos) fica logo abaixo
    // do cabeçalho das datas.
    function posicaoPadrao() {
        const grade = container.querySelector('.grade-eventos');
        if (!grade) {
            return 0;
        }
        const cabecalho = container.querySelector('.datas');
        const alturaCabecalho = cabecalho ? cabecalho.getBoundingClientRect().height : 0;
        const caixaContainer = container.getBoundingClientRect();
        const caixaGrade = grade.getBoundingClientRect();

        const minutoEvento = minutoDoPrimeiroEvento();
        const minutos = minutoEvento === null ? HORA_PADRAO * 60 : minutoEvento;
        const topoDoHorario = caixaGrade.top + (minutos / (24 * 60)) * caixaGrade.height;
        return Math.max(
            container.scrollTop + topoDoHorario - caixaContainer.top - alturaCabecalho - 8,
            0
        );
    }

    // Em telas pequenas só alguns dias cabem: começa pelo dia de hoje, se ele estiver nesta semana.
    function posicaoHorizontalPadrao() {
        const agora = new Date();
        const hoje = [
            agora.getFullYear(),
            String(agora.getMonth() + 1).padStart(2, '0'),
            String(agora.getDate()).padStart(2, '0'),
        ].join('-');
        const coluna = container.querySelector(`.colunas-datas > div[data-data="${hoje}"]`);
        return coluna ? coluna.offsetLeft : 0;
    }

    function aplicarPosicao() {
        if (container.clientHeight === 0) {
            return false; // Painel escondido (outra aba ativa): tenta quando aparecer.
        }
        const salva = lerPosicaoSalva();
        if (salva) {
            container.scrollTo(salva.x || 0, salva.y || 0);
        } else {
            container.scrollTop = posicaoPadrao();
            container.scrollLeft = posicaoHorizontalPadrao();
            posicaoAplicada = true;
            salvarPosicao(); // Fixa o horário: trocar a data não o muda.
        }
        posicaoAplicada = true;
        return true;
    }

    container.addEventListener('scroll', salvarPosicao, { passive: true });

    if (!aplicarPosicao() && 'ResizeObserver' in window) {
        const observador = new ResizeObserver(function () {
            if (aplicarPosicao()) {
                observador.disconnect();
            }
        });
        observador.observe(container);
    }
})();

// Seletor de data (mês em foco): usa o calendário nativo do navegador.
(function () {
    const campo = document.querySelector('.seletor-data__campo');
    const botao = document.querySelector('.seletor-data__botao');
    if (!campo || !botao) {
        return;
    }

    botao.addEventListener('click', function () {
        if (typeof campo.showPicker === 'function') {
            campo.showPicker();
        } else {
            campo.focus();
            campo.click();
        }
    });

    campo.addEventListener('change', function () {
        if (!campo.value) {
            return;
        }
        window.location.href = campo.dataset.url + '?data=' + encodeURIComponent(campo.value);
    });
})();
