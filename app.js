"use strict";
const words={
en:["Official applications and downloads.","Applications","Internet radio player with station playlists, metadata and audio controls.","Install trusted APKs using wireless ADB, without root or a computer. Android 11 or later recommended.","Download APK","Open PWA","Release history","Awaiting approved public release","Not yet available","Support the projects","If you enjoy the apps, you can support their development with a virtual coffee.","Official downloads","Version","Downloads"],
pl:["Oficjalne aplikacje i pliki do pobrania.","Aplikacje","Radio internetowe z playlistami stacji, metadanymi i ustawieniami dźwięku.","Instalacja zaufanych APK przez bezprzewodowe ADB, bez roota i komputera. Zalecany Android 11 lub nowszy.","Pobierz APK","Uruchom PWA","Historia wersji","Oczekuje na zatwierdzone wydanie publiczne","Jeszcze niedostępny","Wesprzyj projekty","Jeśli podobają Ci się aplikacje, możesz wesprzeć ich rozwój wirtualną kawą.","Oficjalne pliki","Wersja","Pobrania"],
de:["Offizielle Apps und Downloads.","Anwendungen","Internetradio mit Senderlisten, Metadaten und Audioeinstellungen.","Vertrauenswürdige APKs über WLAN-ADB installieren, ohne Root oder PC. Android 11 oder neuer empfohlen.","APK herunterladen","PWA öffnen","Versionsverlauf","Öffentliche Freigabe steht aus","Noch nicht verfügbar","Projekte unterstützen","Unterstützen Sie die Entwicklung mit einem virtuellen Kaffee.","Offizielle Downloads","Version","Downloads"],
fr:["Applications et téléchargements officiels.","Applications","Radio Internet avec listes de stations, métadonnées et réglages audio.","Installez des APK de confiance via ADB sans fil, sans root ni ordinateur. Android 11 ou ultérieur recommandé.","Télécharger APK","Ouvrir PWA","Historique","En attente de publication approuvée","Pas encore disponible","Soutenir les projets","Soutenez le développement avec un café virtuel.","Téléchargements officiels","Version","Téléchargements"],
es:["Aplicaciones y descargas oficiales.","Aplicaciones","Radio por Internet con listas de emisoras, metadatos y ajustes de audio.","Instala APK de confianza mediante ADB inalámbrico, sin root ni ordenador. Se recomienda Android 11 o posterior.","Descargar APK","Abrir PWA","Historial de versiones","Pendiente de publicación aprobada","Aún no disponible","Apoya los proyectos","Apoya el desarrollo con un café virtual.","Descargas oficiales","Versión","Descargas"],
it:["App e download ufficiali.","Applicazioni","Radio Internet con elenchi di stazioni, metadati e controlli audio.","Installa APK attendibili tramite ADB wireless, senza root o computer. Consigliato Android 11 o successivo.","Scarica APK","Apri PWA","Cronologia versioni","In attesa di pubblicazione approvata","Non ancora disponibile","Sostieni i progetti","Sostieni lo sviluppo con un caffè virtuale.","Download ufficiali","Versione","Download"],
pt:["Aplicações e transferências oficiais.","Aplicações","Rádio online com listas de estações, metadados e controlos de áudio.","Instale APK de confiança via ADB sem fios, sem root nem computador. Android 11 ou posterior recomendado.","Descarregar APK","Abrir PWA","Histórico de versões","A aguardar publicação aprovada","Ainda não disponível","Apoie os projetos","Apoie o desenvolvimento com um café virtual.","Transferências oficiais","Versão","Transferências"],
cs:["Oficiální aplikace a soubory ke stažení.","Aplikace","Internetové rádio se seznamy stanic, metadaty a ovládáním zvuku.","Instalujte důvěryhodné APK přes bezdrátové ADB bez rootu či počítače. Doporučen Android 11 nebo novější.","Stáhnout APK","Otevřít PWA","Historie verzí","Čeká na schválené vydání","Zatím nedostupné","Podpořte projekty","Podpořte vývoj virtuální kávou.","Oficiální soubory","Verze","Stažení"],
sk:["Oficiálne aplikácie a súbory na stiahnutie.","Aplikácie","Internetové rádio so zoznamami staníc, metadátami a ovládaním zvuku.","Inštalujte dôveryhodné APK cez bezdrôtové ADB bez rootu či počítača. Odporúča sa Android 11 alebo novší.","Stiahnuť APK","Otvoriť PWA","História verzií","Čaká na schválené vydanie","Zatiaľ nedostupné","Podporte projekty","Podporte vývoj virtuálnou kávou.","Oficiálne súbory","Verzia","Stiahnutia"],
uk:["Офіційні застосунки та завантаження.","Застосунки","Інтернет-радіо зі списками станцій, метаданими та налаштуваннями звуку.","Встановлення надійних APK через бездротовий ADB, без root і комп’ютера. Рекомендовано Android 11 або новіший.","Завантажити APK","Відкрити PWA","Історія версій","Очікує затвердженого випуску","Ще недоступно","Підтримайте проєкти","Підтримайте розробку віртуальною кавою.","Офіційні завантаження","Версія","Завантаження"]};
const keys=["intro","apps","radio","installer","apk","pwa","history","pending","soon","support","supportdesc","releases","version","downloads"];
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
