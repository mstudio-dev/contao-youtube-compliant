/**
 * YouTube DSGVO Consent-Controller
 * Contao 5.x – reines JS, keine Abhängigkeiten
 *
 * localStorage-Schlüssel : 'yt_consent'
 * Wert bei Zustimmung    : '1'
 *
 * Einwilligung widerrufen:
 * Beliebiges Element mit [data-yt-revoke]-Attribut auf der Seite einfügen,
 * z. B. auf der Datenschutzseite:
 *   <button data-yt-revoke type="button">YouTube-Einwilligung widerrufen</button>
 */
(function () {
    'use strict';

    var STORAGE_KEY = 'yt_consent';

    function hasConsent() {
        try {
            return localStorage.getItem(STORAGE_KEY) === '1';
        } catch (e) {
            return false;
        }
    }

    /**
     * Aktiviert einen .yt-consent-Wrapper:
     * Klont den inerten <template>-Inhalt in den aktiven DOM.
     *
     * Sonderfall splash_image: Wenn Contao's <button data-splash-screen>
     * im geklonten Inhalt steckt, wird er automatisch aktiviert,
     * damit kein zweiter Klick nötig ist.
     */
    function activateWrapper(wrapper) {
        var tmpl = wrapper.querySelector('template.yt-iframe');
        var overlay = wrapper.querySelector('.yt-consent__overlay');

        if (!tmpl) return;

        var clone = document.importNode(tmpl.content, true);
        wrapper.insertBefore(clone, tmpl);
        tmpl.remove();

        // Contao-Splash-Button direkt aktivieren (kein Doppelklick)
        var splashBtn = wrapper.querySelector('[data-splash-screen]');
        if (splashBtn) {
            var innerTmpl = splashBtn.querySelector('template');
            if (innerTmpl) {
                splashBtn.insertAdjacentHTML('afterend', innerTmpl.innerHTML);
                splashBtn.remove();
            }
        }

        if (overlay) {
            overlay.classList.add('yt-consent__overlay--hidden');
            overlay.addEventListener('transitionend', function handler() {
                overlay.removeEventListener('transitionend', handler);
                overlay.remove();
            });
        }
    }

    function grantConsent() {
        try {
            localStorage.setItem(STORAGE_KEY, '1');
        } catch (e) {
            // localStorage nicht verfügbar: nur für diesen Seitenaufruf aktivieren
        }
        document.querySelectorAll('.yt-consent').forEach(activateWrapper);
    }

    function revokeConsent() {
        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch (e) {}
        window.location.reload();
    }

    function init() {
        var wrappers = document.querySelectorAll('.yt-consent');
        if (!wrappers.length) return;

        if (hasConsent()) {
            wrappers.forEach(activateWrapper);
        } else {
            wrappers.forEach(function (wrapper) {
                var btn = wrapper.querySelector('.yt-consent__btn');
                if (btn) btn.addEventListener('click', grantConsent);
            });
        }

        document.querySelectorAll('[data-yt-revoke]').forEach(function (el) {
            el.addEventListener('click', function (e) {
                e.preventDefault();
                revokeConsent();
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
}());
