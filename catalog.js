"use strict";
(()=>{
 const labels={
 pl:["Moje aplikacje.","Twoje pasje.","Zobacz aplikacje","Wszystkie","Auto","Muzyka","Nurkowanie"],
 en:["My apps.","Your passions.","Browse apps","All","Car","Music","Diving"],
 de:["Meine Apps.","Deine Hobbys.","Apps ansehen","Alle","Auto","Musik","Tauchen"],
 fr:["Mes applis.","Vos passions.","Voir les applis","Toutes","Auto","Musique","Plongée"],
 es:["Mis apps.","Tus pasiones.","Ver aplicaciones","Todas","Coche","Música","Buceo"],
 it:["Le mie app.","Le tue passioni.","Vedi le app","Tutte","Auto","Musica","Immersioni"],
 pt:["Meus apps.","Suas paixões.","Ver apps","Todos","Carro","Música","Mergulho"],
 cs:["Moje aplikace.","Vaše záliby.","Zobrazit aplikace","Vše","Auto","Hudba","Potápění"],
 sk:["Moje aplikácie.","Vaše záľuby.","Zobraziť aplikácie","Všetky","Auto","Hudba","Potápanie"],
 uk:["Мої застосунки.","Ваші захоплення.","До застосунків","Усі","Авто","Музика","Дайвінг"]
 };
 const lang=document.documentElement.lang;
 const copy=labels[lang]||labels.en;
 const documents={
  pl:["Polityka prywatności","Warunki korzystania"],
  en:["Privacy policy","Terms of use"],
  de:["Datenschutz","Nutzungsbedingungen"],
  fr:["Politique de confidentialité","Conditions d’utilisation"],
  es:["Política de privacidad","Términos de uso"],
  it:["Informativa sulla privacy","Condizioni d’uso"],
  pt:["Política de privacidade","Termos de uso"],
  cs:["Zásady ochrany osobních údajů","Podmínky používání"],
  sk:["Ochrana osobných údajov","Podmienky používania"],
  uk:["Політика конфіденційності","Умови використання"]
 };
 ["privacy","terms"].forEach((key,i)=>{
  const link=document.getElementById("aqlogbook-"+key);
  if(link)link.textContent=(documents[lang]||documents.en)[i];
 });
 ["line1","line2","browse"].forEach((id,i)=>document.getElementById(id).textContent=copy[i]);
 if(lang==="pl")document.querySelector(".hero p").textContent="Tworzę aplikacje na Androida i Android Auto. W trasie słuchaj radia i sprawdzaj stan DPF, a po nurkowaniu zapisz przebieg zanurzenia.";
 const filters=document.getElementById("filters");
 const cards=document.querySelectorAll(".card");
 function show(i){
  [...filters.children].forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
  cards.forEach(card=>card.hidden=i!==0&&!card.dataset.filter.includes(String(i)));
 }
 copy.slice(3).forEach((label,i)=>{
  const button=document.createElement("button");
  button.textContent=label;
  button.onclick=()=>show(i);
  filters.append(button);
 });
 function reveal(){
  const target=document.getElementById(location.hash.slice(1));
  if(target?.closest(".card[hidden]")){show(0);target.scrollIntoView();}
 }
 show(0);
 window.addEventListener("hashchange",reveal);
 reveal();
})();