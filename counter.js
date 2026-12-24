// ======================================
// SERFLY STORE — COMPTEUR DE TÉLÉCHARGEMENTS (Supabase)
// Ce fichier est indépendant : s'il échoue, le site continue de marcher.
// ======================================

(function () {

    "use strict";

    // --- Réglages ---------------------------------------------------

    const SUPABASE_URL = "https://euebhkapdaothseobanu.supabase.co";
    const SUPABASE_KEY = "sb_publishable__gVWLGIRK42V1aTJ54_ZbQ_wERs-alG"; // clé publique

    // Un même appareil n'est compté qu'une fois pendant ce délai.
    // 0 = chaque clic compte (pour les tests).
    const ANTI_SPAM_HEURES = 24;

    const CLE_STOCKAGE = "serfly_dernier_comptage";

    // --- Éléments de la page ----------------------------------------

    const compteur = document.getElementById("downloadCount");
    const bouton = document.getElementById("downloadButton");

    if (!compteur) return;

    // --- Appel d'une fonction Supabase ------------------------------

    async function appeler(fonction) {

        const reponse = await fetch(
            `${SUPABASE_URL}/rest/v1/rpc/${fonction}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    apikey: SUPABASE_KEY
                },
                body: "{}",
                keepalive: true
            }
        );

        if (!reponse.ok) {
            throw new Error("Supabase a répondu " + reponse.status);
        }

        return reponse.json();

    }

    // --- Affichage --------------------------------------------------

    function afficher(valeur) {
        compteur.textContent = Number(valeur).toLocaleString("fr-FR");
    }

    async function charger() {

        try {
            afficher(await appeler("store_get_downloads"));
        } catch (erreur) {
            compteur.textContent = "—";
            console.error("Compteur : lecture impossible", erreur);
        }

    }

    // --- Comptage ---------------------------------------------------

    function peutCompter() {

        if (ANTI_SPAM_HEURES <= 0) return true;

        try {
            const dernier = Number(localStorage.getItem(CLE_STOCKAGE));
            return !dernier ||
                Date.now() - dernier > ANTI_SPAM_HEURES * 3600 * 1000;
        } catch (e) {
            return true;
        }

    }

    let enCours = false;

    async function compter() {

        if (enCours || !peutCompter()) return;

        enCours = true;

        try {
            afficher(await appeler("store_increment_downloads"));

            try {
                localStorage.setItem(CLE_STOCKAGE, String(Date.now()));
            } catch (e) { /* stockage indisponible : on ignore */ }

        } catch (erreur) {
            console.error("Compteur : ajout impossible", erreur);
        } finally {
            enCours = false;
        }

    }

    // --- Démarrage --------------------------------------------------

    charger();

    if (bouton) {
        bouton.addEventListener("click", compter);
    }

})();