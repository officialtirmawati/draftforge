// DraftForge core logic — pure, testable, no external data.
export const ROLES = ["Top","Jungle","Mid","ADC","Support"];
export const POOL = [
 ["Aegis","Top","tank",8,7,4],["Rook","Top","bruiser",6,6,6],["Vale","Top","split",4,5,8],
 ["Ember","Jungle","engage",7,6,5],["Wisp","Jungle","tempo",5,4,9],["Grave","Jungle","pick",6,5,7],
 ["Oracle","Mid","control",7,5,6],["Surge","Mid","burst",4,3,9],["Nomad","Mid","roam",6,5,8],
 ["Longshot","ADC","poke",5,3,8],["Tempo","ADC","dps",6,4,7],["Duelist","ADC","allin",5,4,9],
 ["Lantern","Support","enchant",8,4,5],["Hookline","Support","catch",9,5,6],["Bastion","Support","tank",8,8,4]
].map(([name,role,style,cc,tank,dmg])=>({name,role,style,cc,tank,dmg}));

export function fearlessUnavailable(seriesPicks=[]){
  return new Set(seriesPicks.flat());
}
export function scorePick(champ, team=[], opponent=[], unavailable=new Set()){
  if(unavailable.has(champ.name)) return {score:-Infinity,reasons:["Fearless: already played in series"]};
  if(team.some(c=>c.role===champ.role)) return {score:-Infinity,reasons:["Role already filled"]};
  let score = champ.cc*1.4 + champ.tank + champ.dmg*1.2;
  const reasons=[`Base CC ${champ.cc}, durability ${champ.tank}, damage ${champ.dmg}`];
  const teamCC=team.reduce((a,c)=>a+c.cc,0), teamTank=team.reduce((a,c)=>a+c.tank,0);
  if(team.length && teamCC<14 && champ.cc>=7){score+=6;reasons.push("Fills team crowd-control gap");}
  if(team.length && teamTank<12 && champ.tank>=7){score+=5;reasons.push("Fills frontline gap");}
  if(opponent.some(c=>c.style==="allin") && champ.cc>=8){score+=4;reasons.push("Peel vs opponent all-in");}
  if(opponent.some(c=>c.style==="poke") && ["engage","catch","roam"].includes(champ.style)){score+=4;reasons.push("Punishes poke with engage/roam");}
  return {score:Math.round(score*10)/10,reasons};
}
export function recommend({team=[],opponent=[],seriesPicks=[],role=null}={}){
  const unavailable=fearlessUnavailable(seriesPicks);
  const openRoles=role?[role]:ROLES.filter(r=>!team.some(c=>c.role===r));
  return POOL.filter(c=>openRoles.includes(c.role))
    .map(c=>({...c,...scorePick(c,team,opponent,unavailable)}))
    .filter(c=>Number.isFinite(c.score))
    .sort((a,b)=>b.score-a.score);
}
export function macroReport(matches=[]){
  // matches: {side:'blue'|'red', firstDragon:bool, firstBaron:bool, win:bool, gold15:number}
  const n=matches.length||1;
  const rate=k=>Math.round(matches.filter(m=>m[k]).length/n*100);
  const avgGold=Math.round(matches.reduce((a,m)=>a+(m.gold15||0),0)/n);
  const notes=[];
  if(rate("firstDragon")>=60)notes.push("Prioritise early dragon setup / deny first dragon");
  if(rate("firstBaron")>=60)notes.push("Ward Baron pit before 20:00; they convert first Baron often");
  if(avgGold>800)notes.push("Strong 15-min gold leads: contest early lanes, avoid passive scaling");
  if(avgGold<-800)notes.push("Weak early gold: invade / force skirmishes before 15:00");
  if(!notes.length)notes.push("No strong macro tendency in sample; play standard timers");
  return {games:matches.length,winRate:rate("win"),firstDragonRate:rate("firstDragon"),firstBaronRate:rate("firstBaron"),avgGold15:avgGold,notes};
}
export const SAMPLE_MATCHES=[
 {win:true,firstDragon:true,firstBaron:true,gold15:1200},{win:true,firstDragon:true,firstBaron:false,gold15:900},
 {win:false,firstDragon:true,firstBaron:true,gold15:400},{win:true,firstDragon:false,firstBaron:true,gold15:1500},
 {win:false,firstDragon:true,firstBaron:false,gold15:-200}
];
