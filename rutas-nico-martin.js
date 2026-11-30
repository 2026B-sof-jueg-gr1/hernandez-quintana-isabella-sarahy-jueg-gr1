'use strict';

const RUTAS = {
  'Nicolás': {
    nombre: 'Nico',
    escenas: [
      ['El chico de los audífonos', 'Nico te prestó un audífono en el bus. Al bajar te mandó la canción y dijo que la próxima vez escogerías tú. Durante una semana armaron una lista juntos.'],
      ['Viernes, tal vez', 'Reservaste la tarde para llevarlo a un concierto. A la hora de salir escribió: «Capaz llego». Terminaste cantando con Sami y Paul. Nico respondió a medianoche con un corazón.'],
      ['En privado sí', 'En la fiesta de la universidad te presentó como una amiga. Diez minutos después te escribió desde la otra esquina: «Qué linda, amor». Le pediste hablar en persona.'],
      ['Una respuesta a medias', 'Nico dijo que quería algo serio, pero que no sabía cuándo. Te pidió que le guardaras el domingo otra vez. Miraste el calendario: llevabas un mes reservando días que nunca llegaban.'],
      ['Tu domingo vuelve a ser tuyo', 'Le dijiste que ya tenías planes. Ali te esperaba en la salida y Nico fue tras de ti con una última promesa. Tienes cinco jardines por delante.']
    ],
    decision: ['EL ÚLTIMO «YA VOY»', 'Nico te alcanza junto al portón.\n«Dame tres citas para demostrarte que puedo estar presente».\nPor primera vez, puedes decidir sin quedarte esperando su mensaje.'],
    aviso: ['TRES CITAS PENDIENTES', 'Tres jardines extra. Necesitas ocho corazones por ronda.\nSus mensajes llegan en ráfagas y los perseguidores aceleran.\nTe queda un rescate. Puedes cerrar la historia entre rondas.'],
    postgame: 'Nico vuelve a decir «ya voy».',
    ronda: 'Te mandó otra canción. La conversación sigue pendiente.',
    cierre: 'Nico vuelve a cancelar. Esta vez, tu tarde sigue en pie.',
    corazones: 8,
    intervalo: 560,
    final: ['UNA CANCIÓN ENTERA', 'Semanas después, presentas tu primera lista en la radio universitaria. Mateo, que escucha el programa, te pregunta por la última canción. Conversan hasta que apagan las luces del estudio.', 'Mateo propone ir a una feria de discos el sábado. Te pregunta qué hora te queda bien y llega a tiempo. Tú escoges el primer disco. Él te cuenta por qué eligió el suyo.']
  },
  'Martín': {
    nombre: 'Martín',
    escenas: [
      ['Un casco de sobra', 'Una tarde de lluvia, Martín llegó con un casco extra. Te dejó elegir la ruta de vuelta y se quedó contigo hasta que abrió la panadería. Contigo siempre tenía una historia nueva.'],
      ['Una parada rara', 'En el siguiente paseo frenó frente a un puesto de comida, te ofreció una salchicha y, al despedirse, te mandó el número de cuenta para cobrártela. Te reíste hasta que viste que iba en serio.'],
      ['La foto en la pantalla', 'En la fiesta te mostró una foto besando a otra chica para ver si te ponías celosa. Cuando le dijiste que te incomodaba, respondió que era parte del chiste.'],
      ['La ruta de siempre', 'Al verte molesta, quiso llevarte a casa. Le pediste que esperara mientras avisabas a tus amistades. Arrancó para hacerte reír y juró que daba igual: él conocía un atajo.'],
      ['Hoy vas a pie', 'Le devolviste el casco y decidiste cruzar los jardines por tu cuenta. Quizá Martín te ofrezca ayuda en el camino. Esta vez, tú decides si te subes.']
    ],
    decision: ['EL ÚLTIMO ATAJO', 'Martín te espera con el casco extra.\n«Hagamos tres vueltas más, tú eliges el camino».\nTienes el portón abierto y a tus amistades del otro lado.'],
    aviso: ['TRES VUELTAS DE MÁS', 'Tres jardines extra. Necesitas nueve corazones por ronda.\nMartín vuelve a cruzarse contigo más a menudo.\nTe queda un rescate. Puedes bajarte entre rondas.'],
    postgame: 'La moto de Martín vuelve a cruzarse en tu camino.',
    ronda: 'En la siguiente esquina, Martín insiste con otro atajo.',
    cierre: 'Martín vuelve a improvisar. Tú ya sabes cómo quieres volver a casa.',
    corazones: 9,
    intervalo: 790,
    final: ['UN PASEO A TU RITMO', 'Meses después, terminas de arreglar tu bicicleta en un taller comunitario. Julián pregunta si puede pedalear contigo hasta el parque. Cuando cambias de idea y eliges ir por la ciclovía, acepta encantado.', 'En el parque comparten las mandarinas que cada uno llevó. Julián te pregunta si quieres volver el domingo. Dices que sí y eligen juntos dónde encontrarse.']
  }
};

function dibujarHistoriaRuta(s, paso=0){
  const ruta=RUTAS[citaElegida];
  const [titulo,texto]=ruta.escenas[paso];
  const ultima=paso===ruta.escenas.length-1;
  pausarParaRelato(s,'introRuta');
  estadoMovil('Ruta de '+ruta.nombre+' · '+(paso+1)+' / '+ruta.escenas.length);
  const p=basePanel(s,titulo,texto);
  p.add(s.add.image(422,373,SpritesJuego.claveProta).setScale(1.2));
  p.add(s.add.image(538,373,'personaje_'+citaElegida).setScale(1.2));
  boton(s,p,255,482,185,46,paso?'← ANTERIOR':'← PERSONAJES',()=>paso?dibujarHistoriaRuta(s,paso-1):dibujarEleccion(s),0x9f86cc);
  boton(s,p,615,482,350,46,ultima?'EMPEZAR MI ESCAPADA →':'QUE SIGA EL DRAMA →',()=>ultima?dibujarIntro(s,0):dibujarHistoriaRuta(s,paso+1));
}

function decisionRuta(s){
  const ruta=RUTAS[citaElegida];
  pausarParaRelato(s,'decisionRuta');
  estadoMovil('El final de '+ruta.nombre+' · Tú decides');
  const p=basePanel(s,...ruta.decision);
  p.add(s.add.image(480,373,'personaje_'+citaElegida).setScale(1.2));
  boton(s,p,303,474,320,58,'CERRAR ESTA HISTORIA',()=>finalLibreRuta(s),0x66aa90);
  boton(s,p,650,474,320,58,'DAR OTRA OPORTUNIDAD',()=>avisoPostgameRuta(s),0xa66c92);
}

function avisoPostgameRuta(s){
  pausarParaRelato(s,'avisoPostgame');
  const p=basePanel(s,...RUTAS[citaElegida].aviso);
  boton(s,p,300,478,305,54,'JUGAR LAS RONDAS EXTRA',()=>{
    postgameActivo=true;
    capitulo=6;
    comodas=[false,true,true];
    prepararEtapa(s);
  },0xa66c92);
  boton(s,p,650,478,305,54,'MEJOR ELIJO MI PAZ',()=>finalLibreRuta(s),0x66aa90);
}

function finalLibreRuta(s, paso=0){
  const [titulo,encuentro,desenlace]=RUTAS[citaElegida].final;
  postgameActivo=false;
  pausarParaRelato(s,'finalLibre');
  liberarEscenario();
  estadoMovil('Epílogo · '+titulo);
  const p=basePanel(s,titulo,paso?desenlace:encuentro);
  p.add(s.add.image(415,373,SpritesJuego.claveProta).setScale(1.3));
  p.add(crearDesconocidoAlex(s,545,373).setTint(citaElegida==='Martín'?0xd1f5c7:0xe7d5ff));
  boton(s,p,480,480,290,54,paso?'FIN · VOLVER AL MENÚ':'CONTINUAR →',()=>paso?dibujarMenu(s):finalLibreRuta(s,1),0x66aa90);
}

function epilogoRutaActual(s){
  if(citaElegida==='Alexander')finalLibreAlex(s);
  else finalLibreRuta(s);
}
