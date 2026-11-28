// Demonstração estática do CAP: estas páginas foram geradas a partir do projeto real, mas não há servidor.
// Este script responde no lugar dele: mostra os detalhes dos eventos, lembra as caixas de seleção
// neste navegador e avisa quando uma ação precisaria salvar algo.
(function () {
    const DETALHES = {"1": {"id": 1, "titulo": "Física - aula", "descricao": "Este é o evento de nome Física - aula!", "data": "2026-11-23", "inicio": "07:00", "fim": "08:30", "calendario": "Física", "pode_editar": true, "paleta": 3, "url_atualizar": "/eventos/1/atualizar/"}, "2": {"id": 2, "titulo": "Física - aula", "descricao": "Este é o evento de nome Física - aula!", "data": "2026-11-25", "inicio": "07:00", "fim": "08:30", "calendario": "Física", "pode_editar": true, "paleta": 3, "url_atualizar": "/eventos/2/atualizar/"}, "3": {"id": 3, "titulo": "ICS - atividade em sala 20/100", "descricao": "Este é o evento de nome ICS - atividade em sala 20/100!", "data": "2026-11-23", "inicio": "09:00", "fim": "10:30", "calendario": "ICS", "pode_editar": true, "paleta": 3, "url_atualizar": "/eventos/3/atualizar/"}, "4": {"id": 4, "titulo": "PAW - aula", "descricao": "Este é o evento de nome PAW - aula!", "data": "2026-11-23", "inicio": "10:30", "fim": "12:00", "calendario": "PAW", "pode_editar": true, "paleta": 3, "url_atualizar": "/eventos/4/atualizar/"}, "5": {"id": 5, "titulo": "PAW - prova", "descricao": "Este é o evento de nome PAW - prova!", "data": "2026-11-27", "inicio": "10:30", "fim": "12:00", "calendario": "PAW", "pode_editar": true, "paleta": 3, "url_atualizar": "/eventos/5/atualizar/"}, "6": {"id": 6, "titulo": "Português - produção de redação", "descricao": "Este é o evento de nome Português - produção de redação!", "data": "2026-11-24", "inicio": "07:00", "fim": "08:30", "calendario": "Português", "pode_editar": true, "paleta": 3, "url_atualizar": "/eventos/6/atualizar/"}, "7": {"id": 7, "titulo": "Português - prova", "descricao": "Este é o evento de nome Português - prova!", "data": "2026-11-26", "inicio": "07:00", "fim": "08:30", "calendario": "Português", "pode_editar": true, "paleta": 3, "url_atualizar": "/eventos/7/atualizar/"}, "8": {"id": 8, "titulo": "História - prova", "descricao": "Este é o evento de nome História - prova!", "data": "2026-11-24", "inicio": "09:00", "fim": "10:30", "calendario": "História", "pode_editar": true, "paleta": 3, "url_atualizar": "/eventos/8/atualizar/"}, "9": {"id": 9, "titulo": "Biologia - aula", "descricao": "Este é o evento de nome Biologia - aula!", "data": "2026-11-24", "inicio": "10:30", "fim": "12:00", "calendario": "Biologia", "pode_editar": true, "paleta": 3, "url_atualizar": "/eventos/9/atualizar/"}, "10": {"id": 10, "titulo": "Biologia - prova", "descricao": "Este é o evento de nome Biologia - prova!", "data": "2026-11-26", "inicio": "10:30", "fim": "12:00", "calendario": "Biologia", "pode_editar": true, "paleta": 3, "url_atualizar": "/eventos/10/atualizar/"}, "11": {"id": 11, "titulo": "Filosofia - prova", "descricao": "Este é o evento de nome Filosofia - prova!", "data": "2026-11-25", "inicio": "09:00", "fim": "10:30", "calendario": "Filosofia", "pode_editar": true, "paleta": 3, "url_atualizar": "/eventos/11/atualizar/"}, "12": {"id": 12, "titulo": "Inglês nível 4 - prova", "descricao": "Este é o evento de nome Inglês nível 4 - prova!", "data": "2026-11-25", "inicio": "10:30", "fim": "12:00", "calendario": "Inglês nível 4", "pode_editar": true, "paleta": 3, "url_atualizar": "/eventos/12/atualizar/"}, "13": {"id": 13, "titulo": "Gestão e empreendedorismo - prova", "descricao": "Este é o evento de nome Gestão e empreendedorismo - prova!", "data": "2026-11-26", "inicio": "09:00", "fim": "10:30", "calendario": "Gestão e empreendedorismo", "pode_editar": true, "paleta": 3, "url_atualizar": "/eventos/13/atualizar/"}, "14": {"id": 14, "titulo": "Matemática - prova", "descricao": "Este é o evento de nome Matemática - prova!", "data": "2026-11-27", "inicio": "07:00", "fim": "08:30", "calendario": "Matemática", "pode_editar": true, "paleta": 3, "url_atualizar": "/eventos/14/atualizar/"}, "15": {"id": 15, "titulo": "Projeto Integrador - apresentação 2º marco", "descricao": "Este é o evento de nome Projeto Integrador - apresentação 2º marco!", "data": "2026-11-27", "inicio": "09:00", "fim": "10:30", "calendario": "Projeto Integrador", "pode_editar": true, "paleta": 3, "url_atualizar": "/eventos/15/atualizar/"}, "16": {"id": 16, "titulo": "Autoria web - aula", "descricao": "Este é o evento de nome Autoria web - aula!", "data": "2026-11-23", "inicio": "14:30", "fim": "16:00", "calendario": "Autoria web", "pode_editar": true, "paleta": 7, "url_atualizar": "/eventos/16/atualizar/"}, "17": {"id": 17, "titulo": "POO - prova", "descricao": "Este é o evento de nome POO - prova!", "data": "2026-11-25", "inicio": "16:30", "fim": "18:00", "calendario": "POO", "pode_editar": true, "paleta": 7, "url_atualizar": "/eventos/17/atualizar/"}, "18": {"id": 18, "titulo": "Banco de dados - aula", "descricao": "Este é o evento de nome Banco de dados - aula!", "data": "2026-11-24", "inicio": "13:00", "fim": "14:30", "calendario": "Banco de dados", "pode_editar": true, "paleta": 7, "url_atualizar": "/eventos/18/atualizar/"}, "19": {"id": 19, "titulo": "Banco de dados - prova", "descricao": "Este é o evento de nome Banco de dados - prova!", "data": "2026-11-26", "inicio": "14:30", "fim": "16:00", "calendario": "Banco de dados", "pode_editar": true, "paleta": 7, "url_atualizar": "/eventos/19/atualizar/"}, "20": {"id": 20, "titulo": "Matemática - aula", "descricao": "Este é o evento de nome Matemática - aula!", "data": "2026-11-23", "inicio": "13:00", "fim": "14:30", "calendario": "Matemática", "pode_editar": true, "paleta": 7, "url_atualizar": "/eventos/20/atualizar/"}, "21": {"id": 21, "titulo": "Matemática - lista de exercícios", "descricao": "Este é o evento de nome Matemática - lista de exercícios!", "data": "2026-11-27", "inicio": "14:30", "fim": "16:00", "calendario": "Matemática", "pode_editar": true, "paleta": 7, "url_atualizar": "/eventos/21/atualizar/"}, "22": {"id": 22, "titulo": "Sociologia - seminário", "descricao": "Este é o evento de nome Sociologia - seminário!", "data": "2026-11-24", "inicio": "16:00", "fim": "17:30", "calendario": "Sociologia", "pode_editar": true, "paleta": 7, "url_atualizar": "/eventos/22/atualizar/"}, "23": {"id": 23, "titulo": "Inglês - aula", "descricao": "Este é o evento de nome Inglês - aula!", "data": "2026-11-25", "inicio": "13:00", "fim": "14:30", "calendario": "Inglês", "pode_editar": true, "paleta": 7, "url_atualizar": "/eventos/23/atualizar/"}, "24": {"id": 24, "titulo": "Inglês - prova oral", "descricao": "Este é o evento de nome Inglês - prova oral!", "data": "2026-11-27", "inicio": "16:30", "fim": "18:00", "calendario": "Inglês", "pode_editar": true, "paleta": 7, "url_atualizar": "/eventos/24/atualizar/"}, "25": {"id": 25, "titulo": "Química - aula", "descricao": "Este é o evento de nome Química - aula!", "data": "2026-11-26", "inicio": "16:30", "fim": "18:00", "calendario": "Química", "pode_editar": true, "paleta": 7, "url_atualizar": "/eventos/25/atualizar/"}, "26": {"id": 26, "titulo": "Química - prática de laboratório", "descricao": "Este é o evento de nome Química - prática de laboratório!", "data": "2026-11-23", "inicio": "16:30", "fim": "18:00", "calendario": "Química", "pode_editar": true, "paleta": 7, "url_atualizar": "/eventos/26/atualizar/"}, "27": {"id": 27, "titulo": "Projeto Integrador - reunião da equipe", "descricao": "Este é o evento de nome Projeto Integrador - reunião da equipe!", "data": "2026-11-25", "inicio": "14:30", "fim": "16:00", "calendario": "Projeto Integrador", "pode_editar": true, "paleta": 7, "url_atualizar": "/eventos/27/atualizar/"}, "28": {"id": 28, "titulo": "Projeto Integrador - entrega do protótipo", "descricao": "Este é o evento de nome Projeto Integrador - entrega do protótipo!", "data": "2026-11-27", "inicio": "13:00", "fim": "14:30", "calendario": "Projeto Integrador", "pode_editar": true, "paleta": 7, "url_atualizar": "/eventos/28/atualizar/"}, "29": {"id": 29, "titulo": "Academia - peito, tríceps e ombro", "descricao": "Este é o evento de nome Academia - peito, tríceps e ombro!", "data": "2026-11-23", "inicio": "13:00", "fim": "14:00", "calendario": "Atividade física", "pode_editar": true, "paleta": 1, "url_atualizar": "/eventos/29/atualizar/"}, "30": {"id": 30, "titulo": "Academia - coxa, panturrilha e glúteos", "descricao": "Este é o evento de nome Academia - coxa, panturrilha e glúteos!", "data": "2026-11-25", "inicio": "17:00", "fim": "18:00", "calendario": "Atividade física", "pode_editar": true, "paleta": 1, "url_atualizar": "/eventos/30/atualizar/"}, "31": {"id": 31, "titulo": "Academia - dorsal, bíceps e abdômen", "descricao": "Este é o evento de nome Academia - dorsal, bíceps e abdômen!", "data": "2026-11-27", "inicio": "17:00", "fim": "18:00", "calendario": "Atividade física", "pode_editar": true, "paleta": 1, "url_atualizar": "/eventos/31/atualizar/"}, "32": {"id": 32, "titulo": "Corrida", "descricao": "Este é o evento de nome Corrida!", "data": "2026-11-24", "inicio": "17:00", "fim": "17:30", "calendario": "Atividade física", "pode_editar": true, "paleta": 1, "url_atualizar": "/eventos/32/atualizar/"}, "33": {"id": 33, "titulo": "Corrida", "descricao": "Este é o evento de nome Corrida!", "data": "2026-11-22", "inicio": "17:00", "fim": "17:30", "calendario": "Atividade física", "pode_editar": true, "paleta": 1, "url_atualizar": "/eventos/33/atualizar/"}, "34": {"id": 34, "titulo": "Simulado OBMEP", "descricao": "Este é o evento de nome Simulado OBMEP!", "data": "2026-11-24", "inicio": "15:00", "fim": "18:00", "calendario": "Hobbies", "pode_editar": true, "paleta": 2, "url_atualizar": "/eventos/34/atualizar/"}, "35": {"id": 35, "titulo": "Praticar violão", "descricao": "Este é o evento de nome Praticar violão!", "data": "2026-11-25", "inicio": "18:30", "fim": "19:00", "calendario": "Hobbies", "pode_editar": true, "paleta": 2, "url_atualizar": "/eventos/35/atualizar/"}, "36": {"id": 36, "titulo": "Praticar violão", "descricao": "Este é o evento de nome Praticar violão!", "data": "2026-11-27", "inicio": "18:30", "fim": "19:00", "calendario": "Hobbies", "pode_editar": true, "paleta": 2, "url_atualizar": "/eventos/36/atualizar/"}, "37": {"id": 37, "titulo": "Terapia com psicólogo", "descricao": "Este é o evento de nome Terapia com psicólogo!", "data": "2026-11-24", "inicio": "13:30", "fim": "14:30", "calendario": "Compromissos semanais", "pode_editar": true, "paleta": 6, "url_atualizar": "/eventos/37/atualizar/"}, "38": {"id": 38, "titulo": "Missa", "descricao": "Este é o evento de nome Missa!", "data": "2026-11-22", "inicio": "15:00", "fim": "17:00", "calendario": "Compromissos semanais", "pode_editar": true, "paleta": 6, "url_atualizar": "/eventos/38/atualizar/"}, "39": {"id": 39, "titulo": "Atividades de ICS", "descricao": "Este é o evento de nome Atividades de ICS!", "data": "2026-11-23", "inicio": "16:30", "fim": "17:30", "calendario": "Estudos", "pode_editar": true, "paleta": 5, "url_atualizar": "/eventos/39/atualizar/"}, "40": {"id": 40, "titulo": "Estudar determinantes", "descricao": "Este é o evento de nome Estudar determinantes!", "data": "2026-11-26", "inicio": "13:00", "fim": "14:30", "calendario": "Estudos", "pode_editar": true, "paleta": 5, "url_atualizar": "/eventos/40/atualizar/"}, "41": {"id": 41, "titulo": "Revisar genética", "descricao": "Este é o evento de nome Revisar genética!", "data": "2026-11-27", "inicio": "13:00", "fim": "14:30", "calendario": "Estudos", "pode_editar": true, "paleta": 5, "url_atualizar": "/eventos/41/atualizar/"}};
    const AVISO_SALVAR = 'Esta é uma demonstração: nada é salvo.';
    const CHAVE_VISIBILIDADE = 'capDemo:visibilidade';

    // ---------- Aviso (toast) ----------
    let caixaAviso = null;
    let temporizador = null;
    function avisar(texto) {
        if (!caixaAviso) {
            caixaAviso = document.createElement('div');
            caixaAviso.className = 'demo-aviso';
            caixaAviso.setAttribute('role', 'status');
            document.body.appendChild(caixaAviso);
        }
        caixaAviso.textContent = texto;
        caixaAviso.classList.add('demo-aviso--visivel');
        clearTimeout(temporizador);
        temporizador = setTimeout(() => caixaAviso.classList.remove('demo-aviso--visivel'), 3200);
    }
    window.capDemoAvisar = avisar;

    // ---------- Visibilidade dos calendários (guardada só neste navegador) ----------
    function lerVisibilidade() {
        try {
            return JSON.parse(localStorage.getItem(CHAVE_VISIBILIDADE)) || { calendario: {}, turma: {} };
        } catch (e) {
            return { calendario: {}, turma: {} };
        }
    }
    function salvarVisibilidade(tipo, id, oculto) {
        const estado = lerVisibilidade();
        estado[tipo][id] = oculto;
        try {
            localStorage.setItem(CHAVE_VISIBILIDADE, JSON.stringify(estado));
        } catch (e) { /* sem armazenamento */ }
    }

    function respostaJson(dados, status) {
        return Promise.resolve(new Response(JSON.stringify(dados), {
            status: status || 200,
            headers: { 'Content-Type': 'application/json' },
        }));
    }

    // ---------- "Servidor" de mentira ----------
    const fetchOriginal = window.fetch.bind(window);
    window.fetch = function (entrada, opcoes) {
        const url = new URL(typeof entrada === 'string' ? entrada : entrada.url, location.href);
        const caminho = url.pathname;
        let m;

        if ((m = caminho.match(/\/alterar_visibilidade_(calendario|turma)\/(\d+)$/))) {
            const oculto = url.searchParams.get('visivel') === '0';
            salvarVisibilidade(m[1], m[2], oculto);
            return respostaJson({ oculto: oculto });
        }
        if ((m = caminho.match(/\/eventos\/(\d+)\/detalhes\/?$/))) {
            const evento = DETALHES[m[1]];
            return evento ? respostaJson(evento) : respostaJson({}, 404);
        }
        if (/\/eventos\/\d+\/atualizar\/?$/.test(caminho)) {
            return respostaJson({ erros: { __all__: [AVISO_SALVAR + ' A edição funciona só no projeto rodando.'] } }, 400);
        }
        if (/\/turmas\/(buscar_turma|entrar_turma)$/.test(caminho)) {
            return respostaJson({ erro: 'Esta é uma demonstração: entrar em turma com código funciona só no projeto rodando.' }, 400);
        }
        if (url.origin === location.origin && !/\.(css|js|svg|png|jpg|json)$/.test(caminho)) {
            return respostaJson({ erro: AVISO_SALVAR }, 400);
        }
        return fetchOriginal(entrada, opcoes);
    };

    function mensagemDaRota(rota) {
        if (/semana_anterior|proxima_semana|voltar_para_hoje|ir_para_data/.test(rota)) {
            return 'Na demonstração a grade fica na semana atual (onde estão os eventos de exemplo).';
        }
        return AVISO_SALVAR + ' Esta ação funciona só no projeto rodando.';
    }

    // Links para rotas do servidor.
    document.addEventListener('click', function (evento) {
        const link = evento.target.closest('a[href="#demo"]');
        if (!link) return;
        evento.preventDefault();
        avisar(mensagemDaRota(link.dataset.demoRota || ''));
    }, true);

    // Formulários: login e cadastro entram na demo; os demais só avisam.
    document.addEventListener('submit', function (evento) {
        const form = evento.target;
        evento.preventDefault();
        evento.stopImmediatePropagation();
        if (form.closest('.painel-log')) {
            location.href = 'agenda.html';
            return;
        }
        avisar(AVISO_SALVAR);
        const dialogo = form.closest('dialog');
        if (dialogo && dialogo.open) dialogo.close();
    }, true);

    // Seletor de data da grade.
    document.addEventListener('change', function (evento) {
        if (!evento.target.matches('.seletor-data__campo')) return;
        evento.stopImmediatePropagation();
        avisar(mensagemDaRota('ir_para_data'));
    }, true);

    document.addEventListener('DOMContentLoaded', function () {
        // Reaplica as caixas desmarcadas nesta visita.
        const estado = lerVisibilidade();
        const grade = document.querySelector('.calendario-geral[data-respeita-ocultos]');
        [['calendario', 'idCalendario', 'calendarioOculto'], ['turma', 'idTurma', 'turmaOculta']].forEach(function (item) {
            const tipo = item[0], chaveDataset = item[1], campo = item[2];
            Object.keys(estado[tipo]).forEach(function (id) {
                const oculto = estado[tipo][id];
                document.querySelectorAll(`.item-menu.${tipo}`).forEach(function (el) {
                    if (el.dataset[chaveDataset] !== id) return;
                    const botao = el.querySelector(':scope > .botao-menu');
                    if (botao) botao.classList.toggle('preenchida', !oculto);
                });
                if (!grade) return;
                grade.querySelectorAll(`.evento-calendario[data-${tipo}-id="${id}"]`).forEach(function (ev) {
                    ev.dataset[campo] = oculto ? '1' : '0';
                    ev.classList.toggle('evento-calendario--oculto',
                        ev.dataset.calendarioOculto === '1' || ev.dataset.turmaOculta === '1');
                });
            });
        });

        const cartaoLogin = document.querySelector('.painel-log form');
        if (cartaoLogin) {
            const dica = document.createElement('p');
            dica.className = 'demo-dica';
            dica.textContent = 'Demonstração: entre com qualquer e-mail e senha.';
            cartaoLogin.prepend(dica);
        }

        const selo = document.createElement('div');
        selo.className = 'demo-selo';
        selo.textContent = 'Demonstração';
        selo.title = 'Versão estática do CAP: a navegação funciona, mas nada é salvo.';
        document.body.appendChild(selo);
    });
})();
