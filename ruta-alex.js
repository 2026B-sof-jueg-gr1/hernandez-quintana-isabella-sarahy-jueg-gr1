/* Ruta de Alex: melodrama, decisión y epílogo. Sin recursos externos. */
'use strict';
const HISTORIA_ALEX=[
  ['Cuando parecía una novela','Alex llegó como llegan los protagonistas: con una sonrisa peligrosa y un «avísame cuando llegues». Te guardaba el puesto, te prestaba su chaqueta y te miraba como si el mundo terminara en tus ojos. Tú pensaste: esta vez sí.'],
  ['La primera cuenta','La primera cita fue perfecta… hasta que llegó la cuenta. Alex se palpó los bolsillos: «Mi amor, dejé la billetera». Pagaste tú. Él te tomó la mano: «La próxima te trato como una reina». Ay, amiga. La próxima también pagaste tú.'],
  ['Te bajaba la luna. La cena, jamás.','Café, cine, taxi, cumpleaños: TODO salía de tu bolsillo. «El banco está caído». «Mañana me depositan». El man no era capaz de pagarte NADA. Ni una empanada. Pero para pedirte otra oportunidad sí tenía saldo.'],
  ['La reina y el patrocinado','Una noche te pidió dinero para llevarte a cenar. Sí: TU dinero, SU invitación. «No arruines lo nuestro por plata», dijo, mientras tú contabas monedas para volver a casa. No dolía la cuenta: dolía que tu esfuerzo nunca le importara.'],
  ['Esta noche se acaba el crédito','Cerraste la billetera. «No necesito que seas rico, Alex. Necesito que seas considerado». Él prometió cambiar por enésima vez. Sami, Paul y Ali te esperaban afuera. Ahora cruza los cinco jardines: al final, tú decides si cierras esta novela.']
];
function dibujarHistoriaAlex(s,paso=0){
  pausarParaRelato(s,'introAlex');
  const [titulo,relato]=HISTORIA_ALEX[paso];
  estadoMovil('Ruta de Alex · '+(paso+1)+' / '+HISTORIA_ALEX.length);
  const p=basePanel(s,titulo,relato);
  p.add(s.add.image(422,373,SpritesJuego.claveProta).setScale(1.2));
  p.add(s.add.image(538,373,'personaje_Alexander').setScale(1.2));
  p.add(s.add.text(480,425,'ALEX · '+(paso+1)+' / 5',{resolution:2,fontFamily:'Arial',fontSize:'13px',color:'#a53575'}).setOrigin(.5));
  boton(s,p,255,482,185,46,paso?'← ANTERIOR':'← PERSONAJES',()=>paso?dibujarHistoriaAlex(s,paso-1):dibujarEleccion(s),0x9f86cc);
  boton(s,p,615,482,350,46,paso===4?'EMPEZAR MI ESCAPADA →':'QUE SIGA EL DRAMA →',()=>paso===4?dibujarIntro(s,0):dibujarHistoriaAlex(s,paso+1));
}
function decisionAlex(s){
  pausarParaRelato(s,'decisionAlex');
  estadoMovil('El final de Alex · Tú tienes la última palabra');
  const p=basePanel(s,'LA ÚLTIMA PROMESA','Cinco jardines después, Alex te espera en la salida.\n«Ahora sí voy a cambiar, mi amor. Vuelve conmigo».\nTu celular vibra: todavía te debe lo de la última cena.\nEsta vez, la última palabra es tuya.');
  p.add(s.add.image(480,373,'personaje_Alexander').setScale(1.2));
  boton(s,p,304,474,320,58,'ABANDONAR A ALEX PARA SIEMPRE',()=>finalLibreAlex(s),0x66aa90);
  boton(s,p,659,474,320,58,'VOLVER CON ÉL · POSTGAME',()=>avisoPostgameAlex(s),0xa66c92);
}
function avisoPostgameAlex(s){
  pausarParaRelato(s,'avisoPostgame');
  const p=basePanel(s,'SEGUNDA OPORTUNIDAD… ¿O CONDENA?','POSTGAME: LA CUENTA NUNCA TERMINA\nTres rondas extra: 9 corazones por ronda, perseguidores\nmás rápidos y una lluvia de red flags. Tus amigas\nsolo pueden ofrecerte un último rescate.\nPuedes abandonar a Alex cuando termine cada ronda.');
  boton(s,p,300,478,305,54,'SÍ, VUELVO CON ÉL',()=>{
    postgameActivo=true;capitulo=6;comodas=[false,true,true];prepararEtapa(s);
  },0xa66c92);
  boton(s,p,650,478,305,54,'MEJOR ELIJO MI PAZ',()=>finalLibreAlex(s),0x66aa90);
}
function finalLibreAlex(s){
  postgameActivo=false;
  pausarParaRelato(s,'finalLibre');limpiarPanel();liberarEscenario();
  estadoMovil('Epílogo · Tu vida apenas comienza');
  const p=panel=s.add.container(0,0).setDepth(100),g=s.add.graphics();p.add(g);
  const caja=(x,y,w,h,c)=>{g.fillStyle(c);g.fillRect(x,y,w,h);};
  caja(0,0,960,600,0xffede5);g.fillStyle(0xffd990);g.fillCircle(778,121,70);
  for(let i=0;i<9;i++){
    const altura=80+(i%3)*35;
    caja(i*120,345-altura,96,altura, i%2?0xe5c6d4:0xd5c7df);
    for(let x=12;x<86;x+=24)for(let y=12;y<altura-8;y+=26)caja(i*120+x,345-altura+y,10,13,0xfff3d8);
  }
  caja(0,345,960,255,0xf9e1d2);caja(0,361,960,5,0xe6bea9);
  const t=(x,y,txt,size=22,color='#65344f')=>{const o=s.add.text(x,y,txt,{resolution:2,fontFamily:'Arial',fontSize:size+'px',color,align:'center',wordWrap:{width:820},lineSpacing:7}).setOrigin(.5);p.add(o);return o;};
  t(480,47,'MESES DESPUÉS · UNA VIDA QUE SÍ ES TUYA',15,'#a33168');
  const titulo=t(480,95,'Te elegiste. Y empezaste a florecer.',31);
  const relato=t(480,454,'Tu propio trabajo. Tus metas cumplidas. Tus cuentas en orden.\nCaminas hacia tu nueva oficina: hoy celebras tu primer gran ascenso.',20);
  const chica=s.add.image(155,322,SpritesJuego.claveProta).setScale(1.8);p.add(chica);
  // Maletín y paso animado: el éxito lo construyó ella, antes del encuentro.
  const maletin=s.add.rectangle(181,337,23,19,0x995d45).setStrokeStyle(2,0x623e37);p.add(maletin);
  const desconocido=crearDesconocidoAlex(s,780,322);p.add(desconocido);
  const nombre=t(780,231,'????',20,'#a33168');nombre.setAlpha(0);desconocido.setAlpha(0);
  const animaciones=[],temporizadores=[];
  animaciones.push(s.tweens.add({targets:chica,y:318,duration:180,yoyo:true,repeat:21}));
  animaciones.push(s.tweens.add({targets:chica,x:609,duration:7200,ease:'Linear'}));
  animaciones.push(s.tweens.add({targets:maletin,x:635,duration:7200,ease:'Linear'}));
  temporizadores.push(s.time.delayedCall(7600,()=>{
    if(!p.active)return;
    desconocido.setAlpha(1);nombre.setAlpha(1);
    titulo.setText('Y entonces… alguien se cruzó en tu camino.');
    relato.setText('????: «Se te cayó esto…»\nTe devuelve la credencial y sonríe. Es absurdamente guapo.');
  }));
  temporizadores.push(s.time.delayedCall(12000,()=>{
    if(!p.active)return;
    titulo.setText('Esta vez, no necesitas que nadie te salve.');
    nombre.setText('Gabriel');
    relato.setText('Gabriel: «¿Te gustaría celebrar con un café otro día?»\nEl viernes se encuentran. Cada quien invita una ronda y brindan por tu ascenso.');
    t(480,514,'Un nuevo comienzo. A tu ritmo. Sin deudas pendientes.',15,'#a33168');
  }));
  boton(s,p,480,562,265,42,'FIN · VOLVER AL MENÚ',()=>dibujarMenu(s),0xb86590);
  p.once('destroy',()=>{animaciones.forEach(a=>a.stop());temporizadores.forEach(e=>e.remove(false));});
}
function crearDesconocidoAlex(s,x,y){
  const key='personaje_desconocido';
  if(!s.textures.exists(key)){
    const g=s.make.graphics({x:0,y:0,add:false});
    const r=(a,b,w,h,c)=>{g.fillStyle(c);g.fillRect(a*2,b*2,w*2,h*2);};
    r(7,28,14,3,0xd4b5ac);r(8,20,5,10,0x36334b);r(15,20,5,10,0x36334b);
    r(7,29,6,2,0x272637);r(15,29,6,2,0x272637);
    r(6,13,16,10,0x6e8e91);r(9,13,10,10,0xfaf1df);
    r(6,14,4,9,0x46696f);r(18,14,4,9,0x46696f);
    r(7,21,2,4,0xe7b28d);r(19,21,2,4,0xe7b28d);
    r(12,11,5,4,0xd99777);r(9,4,11,9,0xf0c4a0);
    r(8,3,13,3,0x44303a);r(9,2,10,2,0x44303a);r(8,5,3,5,0x44303a);r(19,5,2,4,0x44303a);
    r(10,3,8,1,0x80534c);r(10,7,3,1,0x44303a);r(16,7,3,1,0x44303a);
    r(11,8,2,2,0x548d81);r(16,8,2,2,0x548d81);r(11,8,1,1,0xffffff);r(16,8,1,1,0xffffff);
    r(14,9,1,2,0xd99777);r(13,11,4,1,0xffffff);
    g.generateTexture(key,56,64);g.destroy();s.textures.get(key).setFilter(Phaser.Textures.FilterMode.NEAREST);
  }
  return s.add.image(x,y,key).setScale(1.8);
}
