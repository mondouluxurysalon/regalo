/* Precios de la reserva en línea y de las llaves, revisados el 24-dic-2026. Si cambia un precio, se cambia aquí. */
const ESTUDIOS=1500, MIN_ESTUDIOS=1500, MIN_LLAVE=2500, VIGENCIA=6;
const CATALOGO=[
{g:"Experiencias",i:[
 {id:"estudios",n:"Estudios de rostro y color",p:1500,min:60,d:"Descubre el corte, los tonos y los colores que hacen brillar su rostro. Gratis con cualquier servicio desde $1,500."},
 {id:"ritual",n:"Le Rituel Célébration",p:1900,min:90,top:1,d:"Un tratamiento elegido para su cabello, con todos los mimos Mondou."},
 {id:"blowdry",n:"Blow dry, planchado u ondas",p:650,min:60,d:"Para salir lista a celebrar."}]},
{g:"Tratamientos",i:[
 {id:"fusio",n:"Fusio-Dose",p:2200,min:60,d:"Hecho a su medida, con resultado inmediato."},
 {id:"gloss",n:"Color Gloss",p:2800,min:60,d:"Devuelve brillo y reflejo a su color."},
 {id:"blond",n:"Blond Absolu",p:3800,min:60,d:"Para rubias que quieren luz y suavidad."},
 {id:"nutritive",n:"Nutritive",p:4200,min:60,d:"Nutrición profunda para cabello seco."},
 {id:"premiere",n:"Première",p:4900,min:60,d:"Repara el cabello después del color."},
 {id:"brazilian",n:"Brazilian Blowout",p:5900,min:180,d:"Meses de cabello suave y sin frizz."}]},
{g:"Corte y color",i:[
 {id:"corte",n:"Corte de mujer",p:1100,min:60,d:"Pensado para la forma de su rostro."},
 {id:"corteh",n:"Corte de hombre",p:720,min:60,d:"Corte y estilo, a su medida."},
 {id:"bano",n:"Baño de color",p:1850,min:60,d:"Renueva su tono y su brillo."},
 {id:"balayage",n:"Diseño de color balayage",p:5500,min:180,d:"Luz natural, diseñada para su rostro."},
 {id:"global",n:"Diseño de color global",p:7500,min:240,d:"Un cambio de look completo."}]}];
const SERV=Object.fromEntries(CATALOGO.flatMap(c=>c.i).map(s=>[s.id,s]));
const LLAVES=[
{id:"Bronce",p:5000,v:"3 meses",c:[[1,"Detox de bienvenida"],[1,"Experiencia Mondou"],[1,"Tratamiento personalizado"]]},
{id:"Silver",p:10000,v:"6 meses",c:[[1,"Detox de bienvenida"],[2,"Experiencia Mondou"],[1,"Planchado o moldeado"],[1,"Fusio-Dose"],[1,"Tratamiento de hidratación"]]},
{id:"Gold",p:15000,v:"1 año",c:[[1,"Detox de bienvenida"],[3,"Experiencia Mondou"],[3,"Planchado o moldeado"],[1,"Fusio-Dose"],[1,"Paquete de color Senior"],[2,"Tratamiento de nutrición"],[2,"Tratamiento de hidratación"]]},
{id:"Black",p:25000,v:"2 años",c:[[1,"Detox de bienvenida"],[1,"Paquete de color Master"],[3,"Tratamiento de nutrición"],[3,"Tratamiento de hidratación"],[1,"Experiencia de cumpleaños"],[5,"Tarjeta de regalo"]]},
{id:"Adamantium",p:50000,v:"3 años",c:[[1,"Detox de bienvenida"],[1,"Diseño de color Emporio"],[1,"Fusio-Dose"],[3,"Tratamiento de nutrición"],[3,"Tratamiento de hidratación"],[1,"Experiencia de cumpleaños"]]},
{id:"Unlimited",p:100000,v:"3 años",c:[[5,"Tratamiento de regalo"],[2,"Tratamiento de hidratación"],[2,"Tratamiento de nutrición"],[1,"Diseño de color"],[1,"Experiencia de cumpleaños"],[1,"Brazilian Blowout"]]}];
/* Qué combina con cada cosa */
const PAREJA={corte:["bano","fusio"],bano:["gloss","corte"],balayage:["blond","corte"],global:["premiere","corte"],fusio:["blowdry","corte"],gloss:["blowdry","corte"],blond:["blowdry","corte"],nutritive:["blowdry","corte"],premiere:["blowdry","corte"],brazilian:["corte"],ritual:["blowdry","corte"],blowdry:["ritual"]};
const RAZON={blowdry:"Para que salga lista a celebrar.",corte:"Un corte pensado para la forma de su rostro.",bano:"Un color con brillo para su corte nuevo.",fusio:"Suavidad que se siente desde el primer día.",gloss:"El toque de brillo que enamora.",blond:"Cuida la luz de su balayage.",premiere:"Repara su cabello después del cambio.",ritual:"El complemento para que se sienta reina por un día."};
const SUC=[{id:"sanpedro",n:"San Pedro Garza García",wa:"812 944 2008"},{id:"colima",n:"Colima",wa:"312 210 0342"},{id:"manzanillo",n:"Manzanillo",wa:"312 233 7969"}];
/* Motivo y nota sugerida */
const MOTIVOS={
"Cumpleaños":"Feliz cumpleaños, mi amor. Todos los días cuidas de nosotros. Hoy te toca a ti: cierra los ojos, descansa y déjate consentir.",
"Aniversario":"Gracias por cada año a tu lado. Este día es para ti, para que te veas como yo te veo siempre: hermosa.",
"Mamá":"Mamá, toda la vida me has cuidado. Hoy quiero que alguien te cuide a ti. Te amo.",
"Gracias":"Gracias por todo lo que haces. Quería regalarte algo que pudieras sentir.",
"Porque sí":"No es tu cumpleaños ni nuestro aniversario. Es solo que te quiero, y quería verte sonreír."};
