import admin from "firebase-admin";
import webpush from "web-push";
import {calcular} from "./calc.mjs";

const TZ="America/Santiago";
const SLOTS=[{id:"manana",h:7,m:30},{id:"tarde",h:17,m:0},{id:"noche",h:20,m:0}]; // hora de Chile
const VENTANA=55; // minutos después de la hora en que todavía se envía (GitHub a veces se atrasa)

const f=new Intl.DateTimeFormat("en-CA",{timeZone:TZ,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})
  .formatToParts(new Date()).reduce((o,p)=>(o[p.type]=p.value,o),{});
const hoy=`${f.year}-${f.month}-${f.day}`,min=(+f.hour)*60+(+f.minute);

const forzado=(process.env.SLOT||"").trim();
const slot=forzado?SLOTS.find(s=>s.id===forzado):SLOTS.find(s=>min-(s.h*60+s.m)>=0&&min-(s.h*60+s.m)<VENTANA);
if(!slot){console.log(`Hora Chile ${hoy} ${f.hour}:${f.minute}: no toca ningún aviso.`);process.exit(0)}

admin.initializeApp({credential:admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT))});
const db=admin.firestore();
webpush.setVapidDetails(process.env.VAPID_SUBJECT,process.env.VAPID_PUBLIC,process.env.VAPID_PRIVATE);

if(!forzado){ // evita duplicados si corren dos disparadores (cambio de horario)
  try{await db.collection("avisos").doc(`${hoy}_${slot.id}`).create({ts:admin.firestore.FieldValue.serverTimestamp()})}
  catch(e){console.log("Este aviso ya se envió hoy.");process.exit(0)}
}

const lee=async(c,q)=>(await (q?q(db.collection(c)):db.collection(c)).get()).docs.map(d=>({id:d.id,...d.data()}));
const datos={
  users:await lee("users"),tasks:await lee("tasks"),
  logs:await lee("logs",c=>c.where("date","==",hoy)),
  claims:await lee("claims",c=>c.where("date","==",hoy))
};
const faltan=calcular(datos,hoy);
const devices=await lee("devices");

const resumen=ts=>{const t=ts.slice(0,3).map(x=>x.title).join(", ");return t+(ts.length>3?` y ${ts.length-3} más`:"")};
// Bloques del día (igual que en index.html): m=mañana, d=mediodía, t=tarde, n=noche, ""=cuando puedas
const ORD={m:0,d:1,t:2,n:3,"":4};
const mo=t=>t.momento||"";
const orden=ts=>ts.slice().sort((a,b)=>ORD[mo(a)]-ORD[mo(b)]);
const mensaje=(u,ts)=>{
  const n=ts.length,kid=u.role!=="admin",nom=(u.name||"").split(" ")[0];
  const ob=n===1?"1 obligación":`${n} obligaciones`;
  if(slot.id==="manana"){ // lo de la mañana y lo de "cuando puedas"
    const foco=orden(ts.filter(t=>mo(t)==="m"||mo(t)==="")),resto=n-foco.length;
    return{title:`🌅 Buenos días${nom?", "+nom:""}`,body:`Hoy ${kid?"tienes":"tienen"} ${ob}. `+(foco.length?`Esta mañana: ${resumen(foco)}`+(resto?` (y ${resto} más para el resto del día)`:"."):"Ninguna es de la mañana.")};
  }
  if(slot.id==="tarde"){ // lo de la tarde, con lo atrasado de la mañana y el mediodía primero
    const atr=ts.filter(t=>mo(t)==="m"||mo(t)==="d"),foco=[...atr.map(t=>({title:"⏰ "+t.title})),...orden(ts.filter(t=>mo(t)==="t"||mo(t)===""))];
    const noche=ts.filter(t=>mo(t)==="n");
    return{title:`🌇 Te ${n===1?"falta":"faltan"} ${ob}`,body:(kid?"Para ganar las pantallas de mañana: ":"")+(foco.length?resumen(foco)+(noche.length?` (y ${noche.length} de la noche)`:""):"solo quedan las de la noche: "+resumen(noche))};
  }
  return{title:`🌙 Última llamada: ${n===1?"falta":"faltan"} ${ob}`,body:(kid?"Todavía puedes ganar las pantallas de mañana: ":"")+resumen(orden(ts))};
};

let ok=0,saltados=0,borrados=0,fallos=0;
for(const d of devices){
  const u=datos.users.find(x=>x.id===d.uid),ts=u&&faltan(u.id);
  if(!ts||!ts.length){saltados++;continue} // sin pendientes: no se manda nada (iOS exige mostrar siempre una notificación)
  const m=mensaje(u,ts);
  try{
    await webpush.sendNotification(d.sub,JSON.stringify({...m,n:ts.length,tag:"casa-en-orden",url:"./"}),{TTL:3600});
    ok++;
  }catch(e){
    if(e.statusCode===404||e.statusCode===410){await db.collection("devices").doc(d.id).delete();borrados++}
    else{fallos++;console.error("Fallo con",d.id,e.statusCode,e.body||e.message)}
  }
}
console.log(`Aviso ${slot.id} (${hoy}): enviados ${ok}, sin pendientes ${saltados}, dispositivos caducados ${borrados}, fallos ${fallos}.`);
if(fallos&&!ok)process.exit(1);
