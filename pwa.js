/* Installation et mises à jour PWA, sans service tiers. */
(function(){
"use strict";
let deferred=null,registration=null,offlineReady=false,reloadAfterUpdate=false;
const $=id=>document.getElementById(id);
const standalone=()=>window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const eligible=()=>location.protocol==="https:"||["localhost","127.0.0.1","[::1]"].includes(location.hostname);
function setStatus(text){const el=$("pwaOfflineStatus");if(el)el.textContent=text}
function refresh(){
 $("pwaInstall").hidden=standalone()||!eligible();
 $("pwaDialogInstall").hidden=!deferred||standalone();
 if(standalone())$("pwaInstallHelp").textContent="Merveilles est déjà ouverte comme application installée.";
 else if(!eligible())$("pwaInstallHelp").textContent="Pour installer Merveilles, publie le dossier sur GitHub Pages et ouvre l’adresse HTTPS dans Chrome.";
 else $("pwaInstallHelp").textContent="Dans Chrome, ouvre le menu ⋮ puis choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ». Si le bouton ci-dessous est proposé, utilise-le.";
}
async function promptInstall(){
 if(!deferred){refresh();return}
 const event=deferred;deferred=null;
 try{await event.prompt();await event.userChoice}catch(e){}
 refresh()
}
function showInstall(){
 refresh();if(!$("pwaDialog").open)$("pwaDialog").showModal();
}
window.MerveillesPWA={showInstall,get offlineReady(){return offlineReady}};
window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();deferred=event;refresh()});
window.addEventListener("appinstalled",()=>{deferred=null;refresh();$("pwaInstall").hidden=true;setStatus(offlineReady?"Application installée. Les fichiers sont prêts pour une utilisation hors connexion.":"Application installée. Attends la préparation des fichiers hors connexion.")});
$("pwaInstall").onclick=showInstall;
$("pwaDialogClose").onclick=()=>$("pwaDialog").close();
$("pwaDialogInstall").onclick=promptInstall;
refresh();
if(!eligible()||!("serviceWorker" in navigator)){setStatus("Installation hors connexion indisponible sur cette adresse. Utilise Chrome et GitHub Pages HTTPS.");return}
function offerUpdate(worker){if(!worker)return;$("pwaUpdate").hidden=false;$("pwaUpdateBtn").onclick=()=>{if(!confirm("Recharger maintenant ? Termine d’abord les appels ou messages en cours."))return;reloadAfterUpdate=true;worker.postMessage({type:"SKIP_WAITING"})}}
function workerState(reg){
 if(reg.waiting&&navigator.serviceWorker.controller)offerUpdate(reg.waiting);
 reg.addEventListener("updatefound",()=>{const worker=reg.installing;if(!worker)return;worker.addEventListener("statechange",()=>{if(worker.state==="installed"&&navigator.serviceWorker.controller)offerUpdate(reg.waiting||worker);if(worker.state==="redundant"&&!offlineReady)setStatus("Le téléchargement hors connexion a échoué. Actualise la page en étant connecté.")})});
}
navigator.serviceWorker.addEventListener("controllerchange",()=>{if(reloadAfterUpdate)location.reload()});
navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"}).then(reg=>{
 registration=reg;workerState(reg);
 return navigator.serviceWorker.ready;
}).then(()=>{offlineReady=true;setStatus("Prêt pour une utilisation hors connexion. Tu peux couper le Wi-Fi et recharger l’application.");if(navigator.onLine)registration?.update().catch(()=>{})}).catch(error=>{setStatus("Le mode hors connexion n’a pas pu être préparé. Actualise la page en étant connecté.");console.warn("PWA",error)});
window.addEventListener("online",()=>registration?.update().catch(()=>{}));
})();
