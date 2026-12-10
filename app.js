"use strict";
const words={
en:["Official applications and downloads.","Applications","Internet radio player with station playlists, metadata and audio controls.","Install trusted APKs using wireless ADB, without root or a computer. Android 11 or later recommended.","Download for Android (APK)","Open PWA in browser","Release history","Awaiting approved public release","Not yet available","Support the projects","If you enjoy the apps, you can support their development with a virtual coffee.","Official downloads","Version","Downloads","PWA (Progressive Web App) runs directly in a web browser on Android, iPhone, iPad and computers. No APK is needed; you can also add it to your home screen where supported."],
pl:["Oficjalne aplikacje i pliki do pobrania.","Aplikacje","Radio internetowe z playlistami stacji, metadanymi i ustawieniami dźwięku.","Instalacja zaufanych APK przez bezprzewodowe ADB, bez roota i komputera. Zalecany Android 11 lub nowszy.","Pobierz na Androida (APK)","Otwórz w przeglądarce (PWA)","Historia wersji","Oczekuje na zatwierdzone wydanie publiczne","Jeszcze niedostępny","Wesprzyj projekty","Jeśli podobają Ci się aplikacje, możesz wesprzeć ich rozwój wirtualną kawą.","Oficjalne pliki","Wersja","Pobrania","PWA (Progressive Web App) to aplikacja działająca bezpośrednio w przeglądarce na Androidzie, iPhonie, iPadzie i komputerze. Nie wymaga instalacji APK, a w obsługiwanych przeglądarkach można ją dodać do ekranu głównego."],
de:["Offizielle Apps und Downloads.","Anwendungen","Internetradio mit Senderlisten, Metadaten und Audioeinstellungen.","Vertrauenswürdige APKs über WLAN-ADB installieren, ohne Root oder PC. Android 11 oder neuer empfohlen.","Für Android herunterladen (APK)","PWA im Browser öffnen","Versionsverlauf","Öffentliche Freigabe steht aus","Noch nicht verfügbar","Projekte unterstützen","Unterstützen Sie die Entwicklung mit einem virtuellen Kaffee.","Offizielle Downloads","Version","Downloads","Eine PWA (Progressive Web App) läuft direkt im Browser auf Android, iPhone, iPad und Computern. Keine APK erforderlich; in unterstützten Browsern kann sie zum Startbildschirm hinzugefügt werden."],
fr:["Applications et téléchargements officiels.","Applications","Radio Internet avec listes de stations, métadonnées et réglages audio.","Installez des APK de confiance via ADB sans fil, sans root ni ordinateur. Android 11 ou ultérieur recommandé.","Télécharger pour Android (APK)","Ouvrir la PWA dans le navigateur","Historique","En attente de publication approuvée","Pas encore disponible","Soutenir les projets","Soutenez le développement avec un café virtuel.","Téléchargements officiels","Version","Téléchargements","Une PWA (Progressive Web App) fonctionne directement dans le navigateur sur Android, iPhone, iPad et ordinateur. Aucun APK nécessaire ; elle peut être ajoutée à l’écran d’accueil si le navigateur le permet."],
es:["Aplicaciones y descargas oficiales.","Aplicaciones","Radio por Internet con listas de emisoras, metadatos y ajustes de audio.","Instala APK de confianza mediante ADB inalámbrico, sin root ni ordenador. Se recomienda Android 11 o posterior.","Descargar para Android (APK)","Abrir PWA en el navegador","Historial de versiones","Pendiente de publicación aprobada","Aún no disponible","Apoya los proyectos","Apoya el desarrollo con un café virtual.","Descargas oficiales","Versión","Descargas","Una PWA (Progressive Web App) funciona directamente en el navegador en Android, iPhone, iPad y ordenador. No necesita APK y se puede añadir a la pantalla de inicio si el navegador lo permite."],
it:["App e download ufficiali.","Applicazioni","Radio Internet con elenchi di stazioni, metadati e controlli audio.","Installa APK attendibili tramite ADB wireless, senza root o computer. Consigliato Android 11 o successivo.","Scarica per Android (APK)","Apri PWA nel browser","Cronologia versioni","In attesa di pubblicazione approvata","Non ancora disponibile","Sostieni i progetti","Sostieni lo sviluppo con un caffè virtuale.","Download ufficiali","Versione","Download","Una PWA (Progressive Web App) funziona direttamente nel browser su Android, iPhone, iPad e computer. Non serve un APK; si può aggiungere alla schermata Home nei browser compatibili."],
pt:["Aplicações e transferências oficiais.","Aplicações","Rádio online com listas de estações, metadados e controlos de áudio.","Instale APK de confiança via ADB sem fios, sem root nem computador. Android 11 ou posterior recomendado.","Descarregar para Android (APK)","Abrir PWA no navegador","Histórico de versões","A aguardar publicação aprovada","Ainda não disponível","Apoie os projetos","Apoie o desenvolvimento com um café virtual.","Transferências oficiais","Versão","Transferências","Uma PWA (Progressive Web App) funciona diretamente no navegador em Android, iPhone, iPad e computadores. Não precisa de APK e pode ser adicionada ao ecrã principal nos navegadores compatíveis."],
cs:["Oficiální aplikace a soubory ke stažení.","Aplikace","Internetové rádio se seznamy stanic, metadaty a ovládáním zvuku.","Instalujte důvěryhodné APK přes bezdrátové ADB bez rootu či počítače. Doporučen Android 11 nebo novější.","Stáhnout pro Android (APK)","Otevřít PWA v prohlížeči","Historie verzí","Čeká na schválené vydání","Zatím nedostupné","Podpořte projekty","Podpořte vývoj virtuální kávou.","Oficiální soubory","Verze","Stažení","PWA (Progressive Web App) funguje přímo v prohlížeči na Androidu, iPhonu, iPadu a počítači. Nepotřebuje APK a v podporovaných prohlížečích ji lze přidat na plochu."],
sk:["Oficiálne aplikácie a súbory na stiahnutie.","Aplikácie","Internetové rádio so zoznamami staníc, metadátami a ovládaním zvuku.","Inštalujte dôveryhodné APK cez bezdrôtové ADB bez rootu či počítača. Odporúča sa Android 11 alebo novší.","Stiahnuť pre Android (APK)","Otvoriť PWA v prehliadači","História verzií","Čaká na schválené vydanie","Zatiaľ nedostupné","Podporte projekty","Podporte vývoj virtuálnou kávou.","Oficiálne súbory","Verzia","Stiahnutia","PWA (Progressive Web App) funguje priamo v prehliadači na Androide, iPhone, iPade a počítači. Nepotrebuje APK a v podporovaných prehliadačoch ju možno pridať na domovskú obrazovku."],
uk:["Офіційні застосунки та завантаження.","Застосунки","Інтернет-радіо зі списками станцій, метаданими та налаштуваннями звуку.","Встановлення надійних APK через бездротовий ADB, без root і комп’ютера. Рекомендовано Android 11 або новіший.","Завантажити для Android (APK)","Відкрити PWA у браузері","Історія версій","Очікує затвердженого випуску","Ще недоступно","Підтримайте проєкти","Підтримайте розробку віртуальною кавою.","Офіційні завантаження","Версія","Завантаження","PWA (Progressive Web App) працює безпосередньо в браузері на Android, iPhone, iPad і комп’ютерах. APK не потрібен; у сумісних браузерах її можна додати на головний екран."]};
const keys=["intro","apps","radio","installer","apk","pwa","history","pending","soon","support","supportdesc","releases","version","downloads","pwaHelp"];
const lang=(navigator.language||"en").toLowerCase().split("-")[0];
const locale=Object.hasOwn(words,lang)?lang:"en";
const t=Object.fromEntries(keys.map((k,i)=>[k,words[locale][i]]));
document.documentElement.lang=locale;
document.querySelectorAll("[data-i]").forEach(el=>{el.textContent=t[el.dataset.i]});
document.getElementById("year").textContent=new Date().getFullYear();
const api="https://api.github.com/repos/AMIGAnTOMEK/";
async function release(repo,assetName,tagPrefix){
 const res=await fetch(api+repo+"/releases?per_page=30",{headers:{Accept:"application/vnd.github+json"}});
 if(!res.ok)throw Error("Release API unavailable");
 const releases=await res.json();
 if(!Array.isArray(releases))return null;
 for(const r of releases){
  if(r.draft||r.prerelease||(tagPrefix&&!r.tag_name.startsWith(tagPrefix)))continue;
  const asset=r.assets.find(a=>a.name===assetName&&a.state==="uploaded");
  if(asset){
   const u=new URL(asset.browser_download_url);
   if(u.origin!=="https://github.com"||!u.pathname.startsWith("/AMIGAnTOMEK/"+repo+"/releases/download/"))continue;
   return {r,asset,url:u.href};
  }
 }
 return null;
}
function meta(el,entry,prefix){
 const date=new Date(entry.r.published_at);
 const version=entry.r.tag_name.replace(prefix||/^v/,"");
 const parts=[t.version+": "+version];
 if(!Number.isNaN(date.getTime()))parts.push(new Intl.DateTimeFormat(locale,{dateStyle:"medium"}).format(date));
 parts.push(t.downloads+": "+new Intl.NumberFormat(locale).format(entry.asset.download_count));
 el.textContent=parts.join(" · ");
}
release("AMIGAnRADIO-downloads","AMIGAnRADIO-latest.apk").then(e=>{if(e)meta(document.getElementById("radio-meta"),e)}).catch(()=>{});
release("AMIGAnTOMEK-downloads","Installer-AA.apk","installer-aa-").then(e=>{
 if(!e)return;
 meta(document.getElementById("installer-meta"),e,/^installer-aa-v?/);
 const buttons=document.getElementById("installer-actions");
 const a=document.createElement("a");a.className="button gold";a.textContent=t.apk;a.href=e.url;
 const b=document.createElement("a");b.className="plain";b.textContent=t.history;b.href="https://github.com/AMIGAnTOMEK/AMIGAnTOMEK-downloads/releases";
 buttons.replaceChildren(a,b);
}).catch(()=>{});

const motionLabels={en:["Play animation","Pause animation"],pl:["Włącz animację","Wstrzymaj animację"],de:["Animation starten","Animation anhalten"],fr:["Lancer l’animation","Mettre en pause"],es:["Activar animación","Pausar animación"],it:["Avvia animazione","Sospendi animazione"],pt:["Iniciar animação","Pausar animação"],cs:["Spustit animaci","Pozastavit animaci"],sk:["Spustiť animáciu","Pozastaviť animáciu"],uk:["Увімкнути анімацію","Призупинити анімацію"]};
const motionButton=document.getElementById("motion-toggle");
const stage=motionButton.closest(".stage");
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
let motionPlaying=!reduceMotion.matches;
function applyMotion(){
 stage.classList.toggle("motion-playing",motionPlaying);
 stage.classList.toggle("motion-paused",!motionPlaying);
 const label=motionLabels[locale][motionPlaying?1:0];
 motionButton.textContent=motionPlaying?"Ⅱ":"▶";
 motionButton.setAttribute("aria-label",label);
 motionButton.title=label;
}
motionButton.hidden=false;
applyMotion();
motionButton.addEventListener("click",()=>{motionPlaying=!motionPlaying;applyMotion();});
if(reduceMotion.addEventListener)reduceMotion.addEventListener("change",e=>{motionPlaying=!e.matches;applyMotion();});
