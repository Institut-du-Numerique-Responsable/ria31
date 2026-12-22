/** Numéro du site dans le Matomo de l'INR. Tant qu'il vaut `null`, le site n'envoie aucune mesure. */
export const SITE_MATOMO: number | null = null;

const COLLECTEUR = 'https://analytic.institutnr.org:8443/matomo.php';

/**
 * Un appel par page vue, sans cookie ni script Matomo (68 Ko).
 * Rien ne part si la personne refuse, si son navigateur demande à ne pas être suivi, ou hors du site public.
 * L'adresse est envoyée sans ses paramètres.
 */
export const scriptMesure = (site: number) => `(function(){
var n=navigator,l=location,refus;
try{refus=localStorage.getItem('ria-mesure')==='non'}catch(e){}
if(refus||n.doNotTrack==='1'||n.globalPrivacyControl||l.hostname!=='ref-ia.isit-europe.org')return;
addEventListener('DOMContentLoaded',function(){
var r='';try{r=document.referrer&&new URL(document.referrer);r=r?r.origin+r.pathname:''}catch(e){}
fetch('${COLLECTEUR}?'+new URLSearchParams({idsite:'${site}',rec:'1',apiv:'1',send_image:'0',cookie:'0',action_name:document.title,url:l.origin+l.pathname,urlref:r,rand:String(Math.random()).slice(2)}),{mode:'no-cors',credentials:'omit',keepalive:true}).catch(function(){});
});
})();`;
