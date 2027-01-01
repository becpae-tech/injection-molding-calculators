// Explicit maintainer command only. The SDK and offline demo never load this file.
const repo = 'becpae-tech/injection-molding-calculators'
async function read(path) {
 const response = await fetch('https://api.github.com/repos/'+repo+path, {
  headers: {Accept:'application/vnd.github+json'},
  signal: AbortSignal.timeout(15000)
 })
 if (!response.ok) throw Error('GitHub HTTP '+response.status)
 return response.json()
}
const [project,releases] = await Promise.all([read(''), read('/releases?per_page=30')])
const assets = releases.flatMap(r => r.assets.map(a=>({
 version:r.tag_name, file:a.name, cumulativeDownloads:a.download_count
})))
console.log(JSON.stringify({
 at:new Date().toISOString(), repo, stars:project.stargazers_count, forks:project.forks_count,
 scope:'Up to 30 public releases. Cumulative asset requests, not users or installations.',
 assets, websiteVisits:null, demoClicks:null, searchImpressions:null
},null,2))
