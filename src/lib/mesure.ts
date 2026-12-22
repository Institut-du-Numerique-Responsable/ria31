/** Numéro du site RIA31 dans le Matomo de l'INR. Avec `null`, le site n'envoie aucune mesure. */
export const SITE_MATOMO: number | null = 21;

const COLLECTEUR = 'https://analytic.institutnr.org:8443/matomo.php';

/**
 * Pages vues et usages, sans cookie ni script Matomo (68 Ko).
 * Rien ne part si la personne refuse, si son navigateur demande à ne pas être suivi, ou hors du site public.
 * Des paramètres de l'adresse, seuls ceux d'une campagne (mtm_, utm_) sont envoyés. Les mots recherchés ne le sont jamais.
 * Événements, nommés comme sur les autres sites de l'INR : Bouton, Lecture ; propres au RIA31 : Filtre, Recherche.
 */
export const scriptMesure = (site: number) => `(function(){
var n=navigator,l=location,d=document;
function refus(){try{return localStorage.getItem('ria-mesure')==='non'}catch(e){return false}}
if(refus()||n.doNotTrack==='1'||n.globalPrivacyControl||l.hostname!=='ref-ia.isit-europe.org')return;
var page=l.origin+l.pathname;
function envoyer(p){
if(refus())return;
fetch('${COLLECTEUR}?'+new URLSearchParams(Object.assign({idsite:'${site}',rec:'1',apiv:'1',send_image:'0',cookie:'0',url:page,rand:String(Math.random()).slice(2)},p)),{mode:'no-cors',credentials:'omit',keepalive:true}).catch(function(){});
}
function noter(c,a,v){envoyer({e_c:c,e_a:a,e_n:v})}
function filtre(i){noter('Filtre',i.name,i.value)}
addEventListener('DOMContentLoaded',function(){
var r='';try{r=d.referrer&&new URL(d.referrer);r=r?r.origin+r.pathname:''}catch(e){}
var k=new URLSearchParams();new URLSearchParams(l.search).forEach(function(v,c){if(/^(mtm|utm)_[a-z]+$/.test(c))k.append(c,v)});
var perdue=/\\/404\\/$/.test((d.querySelector('link[rel=canonical]')||{}).href||'');
envoyer({action_name:perdue?'404/URL = '+l.pathname+'/From = '+r:d.title,url:page+(k.size?'?'+k:''),urlref:r});
d.querySelectorAll('ria-liste input:checked').forEach(filtre);
d.addEventListener('change',function(e){if(e.target.checked&&e.target.closest('ria-liste'))filtre(e.target)});
d.addEventListener('click',function(e){
var a=e.target.closest('a[href],button.ria-bouton');if(!a)return;
var u=a.href?new URL(a.href):null,vers=u&&/^http/.test(u.protocol)?u.origin+u.pathname:'';
if(a.classList.contains('ria-bouton'))noter('Bouton',a.textContent.trim(),vers||page);
else if(vers&&a.closest('site-search'))noter('Recherche','Résultat ouvert',u.pathname);
else if(vers&&u.host!==l.host)envoyer({url:vers,link:vers});
});
var bas=d.querySelector('footer');
if(bas&&'IntersectionObserver' in window)setTimeout(function(){
new IntersectionObserver(function(x,o){if(x.some(function(y){return y.isIntersecting})){o.disconnect();noter('Lecture','Défilement','100 %')}}).observe(bas);
},15000);
});
})();`;
