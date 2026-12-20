// Jacksonville kept its record through the Surge to Gators rebrand.
const clubHistoryKey=id=>id==='gators'?'surge':id
const rivalries=[
 ["royals","sentinels","Capital Series","capital",
  "Richmond and Washington started the Capital Series with a trophy made from two old keyboards. Each captain contributed a space bar, and the winning team kept both until the next race. Washington won both regular-season meetings in Fall 2022. Then Tessa and Fox took Trailhead 10–6 to knock Washington out of the South final. A week later the Royals won the first ETL title."],
 ["beacons","rebellion","Lighthouse Series","beacon",
  "Portland and Boston used to share a practice lobby called The Lighthouse. When the ETL opened, the regulars split into two teams. The captains still use the old lobby for a joint warmup before each series opener. Macy raced in both Fall 2023 sweeps for Boston, first with Fern on Alpenglow and then with Reed on Long Exposure."],
 ["rebellion","empire","I-95 Series","throttle",
  "Boston and New York spent the summer of 2022 trading records on a highway map built by the two crews. The last checkpoint was marked with an I-95 sign, and both teams kept that sign on their match posters. The first two races went five maps apiece. Fuse and Echo edged Last Light 10–9 for Boston. Vin and Maze answered on Ridgeline for New York before Boston won their quarterfinal rematch."],
 ["anchors","stags","Border Series","forest",
  "Hartford’s first recruits included regulars from Providence’s Friday night time trials. When the Stags started running trials of their own, drivers on the Connecticut–Rhode Island line had two invitations for the same night. Both Spring 2024 races went to a fifth map on Red Shift. Yuri and Kit won it twice for Hartford."],
 ["empire","falcons","Hudson Series","hudson",
  "Before Newark joined the league, its drivers held a weekly race against the fastest ghosts they could find from New York. The first Hudson Series gave them a chance to race Empire live on the same server. Vin and Kou held off Newark by one point on Underpass to give New York a 3–1 win in the opener."],
 ["foundry","admirals","Railroad Series","rail",
  "The original Philadelphia and Baltimore squads met on a train ride home from a community tournament. One of the drivers sketched a track on the back of a ticket. Both clubs now run a version of it after their second match each season. Nell raced for Baltimore in both wins that first fall. After moving to Philadelphia in Spring 2023, Nell teamed up with Luka to beat the Admirals 10–9 on Westbound."],
 ["admirals","sentinels","Beltway Cup","beltway",
  "Drivers from the Maryland suburbs had a choice between Baltimore in the North and Washington in the South. Once the conference line was set, the two captains bought a single silver cup for their one regular-season meeting. Washington took the first cup in a sweep before Baltimore claimed it in four maps the following spring."],
 ["admirals","royals","Chesapeake Cup","bay",
  "Baltimore and Richmond turned their annual cross-conference meeting into the Chesapeake Cup in Spring 2026. The captains chose a brass compass for the trophy, a nod to the shipping routes that connect the two ports through the bay. Baltimore won the first cup. Banks and Wynn brought it to Richmond on Westbound that fall.",2026],
 ["copperheads","herons","Carolina Series","carolina",
  "Charlotte and Charleston each wanted to host the first Carolinas time trial. They agreed to alternate hosts and count both ETL meetings toward a season series. When the teams split the matches, the trophy stays with its holder. They split the first two races on the same map. Banks and Tuck closed out Ridgeline for Charleston in Week 4, and Lane and Biscuit won it for Charlotte in Week 11."],
 ["phoenix","surge","Peach & Palm Series","palm",
  "Atlanta and Jacksonville took their name for this matchup from a relay they ran across the Georgia–Florida line. The Georgia drivers handed off a peach at the last checkpoint and the Florida drivers took it through a tunnel of palms. Ty and Zed won both meetings for Atlanta in Fall 2022. Jacksonville came within a point the next spring, losing the fifth map 10–9 on Sound Barrier."],
 ["stingrays","vice","Sunshine Series","solar",
  "For years the Tampa and Miami crews held competing Florida leaderboards. The Sunshine Series brought the two groups together, with drivers from both sides watching the same live splits. Mint and Roni won both Fall 2023 meetings for Miami, closing the second in five maps on Backshore."],
 ["beacons","anchors",null,null,
  "Portland and Providence ran the same coastal map hunt before the league opened. Both teams published a shortcut through the docks on the same night and have argued over who found it first ever since."],
 ["beacons","vice",null,null,
  "The northernmost and southernmost teams in the ETL made a pact in the first preseason. Whoever lost their meeting would have to run the winner’s favorite surface for a whole practice night."],
 ["rebellion","anchors",null,null,
  "Providence used to send its fastest pair up to Boston for a weekly knockout. The Anchors wanted to see how their runners would fare over a full series once they had a team of their own."],
 ["stags","empire",null,null,
  "Hartford brought a group of New York practice partners into the league. The first time they lined up against Empire, both sides turned up with nearly identical opening lines."],
 ["falcons","foundry",null,null,
  "Newark and Philadelphia met through a New Jersey mapping contest. The Falcons favored short technical cuts, while Foundry backed the long outside line. Both crews kept the replays for their next matchup."],
 ["sentinels","copperheads",null,null,
  "Washington and Charlotte used the same server for a season of endurance races. After weeks of letting their best solo times do the talking, the captains challenged each other to a doubles race."],
 ["copperheads","phoenix",null,null,
  "Atlanta and Charlotte shared a southern tech league before joining the ETL. Their fastest drivers used to swap replays right up until race day. Now each side holds back one line for the other."],
 ["surge","stingrays",null,null,
  "Jacksonville and Tampa built a rivalry around a weekly no-respawn challenge. The first driver to crash had to spectate the other team’s entire run."],
 ["phoenix","vice",null,null,
  "Miami sent a crew to Atlanta for a winter LAN and stayed late for a set of doubles races. The teams agreed to play one more set at their first league meeting."],
 ["anchors","owls","Sound Series","sound",
  "New Haven’s Owls and the Anchors of Providence took turns hosting a New England cup on tracks built around coastal towns. Bram and Sid won the first meeting for New Haven on Cable Run. Providence swept the return match and took both races in each of the next two seasons before the Owls left the league."],
 ["owls","empire",null,null,
  "New Haven recruited from a New York league for its first season. Empire offered a practice match to its former teammates and both captains asked for a rematch on the ETL calendar."],
 ["meteors","foundry","Delaware Series","delaware",
  "Trenton and Philadelphia ran a weekly map exchange along the Delaware River. Each sent the other a new route to learn in ten minutes. Their first season in the North turned those evenings into preparation for points. Nell and Chips closed both matches on Driftwood in Fall 2023, the first 10–8 and the second 10–6."],
 ["meteors","empire",null,null,
  "The Trenton crew spent its first summer chasing Empire’s ghosts on a single dirt track. When both teams made the North, a matchup that had lived on the leaderboard finally got a race date."],
 ["royals","herons",null,null,
  "Richmond and Charleston used to split the cost of a practice server. Their drivers kept a running tally of the records held by each city and settled the score in head-to-head races."]
].map(([left,right,name,theme,origin,startYear])=>{
 const a=teamIndex[left],b=teamIndex[right]
 // A matchup may predate its official rivalry. Keep every meeting in the record.
 const shared=seasons.filter(s=>clubHistoryKey(s.clubs[a].id)===clubHistoryKey(left)&&clubHistoryKey(s.clubs[b].id)===clubHistoryKey(right))
 const years=shared.filter(s=>!startYear||s.year>=startYear)
 const games=shared.flatMap(s=>s.games.filter(m=>!m.scheduled&&m.teams.includes(a)&&m.teams.includes(b)).map(m=>({s,m}))).reverse()
 return {left,right,a,b,name,theme,origin,years,games,first:years[0],last:years.at(-1)}
})
const rivalryEditions=seasons.map(()=>rivalries)
function rivalryFor(a,b,s=season){
 return rivalryEditions[s.i].find(r=>r.years.includes(s)&&((r.a===a&&r.b===b)||(r.b===a&&r.a===b)))
}
const regularRivalry=(m,s=season)=>m.week<=regularWeeks&&rivalryFor(...m.teams,s)
function recordFor(n,r){
 const games=r.games
 const wins=games.filter(({m})=>m.winner===n).length
 return {games,wins,losses:games.length-wins}
}
// A replacement in the same slot starts a separate rivalry.
function opponentId(r,n,s=season){
 const era=r.years.includes(s)?s:r.last
 return era.clubs[r.a===n?r.b:r.a].id
}
function clubRivalries(n,s=season){
 const id=clubHistoryKey(s.clubs[n].id)
 const known=rivalryEditions[s.i].filter(r=>(clubHistoryKey(r.left)===id||clubHistoryKey(r.right)===id)&&r.first.i<=s.i)
 const active=known.filter(r=>r.years.includes(s)).sort((a,b)=>Number(!!b.name)-Number(!!a.name))
 const retired=known.filter(r=>r.last.i<s.i).sort((a,b)=>b.last.i-a.last.i)
 return {active,retired}
}
function selectedRival(n,id,s=season){
 const {active,retired}=clubRivalries(n,s)
 return [...active,...retired].find(r=>clubHistoryKey(opponentId(r,n,s))===clubHistoryKey(id))||active[0]
}
function rivalryTeamPath(n,opponent,s=season){
 return 'teams/'+s.clubs[n].id+'/rivalries/'+opponent
}
function seriesHistory(n,id){
 const {active,retired}=clubRivalries(n)
 const r=selectedRival(n,id)
 const other=r.a===n?r.b:r.a
 const {games,wins,losses}=recordFor(n,r)
 const choices=(list,past)=>list.map(pair=>{
  const c=(past?pair.last:season).clubs[teamIndex[opponentId(pair,n)]],record=recordFor(n,pair)
  const ended=past?`<small>Through ${pair.last.label}</small>`:''
  return `<a data-series="${c.id}" ${href(rivalryTeamPath(n,c.id))} ${pair===r?'aria-current="true"':''}>${teamMark(c.id)}<span>${c.name}</span><b>${record.games.length?record.wins+'–'+record.losses:'New'}</b>${ended}</a>`
 }).join('')
 const toolbar=`<div class="series-toolbar${retired.length?' has-retired':''}">
  <div class="series-choices" role="group" aria-label="Rivals this season">${choices(active,false)}</div>
  ${retired.length?`<div class="series-choices past-choices" role="group" aria-label="Retired rivals">
   <span class="past-label">Retired</span>${choices(retired,true)}
  </div>`:''}
  <a class="retired-link" ${href('league/retired')}>${retired.length?'All retired rivalries':'Retired rivalries'} ${icon('down')}</a>
 </div>`
 const results=games.map(({s,m})=>{
  const left=m.teams.indexOf(n)
  const score=[m.points[left],m.points[1-left]].join(' – ')
  const side=j=>`<span class="opponent ${m.winner===j?'won':''}">${j===n?s.clubs[j].name+teamMark(s.clubs[j].id):teamMark(s.clubs[j].id)+s.clubs[j].name}</span>`
  const stage=m.week===conferenceFinal?s.clubs[n].conf+' final':weekName(m.week)
  return `<button class="past-game" data-season="${s.slug}" data-game="${m.id}">
   <span class="meeting-time"><strong>${s.label}</strong><span>${fmt(m.date)} · ${stage}</span></span>
   <span class="pair">${side(n)}<b class="score">${score}</b>${side(other)}</span>
   <span class="meeting-result"><span class="outcome ${m.winner===n?'victory':'defeat'}">${m.winner===n?'W':'L'}</span><span class="view-match">Match details</span></span>
  </button>`
 }).join('')
 const side=j=>{
  const s=j===n||r.last.i>=season.i?season:r.last
  const c=s.clubs[j]
  return `<a class="series-side" ${href('teams/'+c.id,s)}><span>${c.name}</span><span class="series-logo">${teamMark(c.id)}</span></a>`
 }
 const playoffs=games.filter(({m})=>m.week>regularWeeks)
 const postWins=playoffs.filter(({m})=>m.winner===n).length
 const regularLabel=(wins-postWins)+'–'+(losses-playoffs.length+postWins)
 const breakdown=`<dl class="series-breakdown"><div><dt>Regular season</dt><dd>${regularLabel}</dd></div><div><dt>Playoffs</dt><dd>${playoffs.length?postWins+'–'+(playoffs.length-postWins):'No meetings'}</dd></div></dl>`
 const upcoming=season.upcoming&&r.years.includes(season)?season.games.filter(m=>m.scheduled&&m.teams.includes(n)&&m.teams.includes(other)):[]
 const upcomingList=upcoming.length?sectionTitle('Upcoming matches')+matchList(upcoming):''
 const first=games.at(-1)
 const title=r.name||'Head-to-head'
 const matchup={teams:[n,other]}
 return `<section class="series" aria-label="Rivalries">
  ${toolbar}
  <div class="panel series-summary">
   <div class="series-banner ${rivalryClass(r)}" ${rivalryTheme(r,matchup)}>
    ${rivalryScene(r,matchup)}
    <h2>${title}</h2>
    <div class="series-result">${side(n)}<div class="series-tally">${games.length?`<strong>${wins}</strong><span>–</span><strong>${losses}</strong>`:'<span>vs</span>'}</div>${side(other)}</div>
    <div class="series-caption">${games.length?(r.last===latest?'All-time record':'Final record')+' · '+games.length+(games.length===1?' meeting':' meetings'):'First meeting · '+fmt(upcoming[0].date,true)}</div>
   </div>
   <div class="series-copy"><div><h3>${games.length?'How it started':'New for Spring 2027'}</h3><p>${r.origin}</p>${r.last!==latest?'<small class="ended">Retired after '+r.last.label+'</small>':''}</div>${games.length?breakdown:''}</div>
  </div>
  ${upcomingList}
  ${games.length?sectionTitle('All meetings','<span class="round-type">'+(first.s===games[0].s?first.s.label:first.s.label+' – '+games[0].s.label)+'</span>')+'<div class="panel meeting-list">'+results+'</div>':''}
 </section>`
}

function retiredRivalries(){
 const ended=rivalries.filter(r=>r.last!==latest).sort((x,y)=>y.last.i-x.last.i||Number(!!y.name)-Number(!!x.name))
 const periods=[...new Set(ended.map(r=>r.last))]
 const group=s=>{
  const cards=ended.filter(r=>r.last===s).map(r=>{
   const a=s.clubs[r.a],b=s.clubs[r.b]
   const {wins,losses}=recordFor(r.a,r)
   const stage=r.name||(a.conf===b.conf?a.conf+' Conference':'Cross-conference')
   return `<a class="retired-pair" ${href(rivalryTeamPath(r.a,r.right,s),s)}>
    <span class="retired-marks">${teamMark(a.id)}${teamMark(b.id)}</span>
    <span class="retired-names"><strong>${a.name} vs ${b.name}</strong><span>${stage}</span></span>
    <span class="retired-record"><strong>${wins}–${losses}</strong>${icon('down')}</span>
   </a>`
  }).join('')
  return `<section class="retired-group"><h3>Ended in ${s.label}</h3><div class="retired-grid panel">${cards}</div></section>`
 }
 return `<section class="retired" id="retired">
  ${sectionTitle('Retired rivalries')}
  <p>These rivalries ended when one or both teams left the league. Select a matchup to see its final record and every meeting.</p>
  ${periods.map(group).join('')}
 </section>`
}
