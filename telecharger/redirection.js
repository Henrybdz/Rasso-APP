// Page de téléchargement Rasso : un seul lien (et un seul QR code) pour iPhone et Android.
// iPhone → App Store. Android → page de la bêta (APK), ou Google Play dès que le lien est renseigné.
(function () {
  var APP_STORE = "https://apps.apple.com/fr/app/rasso/id6758964694";
  var GOOGLE_PLAY = ""; // quand l'app sera sur Google Play, colle son lien ici
  var ANDROID_PAGE = "../android.html"; // en attendant : page d'installation de la bêta (APK)
  var ua = navigator.userAgent || "";
  var ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var android = /Android/i.test(ua);
  if (ios) { location.replace(APP_STORE); return; }
  if (android) { location.replace(GOOGLE_PLAY || ANDROID_PAGE); return; }
  var play = document.getElementById("play");
  play.href = GOOGLE_PLAY || ANDROID_PAGE; play.textContent = GOOGLE_PLAY ? "Télécharger sur Google Play" : "Installer sur Android (bêta)"; play.removeAttribute("aria-disabled");
})();
