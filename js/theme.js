/*
 * Modo noturno da PCI.
 * Carregado no <head> de todas as páginas, junto com /css/dark.css.
 * Guarda a escolha do visitante no navegador (localStorage).
 */
(function () {
    var CHAVE = 'pci-tema';
    var root = document.documentElement;
    var salvo = null;
    try { salvo = localStorage.getItem(CHAVE); } catch (e) {}
    if (salvo !== 'light') { root.setAttribute('data-theme', 'dark'); }

    var ICONES =
        '<svg class="ico-lua" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>' +
        '<svg class="ico-sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

    function escuro() { return root.getAttribute('data-theme') === 'dark'; }

    function atualizarRotulo(btn) {
        var txt = escuro() ? 'Ativar modo claro' : 'Ativar modo noturno';
        btn.setAttribute('aria-label', txt);
        btn.setAttribute('title', txt);
        btn.setAttribute('aria-pressed', escuro() ? 'true' : 'false');
    }

    function montar() {
        var header = document.querySelector('header');
        if (!header || header.querySelector('.theme-toggle')) { return; }
        var barra = header.querySelector('.nav, .header-inner') || header;
        var menu = barra.querySelector('.menu-toggle, .nav-toggle');
        var cta = barra.querySelector('.nav-cta, :scope > .btn-whatsapp');

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'theme-toggle';
        btn.innerHTML = ICONES;
        atualizarRotulo(btn);
        btn.addEventListener('click', function () {
            root.classList.add('tema-anim');
            if (escuro()) { root.removeAttribute('data-theme'); } else { root.setAttribute('data-theme', 'dark'); }
            try { localStorage.setItem(CHAVE, escuro() ? 'dark' : 'light'); } catch (e) {}
            atualizarRotulo(btn);
        });

        // Agrupa botão de tema + botão de contato + menu do celular no canto direito
        var grupo = document.createElement('div');
        grupo.className = 'nav-actions';
        var ref = cta || menu;
        if (ref && ref.parentNode === barra) {
            barra.insertBefore(grupo, ref);
            grupo.appendChild(btn);
            if (cta) { grupo.appendChild(cta); }
            if (menu && menu.parentNode === barra) { grupo.appendChild(menu); }
        } else {
            barra.appendChild(btn);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', montar);
    } else {
        montar();
    }
})();
