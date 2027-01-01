'use strict';
/* The install details in the head of an app (web manifest, icon and name on the home screen).
   A phone may read them before any script runs, so they are written in the file itself: the beta files have their own, and a promotion puts the live ones back. */
const APPS={'Korf Log':'korf-log','Korf Lab':'korf-lab'};
function inst(html,app,beta){
  const key=APPS[app],put=(re,to)=>{if((html.match(new RegExp(re,'g'))||[]).length!==1)throw new Error(app+': install tag not found once: '+re);html=html.replace(new RegExp(re),to);};
  put('<link rel="manifest" href="[^"]*" data-inst>','<link rel="manifest" href="'+key+(beta?'-beta':'')+'.webmanifest" data-inst>');
  put('<link rel="apple-touch-icon" href="[^"]*" data-inst>','<link rel="apple-touch-icon" href="icons/'+key+(beta?'-beta':'')+'-apple-180.png" data-inst>');
  put('<meta name="apple-mobile-web-app-title" content="[^"]*" data-inst>','<meta name="apple-mobile-web-app-title" content="'+app+(beta?' beta':'')+'" data-inst>');
  return html;
}
module.exports={APPS,inst};
