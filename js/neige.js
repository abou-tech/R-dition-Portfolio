/* Active la neige uniquement en hiver (décembre, janvier, février).
   Ajoutez ?neige=1 à l'adresse d'une page pour la tester en dehors de l'hiver. */
(function () {
    var mois = new Date().getMonth(); // 0 = janvier ... 11 = décembre
    var hiver = mois === 11 || mois === 0 || mois === 1;
    var test = /[?&]neige=1(&|$)/.test(window.location.search);

    if (hiver || test) {
        document.documentElement.classList.add('neige');
    }
})();