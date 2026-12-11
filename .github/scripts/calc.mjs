// Misma lógica que el sitio (index.html): oblDe() para niños y tareas diarias para adultos.
// Si cambias cómo se calculan las obligaciones en index.html, cambia también este archivo.
export function calcular({users,tasks,logs,claims},hoy){
  const dn=d=>Math.floor(Date.parse(d+"T12:00:00Z")/864e5);
  const vig=t=>t.active&&(!t.desde||t.desde<=hoy);
  const uno=t=>t.modo==="rotar"||t.modo==="elegir";
  const lim=t=>uno(t)?1:t.freq==="veces"?(t.times||1):1;
  const kids=users.filter(u=>u.role==="kid").sort((a,b)=>a.id.localeCompare(b.id));
  const rot=tasks.filter(t=>vig(t)&&t.modo==="rotar"&&t.who==="todos").sort((a,b)=>a.id.localeCompare(b.id));
  const resp=t=>kids.length?kids[(dn(hoy)+Math.max(0,rot.findIndex(x=>x.id===t.id)))%kids.length]:null;
  const hechas=(t,id,cualquiera)=>logs.filter(l=>l.taskId===t.id&&l.status!=="incumplida"&&l.date===hoy&&(uno(t)||cualquiera||l.uid===id)).length;

  const faltaKid=id=>tasks
    .filter(t=>t.active&&(!t.desde||t.desde<=hoy)&&(t.tipo||"oblig")==="oblig"&&t.level<4&&t.freq==="diaria"&&(t.who==="todos"||t.who===id)
      &&(t.modo==="rotar"?resp(t)?.id===id:t.modo==="elegir"?claims.some(c=>c.id===t.id+"_"+hoy&&c.uid===id):true))
    .filter(t=>hechas(t,id,false)<lim(t));

  const faltaAdulto=id=>tasks
    .filter(t=>vig(t)&&t.freq==="diaria"&&(t.who==="adultos"||t.who==="cualquiera"||t.who===id))
    .filter(t=>hechas(t,id,t.who==="cualquiera")<lim(t));

  return id=>{const u=users.find(x=>x.id===id);if(!u)return null;return u.role==="admin"?faltaAdulto(id):faltaKid(id)};
}
