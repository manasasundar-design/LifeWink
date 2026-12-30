/* How it Works page (how-it-works.html only) */
(function () {
    var mqCalm = window.matchMedia('(prefers-reduced-motion: reduce)');

    /* Hero section links (#classic, #ai, #delivery). The site script smooth-scrolls them;
       with reduced motion jump instantly instead. Either way, once the scroll has started,
       move keyboard focus to the section and put its id in the address bar. */
    document.addEventListener('click', function (e) {
        var link = e.target.closest && e.target.closest('.hx-jump-link');
        if (!link) return;
        var id = (link.getAttribute('href') || '').replace(/^#/, '');
        var target = id && document.getElementById(id);
        if (!target) return;
        if (mqCalm.matches) {
            e.preventDefault();
            e.stopPropagation();
            window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - 72, behavior: 'instant' });
        }
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        window.requestAnimationFrame(function () {
            target.focus({ preventScroll: true });
            if (window.history && window.history.replaceState) window.history.replaceState(null, '', '#' + id);
        });
    }, true);
})();
