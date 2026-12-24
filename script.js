
// ======================================
// SERFLY STORE — PARTAGE DU SITE
// ======================================

async function shareStore() {

    const shareData = {
        title: "Serfly Store",
        text: "Découvrez Serfly Transport !",
        url: window.location.href
    };

    try {

        if (navigator.share) {

            await navigator.share(shareData);

        } else {

            await navigator.clipboard.writeText(
                window.location.href
            );

            alert("Lien du site copié !");

        }

    } catch (error) {

        console.log("Partage annulé :", error);

    }

}

document.getElementById("shareButton")
    .addEventListener("click", shareStore);

document.getElementById("shareSecondButton")
    .addEventListener("click", shareStore);


// ======================================
// TÉLÉCHARGEMENT DE L'APK
// ======================================

const downloadButton =
    document.getElementById("downloadButton");

if (downloadButton) {

    downloadButton.addEventListener("click", () => {

        const apkUrl =
            "https://github.com/jaydenlucad67-coder/Serfly-store/releases/download/v1.0.0/app-release.apk";

        window.location.href = apkUrl;

    });

}
// ======================================
// ANNÉE AUTOMATIQUE
// ======================================

const copyright = document.querySelector(".copyright");

copyright.innerHTML =
    `© ${new Date().getFullYear()} Serfly Store. Tous droits réservés.`;
