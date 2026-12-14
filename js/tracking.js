/*
 * Medição de contatos da PCI.
 * Registra um evento "contato" sempre que alguém clica em WhatsApp,
 * telefone ou e-mail, em qualquer página. Os eventos vão para a tag do
 * Google que já está no site.
 *
 * Para ver visitas e contatos num painel, crie uma propriedade no
 * Google Analytics 4 e cole o ID dela (começa com "G-") abaixo.
 */
(function () {
    var GA4_ID = ''; // ex.: 'G-ABC123XYZ'

    function enviar(dados) {
        if (typeof gtag === 'function') { gtag('event', 'contato', dados); }
    }
    window.pciRegistrarContato = enviar;

    if (GA4_ID && typeof gtag === 'function') { gtag('config', GA4_ID); }

    document.addEventListener('click', function (e) {
        var a = e.target.closest ? e.target.closest('a[href]') : null;
        if (!a) { return; }
        var href = a.getAttribute('href') || '';
        var metodo = /wa\.me|whatsapp\.com/i.test(href) ? 'whatsapp'
            : href.indexOf('tel:') === 0 ? 'telefone'
            : href.indexOf('mailto:') === 0 ? 'email' : null;
        if (!metodo) { return; }
        var onde = a.classList.contains('wpp-float') ? 'botao_flutuante'
            : a.closest('header') ? 'topo'
            : a.closest('footer') ? 'rodape' : 'conteudo';
        enviar({ metodo: metodo, pagina: location.pathname, local: onde });
    }, true);
})();
