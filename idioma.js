/* Escolhe o idioma pela configuração do aparelho (fuso horário e idioma).
   Não consulta IP nem chama servidor nenhum: nada sai do navegador. */
(()=>{'use strict';
const K='bd-idioma';
const ler=()=>{try{return localStorage.getItem(K)}catch(e){return null}};
const gravar=v=>{try{localStorage.setItem(K,v)}catch(e){}};
/* quem escolheu o idioma no menu não é mais redirecionado */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('.idioma a');if(a)gravar(a.getAttribute('hreflang')||'x')});
if(document.documentElement.lang!=='pt-BR'||ler()||/[?&]pt\b/.test(location.search))return;
if(navigator.webdriver||/bot|crawl|spider|slurp|lighthouse|headless|facebookexternalhit|preview/i.test(navigator.userAgent))return;
let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
if(!tz)return;
const BR=/^America\/(Sao_Paulo|Recife|Fortaleza|Bahia|Belem|Maceio|Araguaina|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Eirunepe|Santarem|Noronha)$/;
if(BR.test(tz))return;
const lg=((navigator.languages&&navigator.languages[0])||navigator.language||'').toLowerCase();
if(lg.startsWith('pt'))return;   /* brasileiro morando fora continua em português */
location.replace(lg.startsWith('es')?'es/':'en/');
})();
