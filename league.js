// The same match ledger drives the standings, brackets and all profiles.
const franchises =[
 ["Beacons", "Portland, ME", "Cal Dean Drift Cedar"],
 ["Rebellion", "Boston, MA", "Macy Fuse Reed Echo"],
 ["Anchors", "Providence, RI", "Nash Mira Stone Kit"],
 ["Stags", "Hartford, CT", "Sid Quill Silo Bram"],
 ["Empire", "New York, NY", "Vin Maze Yuri Swift"],
 ["Falcons", "Newark, NJ", "Steel Paco Rue Tomo"],
 ["Foundry", "Philadelphia, PA", "Poet Bash Luka Chips"],
 ["Admirals", "Baltimore, MD", "Patch Izzy Nell Locke"],
 ["Sentinels", "Washington, DC", "Mica Panda Indie Poppy"],
 ["Royals", "Richmond, VA", "Noel Skip Tessa Fox"],
 ["Copperheads", "Charlotte, NC", "Biscuit Lane Lark Dex"],
 ["Herons", "Charleston, SC", "Banks Tuck Roan Mars"],
 ["Phoenix", "Atlanta, GA", "Zed Cruz Belle Ty"],
 ["Gators", "Jacksonville, FL", "Bird Elm Eddy Spice"],
 ["Stingrays", "Tampa, FL", "Luis Roni Mango Dash"],
 ["Vice", "Miami, FL", "Luz Raf Jet Jax"]
].map(([name,city,list],idx)=>({id:name.toLowerCase(),idx,name,city,conf:idx<8?'North':'South',list:list.split(' ')}))
// Franchise slots stay stable when a club changes its identity.
const rebrands=[
 {year:2024,idx:3,name:'Owls',city:'New Haven, CT',kind:'replacement'},
 {year:2025,idx:5,name:'Meteors',city:'Trenton, NJ',kind:'replacement'},
 {year:2027,idx:13,name:'Surge',city:'Jacksonville, FL',kind:'rename'}
]
function lineupFor(year){
 return franchises.map(c=>{
  const old=rebrands.find(r=>r.idx===c.idx&&r.year>year)
  return old?{...c,name:old.name,city:old.city,id:old.name.toLowerCase()}:c
 })
}
const teamIndex=Object.fromEntries([...franchises,...rebrands].map(c=>[c.name.toLowerCase(),c.idx]))
const names=Object.fromEntries(franchises.flatMap(c=>c.list).map(n=>[n,{id:n,name:n}]))
const changes=[
 [],
 [[0, 1, 2, 0], [7, 2, 6, 1], [14, 1, 15, 3], [0, 2, "Puck"], [1, 3, "Fern"], [8, 3, "Wynn"], [14, 3, "Beau"]],
 [[8, 2, 10, 3], [4, 2, 3, 0], [13, 0, 11, 2], [2, 2, "Goose"], [4, 3, "Kou"], [10, 2, "Faye"], [15, 2, "Mint"]],
 [[3, 1, "Lace"], [3, 2, 2, 3], [0, 3, 4, 2], [14, 0, "Jayce"], [13, 2, 10, 3], [7, 1, 9, 1]],
 [[0, 1, 7, 3], [8, 2, "Zeph"], [1, 0, 6, 2], [12, 0, 11, 1], [15, 2, "Clove"], [2, 0, "Ren"]],
 [[5, 0, "Oz"], [5, 3, 4, 1], [5, 2, "Hazel"], [3, 3, 8, 0], [13, 3, 12, 1], [6, 3, "Clem"], [14, 3, 15, 1]],
 [[0, 3, 2, 3], [1, 2, 4, 3], [13, 1, "Pete"], [10, 0, 11, 1], [8, 2, 7, 1], [12, 2, "Diz"]],
 [[9, 0, "Andy"], [9, 2, 11, 0], [9, 3, 8, 3], [2, 3, "Ruby"], [3, 0, 0, 1], [5, 3, 6, 1], [14, 1, 12, 3], [7, 3, "Bowie"]],
 [[1, 0, "June"], [6, 3, 4, 1], [7, 0, 2, 2], [0, 2, "Ace"], [13, 0, 15, 3], [12, 3, 10, 2], [8, 0, "Walt"], [11, 3, 3, 2]]
]
const tracks=['Westbound','Harbor Loop','Cinder Cone','Bayside','Long Exposure','Driftwood','Red Shift','Sound Barrier','Cloud Cover','Union Station','Switchback','Gold Coast','Backshore','Alpenglow','Underpass','King Tide','Fruitvale','Sunbreak','Ridgeline','Lands End','Blacktop','Last Light','South Jetty','Trailhead','Cable Run','Side Street','Point Reyes','Moonrise','Slipstream','Hawthorne','Alley Oop','Twin Peaks']
const regularWeeks=14, quarters=15, conferenceFinal=16, grandFinal=17
const weekName=n=>n<=regularWeeks?'Week '+n:['Quarterfinals','Conference finals','Grand final'][n-quarters]
const isCrossover=m=>franchises[m.teams[0]].conf!==franchises[m.teams[1]].conf
// The original position in each team's 22-match rotation determines its two starters.
const interleagueStarts=[3,5,8,10,13,15,18,20]
const localStarts=Array.from({length:22},(_,i)=>i+1).filter(n=>!interleagueStarts.includes(n))

function scheduleSeason(games,start,seasonSeed){
 // Keep the draw reproducible on every page and independent of the results.
 let state=seasonSeed*7919+47515
 const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 const shuffle=list=>{
  for(let j=list.length-1;j>0;j--){
   const k=Math.floor(rand()*(j+1))
   ;[list[j],list[k]]=[list[k],list[j]]
  }
  return list
 }
 const groups=[0,8].map(n=>shuffle(Array.from({length:8},(_,j)=>j+n)))
 const slots=[0,7].map(start=>shuffle(Array.from({length:7},(_,i)=>i+1+start)))
 const weeks=Array.from({length:regularWeeks},()=>[])
 for(const game of games){
  if(isCrossover(game)){
   // Each club faces four teams from the opposite conference in each half.
   // The shifts give 4 or 5 cross-conference fixtures each week, all disjoint.
   const x=groups[0].indexOf(Math.min(...game.teams))
   const y=groups[1].indexOf(Math.max(...game.teams))
   const half=(x>>2)^(y>>2)
   game.week=slots[half][(x%4+3*(y%4)+3*(x>>2))%7]
  }
  weeks[game.week-1].push(game)
 }
 for(const week of weeks){
  // Two fixtures sharing a team must use opposite days. The two sets of
  // pairings form paths or even cycles, so each component can flip freely.
  const byClub=Array.from({length:16},()=>[])
  for(const game of week)for(const n of game.teams)byClub[n].push(game)
  const assigned=new Set()
  let balance=0
  for(const first of shuffle(week)){
   if(assigned.has(first))continue
   const sides=[[],[]]
   const visit=(game,side)=>{
    if(assigned.has(game))return
    assigned.add(game)
    sides[side].push(game)
    for(const n of game.teams)for(const neighbor of byClub[n])visit(neighbor,1-side)
   }
   visit(first,0)
   const diff=sides[0].length-sides[1].length
   if(diff*balance>0||(!diff||!balance)&&rand()<.5)sides.reverse()
   balance+=sides[0].length-sides[1].length
   sides.forEach((day,k)=>day.forEach(game=>{
    game.date=dateShift(start,(game.week-1)*7+(k?0:-3))
   }))
  }
 }
 games.sort((a,b)=>a.date.localeCompare(b.date))
}
const crossoverSeeds=[10995,3331,812,1201,917,207,2121,511,781]
const captainSeats=[0, 1, 1, 3, 0, 1, 0, 0, 1, 2, 1, 0, 3, 0, 2, 0]
const pairings=[[0,1],[2,3],[0,2],[1,3],[0,3],[1,2]]
const scorePts=(w,l)=>w>l?(l===2?2:3):(w===2?1:0)
function dateShift(start,days){return new Date(+start+86400000*days).toISOString().slice(0,10)}
// Season zero is Fall 2022.
// Career keys stay fixed when a current display name is edited.
const staffBook={
 "juno":["juno704", "Juno"],
 "skyway":["skyway.SC", "Sky"],
 "auburn":["auburn.red", "Auburn"],
 "fog":["fogbank", "Fog"],
 "cliff":["clifford_617", "Cliff"],
 "piper":["piedpiper", "Piper"],
 "hatch":["hatchback", "Hatch"],
 "uptown":["uptown_", "Uptown"],
 "turner":["turnerTM", "Turner"],
 "phil":["philogic", "Phil"],
 "card":["wildcard", "Card"],
 "chess":["chessclub", "Chess"],
 "zero":["zeroinput", "Zero"],
 "pilot":["pilotcar", "Pilot"],
 "drew":["drew843", "Drew"],
 "peach":["peach.ATL", "Peach"],
 "watt":["wattage_9", "Watt"],
 "dashcam":["dashcamFL", "Cam"],
 "luna":["lunar.tm", "Luna"],
 "spool":["spoolup", "Spool"],
 "coachmac":["coach_mac", "Mac"],
 "orbit":["orbital_", "Orbit"],
 "draft":["draftpick", "Draft"],
 "fin":["finalsector", "Fin"],
 "dock":["drydock", "Dock"],
 "koi":["koi_pond", "Koi"],
 "sox":["socksOn", "Sox"],
 "penny":["pennyArcade", "Penny"],
 "turbo":["turbotaxii", "Turbo"],
 "joey":["joeyb_92", "Joey"],
 "surf":["surfWax", "Surf"],
 "mile":["milemarker", "Mile"],
 "king":["kingpin_", "King"],
 "rush":["kickstart33", "Kick"]
}
// Each change starts with the indicated season and lasts until the next one.
const staffHistory=[
 ["fog", 6, "fin"],
 ["cliff"],
 ["coachmac", 1, "piper", 4, "coachmac", 8, "fog"],
 ["hatch", 3, "spool", 7, "piper"],
 ["uptown"],
 ["turner", 5, "orbit", 9, "sox"],
 ["phil", 7, "turner"],
 ["card", 5, "hatch", 8, "koi"],
 ["chess", 6, "draft"],
 ["zero", 4, "drew", 7, "dock"],
 ["juno", 1, "pilot", 4, "zero", 8, "penny"],
 ["skyway", 2, "drew", 4, "pilot", 5, "watt", 9, "zero"],
 ["peach"],
 ["watt", 5, "surf", 7, "chess", 9, "surf"],
 ["auburn", 2, "dashcam", 3, "luna", 6, "dashcam"],
 ["luna", 3, "joey", 6, "luna", 9, "turbo"]
]
// [team slot, first season, last season, assistant]. No assistant outside these stints.
const assistantStints=[
 [9, 0, 0, "draft"],
 [6, 0, 0, "pilot"],
 [4, 0, 1, "dashcam"],
 [9, 1, 1, "drew"],
 [1, 1, 3, "coachmac"],
 [6, 2, 2, "spool"],
 [12, 1, 5, "draft"],
 [4, 3, 4, "orbit"],
 [14, 4, 5, "fin"],
 [1, 5, 8, "sox"],
 [8, 5, 6, "dock"],
 [4, 6, 7, "koi"],
 [12, 6, 7, "penny"],
 [14, 7, 8, "turbo"],
 [8, 7, 9, "mile"],
 [4, 8, 9, "king"],
 [12, 8, 9, "rush"],
 [14, 9, 9, "joey"],
 [1, 9, 9, "coachmac"]
]
function assignStaff(club,i,edits={}){
 const n=club.idx,line=staffHistory[n]
 // Keep previous roster edits while applying the corrected franchise name.
 if(n===9&&edits.name==='Armada')edits={...edits,name:club.name,city:edits.city==='Norfolk, VA'?club.city:edits.city}
 let key=line[0]
 for(let k=1;k<line.length;k+=2)if(i>=line[k])key=line[k+1]
 const second=assistantStints.find(([team,start,end])=>team===n&&start<=i&&i<=end)?.[3]||null
 const coachData=id=>({handle:staffBook[id][0],nickname:staffBook[id][1]})
 return {...club,coach:coachData(key),coachKey:key,assistantKey:second,assistant:second?coachData(second):null,...edits}
}
function staffPositions(clubs){
 return clubs.flatMap(c=>['coach','assistant'].filter(slot=>c[slot]).map(slot=>({team:c.idx,slot,key:c[slot+'Key'],person:c[slot]})))
}
function staffDirectoryData(s){
 const people=Object.fromEntries(Object.entries(staffBook).map(([id,[handle,nickname]])=>[id,{handle,nickname}]))
 for(const {key,person} of [...(s.staffMoves||[]),...staffPositions(s.clubs)])people[key]=person
 return people
}
function mapPack(i){
 // Fall 2022 is the second season of the shared map rotation.
 const first=((i+1+5)*3)%21
 return tracks.slice(first,first+11)
}
function makeSeason(i,prev,seed,crossSeed=crossoverSeeds[i]){
 const year=2022+Math.floor((i+1)/2),fall=(i+1)%2,label=(fall?'Fall ':'Spring ')+year
 const clubs=lineupFor(year).map(c=>assignStaff(c,i))
 const t=new Date(Date.UTC(year,fall?7:1,fall?15:1))
 const start=new Date(Date.UTC(year,t.getUTCMonth(),t.getUTCDate()+(6-t.getUTCDay()+7)%7))
 const rosters=prev?prev.rosters.map(r=>[...r]):clubs.map(c=>[...c.list])
 const moves=[]
 changes[i].forEach(([a,b,c,d],k)=>{
  const date=dateShift(start,-7-(changes[i].length-k)*3)
  const old=rosters[a][b]
  if(typeof c==='number'){
   const incoming=rosters[c][d]
   moves.push({id:old,from:a,to:c,date},{id:incoming,from:c,to:a,date})
   rosters[a][b]=incoming;rosters[c][d]=old
  }else{
   names[c]={id:c,name:c}
   rosters[a][b]=c
   moves.push({id:old,from:a,to:null,date},{id:c,from:null,to:a,date})
  }
 })
 // Drivers retained by a successor club also have a move on the ledger.
 if(prev)for(const {year:y,kind,idx} of rebrands){
  if(y===year&&kind==='replacement'&&prev.year!==year)
   for(const id of rosters[idx])if(prev.rosters[idx].includes(id))moves.push({id,from:idx,to:idx,date:dateShift(start,-7)})
 }
 if(!i)rosters.forEach((r,n)=>r.forEach(id=>moves.push({id,from:null,to:n,date:dateShift(start,-14)})))
 const captains=rosters.map((r,n)=>{
  if(prev&&r.includes(prev.captains[n]))return prev.captains[n]
  return r[captainSeats[n]]
 })
 const entries=clubs.map(c=>({team:c.idx,w:0,l:0,diff:0,pts:0,mf:0,form:[]}))
 let state=seed
 const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 const mix=list=>{for(let j=list.length-1;j>0;j--){const k=Math.floor(rand()*(j+1));[list[j],list[k]]=[list[k],list[j]]}return list}
 // Season-to-season form varies around each club's long-term level.
 const base=[.47,.69,.41,.38,.68,.37,.56,.53,.64,.41,.48,.44,.68,.42,.61,.51]
 const power=base.map(level=>level+(rand()-.5)*.39)
 // Keep established lineups intact when extending the archive back two seasons.
 const rotationIndex=i<2?i+8:i-2
 const games=[]
 function play(a,b,week,rotation=week+8){
  const winTarget=week===grandFinal?4:3
  const pick=n=>{
   const r=rosters[n]
   if(week>regularWeeks){
    const captain=captains[n]
    const partner=r.filter(id=>id!==captain)[(rotation+n+rotationIndex)%3]
    return [captain,partner]
   }
   // All six pairings rotate, plus a few extra starts for the top pair.
   const order=[captains[n],...r.filter(id=>id!==captains[n])]
   const round=(rotation-1+n*7+rotationIndex*3)%22
   const pair=round<18?pairings[round%6]:[[0,1],[0,2],[1,3],[0,1]][round-18]
   return pair.map(k=>order[k])
  }
  const drivers=[pick(a),pick(b)]
  const maps=[],points=[0,0],pool=mix(mapPack(i))
  const chance=.5+(.79*(power[a]-power[b]))+(rand()-.5)*.22
  while(Math.max(...points)<winTarget){
   const side=rand()<chance?0:1
   const scores=[Math.floor(3+rand()*7),Math.floor(3+rand()*7)]
   scores[side]=10
   maps.push({name:pool.pop(),scores});points[side]++
  }
  const winner=points[0]>points[1]?a:b
  const match={id:games.length,date:week>regularWeeks?dateShift(start,(week-1)*7):null,week,teams:[a,b],drivers,maps,points,winner}
  games.push(match)
  if(week<=regularWeeks)[a,b].forEach((n,j)=>{
    const e=entries[n],p=points[j],q=points[1-j]
    if(winner===n)e.w++;else e.l++
    e.pts+=scorePts(p,q);e.diff+=p-q;e.mf+=p
  })
  return winner
 }
 const tables=[]
 for(let k=0;k<2;k++){
  const round=mix(clubs.slice(8*k,8*k+8).map(c=>c.idx))
  for(let w=1;w<=regularWeeks;w++){
   for(let g=0;g<4;g++){
    const pair=[round[g],round[7-g]]
    if(((w-1)%7+g)%2===+(w>7))pair.reverse()
    play(...pair,w,localStarts[w-1])
   }
   round.splice(1,0,round.pop())
  }
 }
 // Use an independent draw for cross-conference fixtures so legacy map results stay intact.
 const playoffState=state
 state=crossSeed
 const north=mix([0,1,2,3,4,5,6,7]),south=mix([8,9,10,11,12,13,14,15])
 interleagueStarts.forEach((rotation,j)=>{
  north.forEach((a,k)=>{
   const b=south[(k+j)%8]
   play(...(j%2?[b,a]:[a,b]),0,rotation)
  })
 })
 state=playoffState
 scheduleSeason(games,start,seed)
 games.forEach((m,id)=>{
  m.id=id
  m.teams.forEach(n=>entries[n].form.push(id))
 })
 for(let k=0;k<2;k++){
  let rank=entries.slice(k*8,k*8+8).sort((a,b)=>b.pts-a.pts||b.diff-a.diff||b.mf-a.mf||b.w-a.w||clubs[a.team].name.localeCompare(clubs[b.team].name))
  rank.forEach((e,n)=>e.rank=n+1)
  tables.push(rank)
 }
 const semifinalists=tables.flatMap(r=>[play(r[0].team,r[3].team,quarters),play(r[1].team,r[2].team,quarters)])
 const finalists=[play(...semifinalists.slice(0,2),conferenceFinal),play(...semifinalists.slice(2),conferenceFinal)]
 const champ=play(...finalists,grandFinal)
 const drivers=Object.fromEntries(rosters.flatMap((r,team)=>r.map(id=>[id,{id,team,w:0,l:0,maps:0,diff:0,starts:[]}])))
 games.forEach(m=>m.drivers.forEach((pair,j)=>pair.forEach(id=>{
  let d=drivers[id]; d.starts.push(m.id)
  if(m.winner===d.team)d.w++;else d.l++
  d.maps+=m.points[j];d.diff+=m.points[j]-m.points[1-j]
 })))
 return {i,year,clubs,label,slug:label.toLowerCase().replace(' ','-'),rosters,captains,drivers,moves:moves.reverse().sort((a,b)=>b.date.localeCompare(a.date)),entries,tables,games,champ,finalists,semifinalists}
}
const seasons=[]
;[5436,2024,7413,8822,7159,3117,3992,5115,8732].forEach((seed,i)=>seasons.push(makeSeason(i,seasons[i-1],seed)))
// Rebuild the season from published results in fixture order. Edits and undo
// replay the same schedule, so they cannot double-count starts or standings.
function springCalendar(previous,seed,results={}){
 const config=results[-1]||{}
 const year=2027,clubs=lineupFor(year).map(c=>assignStaff(c,previous.i+1,config.teams?.[c.idx])),start=new Date(Date.UTC(year,1,6))
 const rosters=previous.rosters.map(r=>r.slice()),captains=previous.captains.slice()
 const moves=[]
 // Winter trades are part of the initial roster, before any owner edits.
 for(const [a,b,date] of [[2,7,'2026-12-10'],[9,11,'2026-12-14'],[5,15,'2026-12-18']]){
  const first=rosters[a].findIndex(id=>id!==captains[a])
  const second=rosters[b].findLastIndex(id=>id!==captains[b])
  const x=rosters[a][first],y=rosters[b][second]
  rosters[a][first]=y
  rosters[b][second]=x
  moves.unshift({id:x,from:a,to:b,date},{id:y,from:b,to:a,date})
 }
 if(config.rosters){
  rosters.splice(0,16,...config.rosters.map(r=>r.slice()))
  captains.splice(0,16,...config.captains)
  moves.unshift(...config.moves)
  moves.sort((a,b)=>b.date.localeCompare(a.date))
 }
 const drivers=Object.fromEntries(rosters.flatMap((r,team)=>r.map(id=>[id,{id,team,w:0,l:0,maps:0,diff:0,starts:[]}])))
 for(const move of moves)if(move.current&&move.from!==null&&!drivers[move.id])drivers[move.id]={id:move.id,team:move.from,former:true,w:0,l:0,maps:0,diff:0,starts:[]}
 const entries=clubs.map(c=>({team:c.idx,rank:null,w:0,l:0,diff:0,pts:0,mf:0,form:[]}))
 const tables=[0,8].map(n=>entries.slice(n,n+8).sort((a,b)=>clubs[a.team].name.localeCompare(clubs[b.team].name)))
 const games=[]
 const add=(teams,week)=>games.push({teams,week,scheduled:true})
 let state=seed
 const shuffle=list=>{
  for(let j=list.length-1;j>0;j--){
   state=(Math.imul(1664525,state)+1013904223)>>>0
   const k=Math.floor((state/4294967296)*(j+1))
   ;[list[k],list[j]]=[list[j],list[k]]
  }
  return list
 }
 const groups=[0,8].map(base=>shuffle(clubs.slice(base,base+8).map(c=>c.idx)))
 // Each divisional opponent appears once per half, with the sides swapped.
 for(const group of groups){
  const ring=group.slice()
  for(let w=1;w<=regularWeeks;w++){
   for(let g=0;g<4;g++){
    const pair=[ring[g],ring[7-g]]
    if(((w-1)%7+g)%2===+(w>7))pair.reverse()
    add(pair,w)
   }
   ring.splice(1,0,ring.pop())
  }
 }
 groups[0].forEach((a,x)=>groups[1].forEach((b,y)=>add((x+y)%2?[b,a]:[a,b],0)))
 scheduleSeason(games,start,seed)
 const spring={staffMoves:config.staffMoves||[],i:previous.i+1,year,clubs,label:'Spring 2027',slug:'spring-2027',upcoming:true,rosters,captains,drivers,moves,entries,tables,games,champ:null,finalists:[],semifinalists:[],played:0,regularComplete:false}
 function apply(m,id){
  m.id=id
  const result=results[id]
  if(!result)return
  const points=[0,0]
  for(const map of result.maps)points[map.scores[0]>map.scores[1]?0:1]++
  const winner=m.teams[points[0]>points[1]?0:1]
  Object.assign(m,{scheduled:false,drivers:result.drivers,maps:result.maps,points,winner})
  spring.played++
  m.teams.forEach((n,j)=>{
   const p=points[j],q=points[1-j]
   if(m.week<=regularWeeks){
    const e=entries[n]
    e.form.push(id)
    if(winner===n)e.w++;else e.l++
    e.pts+=scorePts(p,q);e.diff+=p-q;e.mf+=p
   }
   for(const driverId of m.drivers[j]){
    const d=drivers[driverId]
    d.starts.push(id)
    if(winner===n)d.w++;else d.l++
    d.maps+=p;d.diff+=p-q
   }
  })
 }
 games.forEach(apply)
 if(!spring.played)return spring
 for(const table of tables){
  table.sort((a,b)=>b.pts-a.pts||b.diff-a.diff||b.mf-a.mf||b.w-a.w||franchises[a.team].name.localeCompare(franchises[b.team].name))
  table.forEach((e,n)=>e.rank=n+1)
 }
 if(spring.played!==games.length)return spring
 spring.regularComplete=true
 // Only assign IDs to fixtures with both teams known. Results never select
 // their own opponents or contribute points to regular-season standings.
 function stage(week,pairs){
  return pairs.map(teams=>{
   const m={teams,week,date:dateShift(start,(week-1)*7),scheduled:true}
   apply(m,games.length)
   games.push(m)
   return m
  })
 }
 const q=stage(quarters,tables.flatMap(r=>[[r[0].team,r[3].team],[r[1].team,r[2].team]]))
 spring.semifinalists=q.filter(m=>!m.scheduled).map(m=>m.winner)
 if(spring.semifinalists.length<4)return spring
 const c=stage(conferenceFinal,[spring.semifinalists.slice(0,2),spring.semifinalists.slice(2)])
 spring.finalists=c.filter(m=>!m.scheduled).map(m=>m.winner)
 if(spring.finalists.length<2)return spring
 const [final]=stage(grandFinal,[spring.finalists])
 if(!final.scheduled){
  spring.champ=final.winner
  spring.upcoming=false
 }
 return spring
}
const springSeed=8673
seasons.push(springCalendar(seasons.at(-1),springSeed,globalThis.ETL_RESULTS||{}))
const latest=seasons.at(-1)
const isPreseason=s=>s.upcoming&&!s.played
const seedsSet=s=>!s.upcoming||s.regularComplete
function placement(s,n){
 if(!seedsSet(s))return 'Pending'
 if(s.entries[n].rank>4)return 'Missed playoffs'
 if(s.champ===n)return 'Champion'
 if(s.finalists.includes(n))return s.upcoming?'Grand final':'Runner-up'
 return s.semifinalists.includes(n)?'Conference finals':'Quarterfinals'
}
// Drivers use a short name on the scoreboard and a full account name on profiles.
const handles={
 "Drift":"driftwood207",
 "Echo":"echoes617",
 "Stone":"stone.bay",
 "Swift":"swiftlyNY",
 "Poppy":"p0ppyseed",
 "Lark":"meadowlark",
 "Dash":"dashTampa",
 "Jet":"jetstream305",
 "Cal":"calibrate_",
 "Nash":"nash207",
 "Puck":"puckish33",
 "Cedar":"cedarruns",
 "Macy":"macy_TM",
 "Fuse":"fuze_box",
 "Reed":"reed71",
 "Fern":"fern.fr",
 "Dean":"itsdeano",
 "Mira":"mirarace",
 "Goose":"loosegoose",
 "Kit":"kitKat_08",
 "Yuri":"yuriturn",
 "Quill":"Quill_9",
 "Silo":"silhouettee",
 "Bram":"brambleJam",
 "Vin":"vinceruns",
 "Maze":"amazeng",
 "Sid":"sid.nyc",
 "Kou":"kou_11",
 "Steel":"steeltrap",
 "Paco":"paco99",
 "Rue":"rueRoute",
 "Tomo":"tomorrow_TM",
 "Poet":"fastpoet",
 "Nell":"nell215",
 "Luka":"lukaLoft",
 "Chips":"potatochipz",
 "Patch":"patch_notes",
 "Izzy":"izzyRacing",
 "Bash":"bashful45",
 "Locke":"lockeDown",
 "Mica":"micah_dc",
 "Panda":"pandaProof",
 "Dex":"dexter_6",
 "Wynn":"wynnter",
 "Noel":"noel757",
 "Skip":"skipster",
 "Tessa":"tessaturbo",
 "Fox":"fox.in.box",
 "Biscuit":"biscuitTM",
 "Lane":"lane_shift",
 "Faye":"faye_04",
 "Indie":"indigogo",
 "Banks":"banksySC",
 "Tuck":"tuckedin",
 "Bird":"birdie.zip",
 "Mars":"marshmallowz",
 "Zed":"zedlines",
 "Cruz":"cruZ.ctrl",
 "Belle":"bellerina",
 "Ty":"typhoon404",
 "Roan":"roan_TM",
 "Elm":"elmtree9",
 "Eddy":"eddy352",
 "Spice":"spiceRack",
 "Luis":"luis2fast",
 "Jax":"jaxinabox",
 "Mango":"mangooFL",
 "Beau":"beaufort7",
 "Luz":"Luz305",
 "Raf":"rafiRaces",
 "Mint":"mint.tea",
 "Roni":"roninX",
 "Lace":"lacesOut",
 "Jayce":"jayce_TM",
 "Zeph":"zephyrone",
 "Clove":"clove.run",
 "Ren":"renegadee",
 "Oz":"ozone333",
 "Hazel":"heyhazel",
 "Clem":"clem.tm",
 "Pete":"petey.FL",
 "Diz":"dizzy.run",
 "Andy":"andyrally",
 "Ruby":"rubyRed_",
 "Bowie":"bowie.exe",
 "June":"june.01",
 "Ace":"ace_hgh",
 "Walt":"waltzer"
}
const nicknames={"Cal": "Cal", "Nash": "Nash", "Puck": "Puck", "Cedar": "Cedar", "Macy": "Macy", "Fuse": "Fuse", "Reed": "Reed", "Fern": "Fern", "Dean": "Dean", "Mira": "Mira", "Goose": "Goose", "Kit": "Kit", "Yuri": "Yuri", "Quill": "Quill", "Silo": "Silo", "Bram": "Bram", "Vin": "Vin", "Maze": "Maze", "Sid": "Sid", "Kou": "Kou", "Steel": "Steel", "Paco": "Paco", "Rue": "Rue", "Tomo": "Tomo", "Poet": "Poet", "Nell": "Nell", "Luka": "Luka", "Chips": "Chips", "Patch": "Patch", "Izzy": "Izzy", "Bash": "Bash", "Locke": "Locke", "Mica": "Mica", "Panda": "Panda", "Dex": "Dex", "Wynn": "Wynn", "Noel": "Noel", "Skip": "Skip", "Tessa": "Tessa", "Fox": "Fox", "Biscuit": "Biscuit", "Lane": "Lane", "Faye": "Faye", "Indie": "Indie", "Banks": "Banks", "Tuck": "Tuck", "Bird": "Bird", "Mars": "Mars", "Zed": "Zed", "Cruz": "Cruz", "Belle": "Belle", "Ty": "Ty", "Roan": "Roan", "Elm": "Elm", "Eddy": "Eddy", "Spice": "Spice", "Luis": "Luis", "Jax": "Jax", "Mango": "Mango", "Beau": "Beau", "Luz": "Luz", "Raf": "Raf", "Mint": "Mint", "Roni": "Roni", "Lace": "Lace", "Jayce": "Jayce", "Zeph": "Zeph", "Clove": "Clove", "Ren": "Ren", "Oz": "Oz", "Hazel": "Hazel", "Clem": "Clem", "Pete": "Pete", "Diz": "Diz", "Andy": "Andy", "Ruby": "Ruby", "Bowie": "Bowie", "June": "June", "Ace": "Ace", "Walt": "Walt"}
let profiles=globalThis.ETL_RESULTS?.[-1]?.profiles||{}
for(const id of Object.keys(profiles))names[id]={id,name:id}
const driverName=id=>profiles[id]?.nickname||nicknames[id]||id
const driverHandle=id=>profiles[id]?.handle||handles[id]||id
const searchName=id=>[id,driverName(id),driverHandle(id)].join(' ').toLowerCase()
const rookieClass=new Set(["Puck", "Fern", "Goose", "Silo", "Kou", "Chips", "Izzy", "Wynn", "Faye", "Ty", "Beau", "Mint"])
const rookieYear=id=>{
 const first=seasons.find(s=>s.drivers[id])
 return first&&(first.i||rookieClass.has(id))?first.year:null
}
