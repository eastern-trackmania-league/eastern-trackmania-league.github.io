// The same art runs from edge to edge on match rows and series headers.
const clubInk=['#f5aa1c','#af1741','#08789b','#247557','#6638b9','#b42035','#dc6220','#264776','#901638','#7642a3','#d47b3d','#188794','#de253e','#07784c','#0b84af','#ff3889']
const identityInk={owls:'#623298',meteors:'#dc4927',surge:'#039fd1'}
const rivalryClass=r=>r.theme?'landscape '+r.theme:'track-stripe'
function rivalryTheme(r,m){
 const ink=n=>identityInk[season.clubs[n].id]||clubInk[n]
 return `style="--home:${ink(m.teams[0])};--away:${ink(m.teams[1])}"`
}
function rivalryScene(r,m){
 const flip=r.theme&&r.theme!=='throttle'&&m.teams[0]!==r.a?' flip':''
 return `<span class="panorama${flip}" aria-hidden="true"></span>`
}
