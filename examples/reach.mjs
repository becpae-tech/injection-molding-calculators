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
const [project,releases,people,issues,pulls] = await Promise.all([
 read(''),read('/releases?per_page=30'),read('/contributors?per_page=100'),
 read('/issues?state=all&per_page=100'),read('/pulls?state=closed&per_page=100')
])
const assets = releases.flatMap(r => r.assets.map(a=>({
 version:r.tag_name, file:a.name, cumulativeDownloads:a.download_count
})))
console.log(JSON.stringify({
 at:new Date().toISOString(), repo, stars:project.stargazers_count, forks:project.forks_count,
 contributions:{
  contributors:people.length, commitsByListedContributors:people.reduce((sum,c)=>sum+c.contributions,0),
  issues:issues.filter(i=>!i.pull_request).length, mergedPullRequests:pulls.filter(p=>p.merged_at).length,
  possiblyTruncated:[people,issues,pulls].some(items=>items.length===100),
  scope:'First 100 contributors, first 100 issues including PRs before filtering and first 100 closed pull requests. Includes maintainers.'
 },
 assetRequests:assets.reduce((sum,a)=>sum+a.cumulativeDownloads,0),
 scope:'Up to 30 public releases. Cumulative asset requests, not users or installations.',
 assets, websiteVisits:null, demoClicks:null, searchImpressions:null
},null,2))
