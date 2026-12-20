function league(){
 const region=c=>c==='North'?'New England and the Mid-Atlantic, from Portland, Maine, to Baltimore, Maryland.':'Washington, D.C., Virginia, the Carolinas, Georgia and Florida.'
 const opened=season.games[0],final=season.games.at(-1)
 const division=conf=>`<section class="panel region">${confHead(conf)}<p>${region(conf)}</p><div class="region-teams">${sortedTeams.filter(c=>c.conf===conf).map(c=>team(c.idx)).join('')}</div></section>`
 return toolsBar('Our League',formatBtn)+`
 <section class="mission panel">
  <div><h2>Our mission</h2>
  <p>Give East Coast drivers a place to find teammates, share racing lines and compete for their home cities.</p>
  <p>The Eastern Amateur Trackmania League (ETL) began in Fall 2022. In our community-made league, teams from Maine to Florida race on the same map packs as the Pacific Amateur Trackmania League.</p></div>
  <div class="season-facts"><h3>${season.label}</h3><p>${fmt(opened.date)} – ${fmt(final.date,true)}</p>
  ${stats([['Teams',clubs.length],['Drivers',Object.keys(season.drivers).length],['Matches',season.games.length]])}</div>
 </section>
 ${sectionTitle('Two conferences','<a class="league-link" '+href('teams')+'>Team rosters</a>')}
 <div class="conference-grid">${confs.map(division).join('')}</div>
 ${sectionTitle('How the season works')}
 <div class="panel rules-list">
  <section><h3>Four drivers, one captain</h3><p>Each captain picks two drivers to start each match. Coaches and all four drivers study replays together before race day. A <span class="captain-mark" aria-label="captain">C</span> next to a name identifies the captain for that season.</p><a class="league-link" ${href('drivers/captains')}>Meet the captains</a></section>
  <section><h3>22 regular-season matches</h3><p>Teams race on Wednesdays and Saturdays over 14 weeks. They meet their seven conference opponents twice and each of the other eight teams once. Each team has two or three special rivals.</p><div class="actions"><a ${href('matches')}>${!seedsSet(season)?'Match schedule':'Match results'}</a><a ${href('matches/rivalries')}>Rivalry games</a></div></section>
  <section><h3>Road to the title</h3><p>The top four in each conference qualify for the playoffs. Quarterfinals and conference finals are best of five. North and South champions meet in a best-of-seven grand final.</p><a class="league-link" ${href('playoffs')}>${!seedsSet(season)?'Playoffs':'Playoff bracket'}</a></section>
 </div>
 ${retiredRivalries()}`
}
