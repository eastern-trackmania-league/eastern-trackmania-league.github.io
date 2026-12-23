(async()=>{
 const r=await fetch('https://eastern-trackmania-league.bluishbud128.chatgpt.site/public-results.json',{credentials:'omit',cache:'no-store'})
 if(!r.ok)throw Error()
 globalThis.ETL_RESULTS=await r.json()
 for(const src of ['league.js', 'marks.js', 'rivalries.js', 'panoramas.js', 'finals.js', 'our-league.js', 'nationals.js', 'app.js?v=c69e856ab8']){
   await new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    script.src=src
    script.onload=resolve
    script.onerror=reject
    document.body.append(script)
   })
 }
})().catch(()=>{
 const link=document.createElement('a')
 link.href='https://eastern-trackmania-league.bluishbud128.chatgpt.site/'+location.hash
 link.textContent='Open the league on the original site'
 document.body.prepend(link)
})
