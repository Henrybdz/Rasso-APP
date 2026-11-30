/* Rasso — détecte l'appareil du visiteur avant l'affichage, pour ne proposer que le bon téléchargement.
   iPhone / iPad → App Store uniquement · Android → version Android uniquement · Mac, Windows, Linux → les deux + QR code. */
(function () {
  var u = navigator.userAgent || '', p = navigator.platform || '', t = navigator.maxTouchPoints || 0, os = 'autre';
  if (/iPhone|iPod|iPad/i.test(u) || (p === 'MacIntel' && t > 1)) os = 'ios';
  else if (/Android/i.test(u)) os = 'android';
  else if (/Windows/i.test(u)) os = 'windows';
  else if (/Macintosh|Mac OS X/i.test(u)) os = 'mac';
  else if (/Linux|CrOS|X11/i.test(u)) os = 'linux';
  var d = document.documentElement;
  d.setAttribute('data-os', os);
  d.className += (d.className ? ' ' : '') + (os === 'ios' || os === 'android' ? 'os-mobile' : 'os-desktop');
  var noms = { mac: 'Mac', windows: 'Windows', linux: 'ordinateur', autre: 'ordinateur' };
  document.addEventListener('DOMContentLoaded', function () {
    var els = document.querySelectorAll('.os-name');
    for (var i = 0; i < els.length; i++) els[i].textContent = noms[os] || 'ordinateur';
    // sur Android, le bouton Android passe en bouton principal
    if (os === 'android') {
      var a = document.querySelectorAll('.dl-and.btn');
      for (var j = 0; j < a.length; j++) { a[j].classList.remove('btn-ghost'); a[j].classList.add('btn-lime'); }
    }
  });
})();
