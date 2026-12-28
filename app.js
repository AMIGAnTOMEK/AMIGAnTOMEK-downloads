"use strict";
const words={
en:["Official applications and downloads.","Applications","Internet radio player with station playlists, metadata and audio controls.","Install and update Android Auto apps from outside Google Play. No root or computer required, using wireless ADB. Android 11+. Visibility in Android Auto depends on app compatibility and system restrictions.","Download for Android (APK)","Open PWA in browser","Release history","Awaiting approved public release","Not yet available","Support the projects","If you enjoy the apps, you can support their development with a virtual coffee.","Official downloads","Version","Downloads","PWA (Progressive Web App) runs directly in a web browser on Android, iPhone, iPad and computers. No APK is needed; you can also add it to your home screen where supported."],
pl:["Oficjalne aplikacje i pliki do pobrania.","Aplikacje","Radio internetowe z playlistami stacji, metadanymi i ustawieniami dźwięku.","Instalowanie i aktualizowanie aplikacji dla Android Auto spoza Google Play. Bez roota i komputera, przez bezprzewodowe ADB. Android 11+. Widoczność aplikacji w Android Auto zależy od jej zgodności i ograniczeń systemowych.","Pobierz na Androida (APK)","Otwórz w przeglądarce (PWA)","Historia wersji","Oczekuje na zatwierdzone wydanie publiczne","Jeszcze niedostępny","Wesprzyj projekty","Jeśli podobają Ci się aplikacje, możesz wesprzeć ich rozwój wirtualną kawą.","Oficjalne pliki","Wersja","Pobrania","PWA (Progressive Web App) to aplikacja działająca bezpośrednio w przeglądarce na Androidzie, iPhonie, iPadzie i komputerze. Nie wymaga instalacji APK, a w obsługiwanych przeglądarkach można ją dodać do ekranu głównego."],
de:["Offizielle Apps und Downloads.","Anwendungen","Internetradio mit Senderlisten, Metadaten und Audioeinstellungen.","Apps für Android Auto außerhalb von Google Play installieren und aktualisieren. Ohne Root oder PC, über WLAN-ADB. Android 11+. Die Sichtbarkeit in Android Auto hängt von der App-Kompatibilität und Systembeschränkungen ab.","Für Android herunterladen (APK)","PWA im Browser öffnen","Versionsverlauf","Öffentliche Freigabe steht aus","Noch nicht verfügbar","Projekte unterstützen","Unterstützen Sie die Entwicklung mit einem virtuellen Kaffee.","Offizielle Downloads","Version","Downloads","Eine PWA (Progressive Web App) läuft direkt im Browser auf Android, iPhone, iPad und Computern. Keine APK erforderlich; in unterstützten Browsern kann sie zum Startbildschirm hinzugefügt werden."],
fr:["Applications et téléchargements officiels.","Applications","Radio Internet avec listes de stations, métadonnées et réglages audio.","Installation et mise à jour des applications pour Android Auto hors Google Play. Sans root ni ordinateur, via ADB sans fil. Android 11+. Leur visibilité dans Android Auto dépend de leur compatibilité et des restrictions du système.","Télécharger pour Android (APK)","Ouvrir la PWA dans le navigateur","Historique","En attente de publication approuvée","Pas encore disponible","Soutenir les projets","Soutenez le développement avec un café virtuel.","Téléchargements officiels","Version","Téléchargements","Une PWA (Progressive Web App) fonctionne directement dans le navigateur sur Android, iPhone, iPad et ordinateur. Aucun APK nécessaire ; elle peut être ajoutée à l’écran d’accueil si le navigateur le permet."],
es:["Aplicaciones y descargas oficiales.","Aplicaciones","Radio por Internet con listas de emisoras, metadatos y ajustes de audio.","Instalación y actualización de aplicaciones para Android Auto fuera de Google Play. Sin root ni ordenador, mediante ADB inalámbrico. Android 11+. Su visibilidad en Android Auto depende de la compatibilidad y las restricciones del sistema.","Descargar para Android (APK)","Abrir PWA en el navegador","Historial de versiones","Pendiente de publicación aprobada","Aún no disponible","Apoya los proyectos","Apoya el desarrollo con un café virtual.","Descargas oficiales","Versión","Descargas","Una PWA (Progressive Web App) funciona directamente en el navegador en Android, iPhone, iPad y ordenador. No necesita APK y se puede añadir a la pantalla de inicio si el navegador lo permite."],
it:["App e download ufficiali.","Applicazioni","Radio Internet con elenchi di stazioni, metadati e controlli audio.","Installazione e aggiornamento di app per Android Auto al di fuori di Google Play. Senza root o computer, tramite ADB wireless. Android 11+. La visibilità in Android Auto dipende dalla compatibilità e dalle restrizioni di sistema.","Scarica per Android (APK)","Apri PWA nel browser","Cronologia versioni","In attesa di pubblicazione approvata","Non ancora disponibile","Sostieni i progetti","Sostieni lo sviluppo con un caffè virtuale.","Download ufficiali","Versione","Download","Una PWA (Progressive Web App) funziona direttamente nel browser su Android, iPhone, iPad e computer. Non serve un APK; si può aggiungere alla schermata Home nei browser compatibili."],
pt:["Aplicações e transferências oficiais.","Aplicações","Rádio online com listas de estações, metadados e controlos de áudio.","Instalação e atualização de aplicações para Android Auto fora do Google Play. Sem root nem computador, via ADB sem fios. Android 11+. A visibilidade no Android Auto depende da compatibilidade e das restrições do sistema.","Descarregar para Android (APK)","Abrir PWA no navegador","Histórico de versões","A aguardar publicação aprovada","Ainda não disponível","Apoie os projetos","Apoie o desenvolvimento com um café virtual.","Transferências oficiais","Versão","Transferências","Uma PWA (Progressive Web App) funciona diretamente no navegador em Android, iPhone, iPad e computadores. Não precisa de APK e pode ser adicionada ao ecrã principal nos navegadores compatíveis."],
cs:["Oficiální aplikace a soubory ke stažení.","Aplikace","Internetové rádio se seznamy stanic, metadaty a ovládáním zvuku.","Instalace a aktualizace aplikací pro Android Auto mimo Google Play. Bez rootu a počítače, přes bezdrátové ADB. Android 11+. Viditelnost v Android Auto závisí na kompatibilitě aplikace a omezeních systému.","Stáhnout pro Android (APK)","Otevřít PWA v prohlížeči","Historie verzí","Čeká na schválené vydání","Zatím nedostupné","Podpořte projekty","Podpořte vývoj virtuální kávou.","Oficiální soubory","Verze","Stažení","PWA (Progressive Web App) funguje přímo v prohlížeči na Androidu, iPhonu, iPadu a počítači. Nepotřebuje APK a v podporovaných prohlížečích ji lze přidat na plochu."],
sk:["Oficiálne aplikácie a súbory na stiahnutie.","Aplikácie","Internetové rádio so zoznamami staníc, metadátami a ovládaním zvuku.","Inštalácia a aktualizácia aplikácií pre Android Auto mimo Google Play. Bez rootu a počítača, cez bezdrôtové ADB. Android 11+. Viditeľnosť v Android Auto závisí od kompatibility aplikácie a obmedzení systému.","Stiahnuť pre Android (APK)","Otvoriť PWA v prehliadači","História verzií","Čaká na schválené vydanie","Zatiaľ nedostupné","Podporte projekty","Podporte vývoj virtuálnou kávou.","Oficiálne súbory","Verzia","Stiahnutia","PWA (Progressive Web App) funguje priamo v prehliadači na Androide, iPhone, iPade a počítači. Nepotrebuje APK a v podporovaných prehliadačoch ju možno pridať na domovskú obrazovku."],
uk:["Офіційні застосунки та завантаження.","Застосунки","Інтернет-радіо зі списками станцій, метаданими та налаштуваннями звуку.","Встановлення й оновлення застосунків для Android Auto поза Google Play. Без root і комп’ютера, через бездротовий ADB. Android 11+. Видимість в Android Auto залежить від сумісності застосунку й обмежень системи.","Завантажити для Android (APK)","Відкрити PWA у браузері","Історія версій","Очікує затвердженого випуску","Ще недоступно","Підтримайте проєкти","Підтримайте розробку віртуальною кавою.","Офіційні завантаження","Версія","Завантаження","PWA (Progressive Web App) працює безпосередньо в браузері на Android, iPhone, iPad і комп’ютерах. APK не потрібен; у сумісних браузерах її можна додати на головний екран."]};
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
 const version=entry.displayVersion||entry.r.tag_name.replace(prefix||/^v/,"");
 const parts=[t.version+": "+version];
 if(!Number.isNaN(date.getTime()))parts.push(new Intl.DateTimeFormat(locale,{dateStyle:"medium"}).format(date));
 parts.push(t.downloads+": "+new Intl.NumberFormat(locale).format(entry.asset.download_count));
 el.textContent=parts.join(" · ");
}
// Android and Windows releases share a repository; select the highest stable Android build.
async function radioRelease(){
 const repo="AMIGAnRADIO-downloads", name="AMIGAnRADIO-latest.apk";
 const res=await fetch(api+repo+"/releases?per_page=100",{headers:{Accept:"application/vnd.github+json"},cache:"no-store"});
 if(!res.ok)throw Error("Radio release API unavailable");
 const releases=await res.json();
 if(!Array.isArray(releases))return null;
 let best=null;
 for(const r of releases){
  const m=/^v\d+\.\d+\.\d+-(\d+)$/.exec(r.tag_name);
  if(r.draft!==false||r.prerelease!==false||!m||!Array.isArray(r.assets))continue;
  const build=Number(m[1]);
  if(!Number.isSafeInteger(build)||build<164||(best&&build<=best.build))continue;
  const url="https://github.com/AMIGAnTOMEK/"+repo+"/releases/download/"+r.tag_name+"/"+name;
  const asset=r.assets.find(a=>a.name===name&&a.state==="uploaded"&&a.browser_download_url===url&&a.size>0);
  if(asset)best={r,asset,url,build};
 }
 return best;
}
radioRelease().then(e=>{
 if(!e)return;
 document.getElementById("radio-apk").href=e.url;
 // Keep selecting by the technical build; reset only the visible radio version.
 const match=/^v(2\.\d+\.\d+)-(\d+)$/.exec(e.r.tag_name);
 if(match&&e.build>205){
  const version=match[1]==="2.0.0"?"2.0":match[1];
  e.displayVersion=version+" ("+ (e.build-205) +")";
 }
 meta(document.getElementById("radio-meta"),e);
}).catch(()=>{});
release("AMIGAnTOMEK-downloads","Installer-AA.apk","installer-aa-").then(e=>{
 if(!e)return;
 meta(document.getElementById("installer-meta"),e,/^installer-aa-v?/);
 const buttons=document.getElementById("installer-actions");
 const a=document.createElement("a");a.className="button gold";a.textContent=t.apk;a.href=e.url;
 buttons.replaceChildren(a);
}).catch(()=>{});

const rnmaDescriptions={
 "en": "DPF monitoring app developed for diesel vehicles from Renault, Dacia, Nissan, Mitsubishi and selected Mercedes-Benz models. Live monitoring for supported ECUs; community testing for others.",
 "pl": "Aplikacja do monitorowania DPF rozwijana dla samochodów Renault, Dacia, Nissan, Mitsubishi i wybranych modeli Mercedes-Benz z silnikami Diesla. Monitoring dla obsługiwanych sterowników, dla pozostałych tryb testowy.",
 "de": "App zur DPF-Überwachung für Dieselfahrzeuge von Renault, Dacia, Nissan, Mitsubishi und ausgewählte Mercedes-Benz-Modelle. Live-Überwachung für unterstützte Steuergeräte, Community-Test für andere.",
 "fr": "Application de surveillance du FAP développée pour les véhicules diesel Renault, Dacia, Nissan, Mitsubishi et certains modèles Mercedes-Benz. Suivi en direct pour les calculateurs compatibles ; test communautaire pour les autres.",
 "es": "Aplicación de monitorización del DPF desarrollada para vehículos diésel de Renault, Dacia, Nissan, Mitsubishi y determinados modelos de Mercedes-Benz. Monitorización en tiempo real para centralitas compatibles y pruebas comunitarias para las demás.",
 "it": "App di monitoraggio DPF sviluppata per veicoli diesel Renault, Dacia, Nissan, Mitsubishi e alcuni modelli Mercedes-Benz. Monitoraggio in tempo reale per le centraline compatibili e test della comunità per le altre.",
 "pt": "Aplicação de monitorização do DPF desenvolvida para veículos diesel da Renault, Dacia, Nissan, Mitsubishi e alguns modelos Mercedes-Benz. Monitorização em tempo real para unidades de controlo compatíveis e testes comunitários para as restantes.",
 "cs": "Aplikace pro sledování DPF vyvíjená pro dieselové vozy Renault, Dacia, Nissan, Mitsubishi a vybrané modely Mercedes-Benz. Sledování v reálném čase pro podporované řídicí jednotky, pro ostatní komunitní testování.",
 "sk": "Aplikácia na monitorovanie DPF vyvíjaná pre dieselové vozidlá Renault, Dacia, Nissan, Mitsubishi a vybrané modely Mercedes-Benz. Monitorovanie v reálnom čase pre podporované riadiace jednotky, pre ostatné komunitné testovanie.",
 "uk": "Застосунок для моніторингу DPF, розроблений для дизельних автомобілів Renault, Dacia, Nissan, Mitsubishi та окремих моделей Mercedes-Benz. Моніторинг у реальному часі для підтримуваних блоків керування, для інших — тестування спільнотою."
};
document.getElementById("rnma-description").textContent=rnmaDescriptions[locale]||rnmaDescriptions.en;
const rnmaInstallerHelp={
  "en": "For Android Auto banners, install and update DPF Insight using Android Auto Installer. Do not uninstall the existing app.",
  "pl": "Aby korzystać z banerów Android Auto, instaluj i aktualizuj DPF Insight przez Android Auto Installer. Nie odinstalowuj dotychczasowej aplikacji.",
  "de": "Für Android-Auto-Banner DPF Insight mit Android Auto Installer installieren und aktualisieren. Die vorhandene App nicht deinstallieren.",
  "fr": "Pour les notifications Android Auto, installez et mettez à jour DPF Insight avec Android Auto Installer. Ne désinstallez pas l’application existante.",
  "es": "Para recibir avisos en Android Auto, instala y actualiza DPF Insight con Android Auto Installer. No desinstales la aplicación existente.",
  "it": "Per gli avvisi di Android Auto, installa e aggiorna DPF Insight con Android Auto Installer. Non disinstallare l’app esistente.",
  "pt": "Para receber avisos no Android Auto, instale e atualize o DPF Insight com Android Auto Installer. Não desinstale a aplicação existente.",
  "cs": "Pro oznámení v Android Auto instalujte a aktualizujte DPF Insight pomocí Android Auto Installer. Stávající aplikaci neodinstalovávejte.",
  "sk": "Pre upozornenia v Android Auto inštalujte a aktualizujte DPF Insight pomocou Android Auto Installer. Existujúcu aplikáciu neodinštalujte.",
  "uk": "Для сповіщень Android Auto встановлюйте й оновлюйте DPF Insight через Android Auto Installer. Не видаляйте наявний застосунок."
};
const rnmaHelp=document.getElementById("rnma-installer-help");
if(rnmaHelp)rnmaHelp.textContent=rnmaInstallerHelp[locale]||rnmaInstallerHelp.en;
async function rnmaRelease(){
 const res=await fetch(api+"AMIGAnTOMEK-downloads/releases?per_page=100",{headers:{Accept:"application/vnd.github+json"}});
 if(!res.ok)throw Error("Release API unavailable");
 const releases=await res.json();
 if(!Array.isArray(releases))return null;
 let best=null;
 for(const r of releases){
  const match=/^amigandpf-v([0-9]+\.[0-9]+\.[0-9]+)-([1-9][0-9]{0,8})$/.exec(r.tag_name);
  if(r.draft!==false||r.prerelease!==false||!match||!Array.isArray(r.assets))continue;
  const expected="https://github.com/AMIGAnTOMEK/AMIGAnTOMEK-downloads/releases/download/"+r.tag_name+"/AMIGAnDPF.apk";
  const asset=r.assets.find(a=>a.name==="AMIGAnDPF.apk"&&a.state==="uploaded"&&a.browser_download_url===expected);
  if(asset&&(!best||Number(match[2])>best.build))best={r,asset,url:expected,build:Number(match[2])};
 }
 return best;
}
rnmaRelease().then(e=>{
 if(!e)return;
 meta(document.getElementById("rnma-meta"),e,/^amigandpf-v/);
 const a=document.createElement("a");a.className="button gold";a.textContent=t.apk;a.href=e.url;
 document.getElementById("rnma-actions").replaceChildren(a);
}).catch(()=>{});

const aqlogbookDescriptions={
 "en": [
  "Advanced dive logbook with Aqualung i330R Bluetooth support, interactive dive profiles, statistics, maps, equipment catalog, multimedia and support for popular data formats:",
  "Import: Subsurface (SSRF/XML), UDDF, UDCF.",
  "Export: Subsurface (SSRF/XML), UDDF, CSV, PDF.",
  "Backups: ZIP archives with data restoration.",
  "Sharing: graphical dive cards in PNG format.",
  "Your underwater memories always at hand."
 ],
 "pl": [
  "Zaawansowany dziennik nurkowy z obsługą Bluetooth Aqualung i330R, interaktywnymi profilami nurkowań, statystykami, mapami, katalogiem wyposażenia, multimediami oraz obsługą popularnych formatów danych:",
  "Import: Subsurface (SSRF/XML), UDDF, UDCF.",
  "Eksport: Subsurface (SSRF/XML), UDDF, CSV, PDF.",
  "Kopie bezpieczeństwa: archiwa ZIP z możliwością przywracania danych.",
  "Udostępnianie: graficzne karty nurkowań w formacie PNG.",
  "Twoje podwodne wspomnienia zawsze pod ręką."
 ],
 "de": [
  "Erweitertes Tauchlogbuch mit Bluetooth-Unterstützung für Aqualung i330R, interaktiven Tauchprofilen, Statistiken, Karten, Ausrüstungskatalog, Multimedia und Unterstützung gängiger Datenformate:",
  "Import: Subsurface (SSRF/XML), UDDF, UDCF.",
  "Export: Subsurface (SSRF/XML), UDDF, CSV, PDF.",
  "Datensicherung: ZIP-Archive mit Wiederherstellung.",
  "Teilen: grafische Tauchgangskarten im PNG-Format.",
  "Deine Unterwassererinnerungen immer griffbereit."
 ],
 "fr": [
  "Carnet de plongée avancé avec prise en charge Bluetooth de l’Aqualung i330R, profils de plongée interactifs, statistiques, cartes, catalogue de matériel, multimédia et prise en charge des formats de données courants :",
  "Importation : Subsurface (SSRF/XML), UDDF, UDCF.",
  "Exportation : Subsurface (SSRF/XML), UDDF, CSV, PDF.",
  "Sauvegardes : archives ZIP avec restauration des données.",
  "Partage : fiches de plongée graphiques au format PNG.",
  "Vos souvenirs sous-marins toujours à portée de main."
 ],
 "es": [
  "Diario de buceo avanzado con compatibilidad Bluetooth con Aqualung i330R, perfiles de inmersión interactivos, estadísticas, mapas, catálogo de equipo, contenido multimedia y compatibilidad con formatos de datos populares:",
  "Importación: Subsurface (SSRF/XML), UDDF, UDCF.",
  "Exportación: Subsurface (SSRF/XML), UDDF, CSV, PDF.",
  "Copias de seguridad: archivos ZIP con restauración de datos.",
  "Compartir: fichas gráficas de inmersiones en formato PNG.",
  "Tus recuerdos submarinos siempre a mano."
 ],
 "it": [
  "Diario di immersione avanzato con supporto Bluetooth per Aqualung i330R, profili di immersione interattivi, statistiche, mappe, catalogo dell’attrezzatura, contenuti multimediali e supporto dei formati di dati più diffusi:",
  "Importazione: Subsurface (SSRF/XML), UDDF, UDCF.",
  "Esportazione: Subsurface (SSRF/XML), UDDF, CSV, PDF.",
  "Backup: archivi ZIP con ripristino dei dati.",
  "Condivisione: schede grafiche delle immersioni in formato PNG.",
  "I tuoi ricordi subacquei sempre a portata di mano."
 ],
 "pt": [
  "Diário de mergulho avançado com suporte Bluetooth para Aqualung i330R, perfis de mergulho interativos, estatísticas, mapas, catálogo de equipamento, multimédia e suporte para formatos de dados populares:",
  "Importação: Subsurface (SSRF/XML), UDDF, UDCF.",
  "Exportação: Subsurface (SSRF/XML), UDDF, CSV, PDF.",
  "Cópias de segurança: arquivos ZIP com restauro de dados.",
  "Partilha: fichas gráficas de mergulho em formato PNG.",
  "As tuas memórias subaquáticas sempre à mão."
 ],
 "cs": [
  "Pokročilý potápěčský deník s podporou Bluetooth pro Aqualung i330R, interaktivními profily ponorů, statistikami, mapami, katalogem vybavení, multimédii a podporou běžných datových formátů:",
  "Import: Subsurface (SSRF/XML), UDDF, UDCF.",
  "Export: Subsurface (SSRF/XML), UDDF, CSV, PDF.",
  "Zálohy: archivy ZIP s možností obnovení dat.",
  "Sdílení: grafické karty ponorů ve formátu PNG.",
  "Tvé vzpomínky pod vodou vždy po ruce."
 ],
 "sk": [
  "Pokročilý potápačský denník s podporou Bluetooth pre Aqualung i330R, interaktívnymi profilmi ponorov, štatistikami, mapami, katalógom výstroja, multimédiami a podporou bežných dátových formátov:",
  "Import: Subsurface (SSRF/XML), UDDF, UDCF.",
  "Export: Subsurface (SSRF/XML), UDDF, CSV, PDF.",
  "Zálohy: archívy ZIP s možnosťou obnovy údajov.",
  "Zdieľanie: grafické karty ponorov vo formáte PNG.",
  "Tvoje podvodné spomienky vždy poruke."
 ],
 "uk": [
  "Розширений журнал занурень із підтримкою Bluetooth для Aqualung i330R, інтерактивними профілями занурень, статистикою, картами, каталогом спорядження, мультимедіа та підтримкою популярних форматів даних:",
  "Імпорт: Subsurface (SSRF/XML), UDDF, UDCF.",
  "Експорт: Subsurface (SSRF/XML), UDDF, CSV, PDF.",
  "Резервні копії: ZIP-архіви з можливістю відновлення даних.",
  "Поширення: графічні картки занурень у форматі PNG.",
  "Твої підводні спогади завжди під рукою."
 ]
};

const aqlogbookFields=["description","import","export","backup","share","tagline"];
aqlogbookFields.forEach((key,i)=>{
 const el=document.getElementById("aqlogbook-"+key);
 if(el)el.textContent=(aqlogbookDescriptions[locale]||aqlogbookDescriptions.en)[i];
});
async function aqlogbookRelease(){
 const res=await fetch(api+"AMIGAnTOMEK-downloads/releases?per_page=100",{headers:{Accept:"application/vnd.github+json"},cache:"no-store"});
 if(!res.ok)throw Error("AqLogbook release API unavailable");
 const releases=await res.json();
 if(!Array.isArray(releases))return null;
 let best=null;
 for(const r of releases){
  const m=/^aqlogbook-v(\d+\.\d+\.\d+)-([1-9]\d{0,8})$/.exec(r.tag_name);
  if(r.draft!==false||r.prerelease!==false||!m||!Array.isArray(r.assets))continue;
  const build=Number(m[2]);
  if(build<11||(best&&build<=best.build))continue;
  const url="https://github.com/AMIGAnTOMEK/AMIGAnTOMEK-downloads/releases/download/"+r.tag_name+"/AqLogbook.apk";
  const asset=r.assets.find(a=>a.name==="AqLogbook.apk"&&a.state==="uploaded"&&a.browser_download_url===url&&a.size>0);
  if(asset)best={r,asset,url,build,displayVersion:m[1]+" ("+build+")"};
 }
 return best;
}
aqlogbookRelease().then(e=>{
 if(!e)return;
 const m=document.getElementById("aqlogbook-meta"),buttons=document.getElementById("aqlogbook-actions");
 if(!m||!buttons)return;
 meta(m,e,/^aqlogbook-v/);
 const a=document.createElement("a");a.className="button gold";a.textContent=t.apk;a.href=e.url;
 buttons.replaceChildren(a);
}).catch(()=>{});
