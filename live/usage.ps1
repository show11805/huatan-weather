param([string]$AccountId=$env:CLOUDFLARE_ACCOUNT_ID)
$ErrorActionPreference='Stop'
if($AccountId -notmatch '^[a-f0-9]{32}$'){throw 'Provide Cloudflare AccountId'}
$token=$env:CLOUDFLARE_API_TOKEN
if(!$token){
  $config=Join-Path $env:XDG_CONFIG_HOME '.wrangler/config/default.toml'
  $token=[regex]::Match((Get-Content $config -Raw),'oauth_token = "([^"]+)"').Groups[1].Value
}
if(!$token){throw 'Cloudflare analytics access required'}
$start=[DateTime]::UtcNow.ToString('yyyy-MM-dd')+'T00:00:00Z'
$query=@"
query { viewer { accounts(filter:{accountTag:"$AccountId"}) {
 workersInvocationsAdaptive(limit:1,filter:{datetime_geq:"$start"}){sum{requests}}
 durableObjectsInvocationsAdaptiveGroups(limit:1,filter:{datetime_geq:"$start"}){sum{requests}}
 d1AnalyticsAdaptiveGroups(limit:1,filter:{datetime_geq:"$start"}){sum{rowsRead rowsWritten}}
} } }
"@
$result=Invoke-RestMethod -Method Post https://api.cloudflare.com/client/v4/graphql -Headers @{Authorization="Bearer $token"} -ContentType application/json -Body (@{query=$query}|ConvertTo-Json)
if($result.errors){throw 'Analytics unavailable'}
$a=$result.data.viewer.accounts
function Show-HuatanUsage($name,$value,$limit){
 if($null -eq $value){throw "$name unavailable"}
 $pct=[Math]::Round(100*$value/$limit,3)
 "$name  $value / $limit  ($pct%)"
 if($pct -ge 80){Write-Warning "$name reached 80%";$script:warned=$true}
}
Show-HuatanUsage 'Workers' $a.workersInvocationsAdaptive.sum.requests 100000
Show-HuatanUsage 'Durable Objects requests' $a.durableObjectsInvocationsAdaptiveGroups.sum.requests 100000
Show-HuatanUsage 'D1 reads' $a.d1AnalyticsAdaptiveGroups.sum.rowsRead 5000000
Show-HuatanUsage 'D1 writes' $a.d1AnalyticsAdaptiveGroups.sum.rowsWritten 100000
$dbs=Invoke-RestMethod "https://api.cloudflare.com/client/v4/accounts/$AccountId/d1/database?per_page=10" -Headers @{Authorization="Bearer $token"}
Show-HuatanUsage 'D1 storage bytes' ($dbs.result|Measure-Object file_size -Sum).Sum 5000000000
Show-HuatanUsage 'D1 databases' $dbs.result.Count 10
$db=($dbs.result | Where-Object name -eq 'huatan-observations-v4').uuid
if(!$db){throw 'Weather database unavailable'}
$sql="SELECT (SELECT t FROM poll WHERE id=2) alarm, (SELECT MAX(t) FROM readings WHERE station='72G600') observed"
$state=(Invoke-RestMethod "https://api.cloudflare.com/client/v4/accounts/$AccountId/d1/database/$db/query" -Method Post -Headers @{Authorization="Bearer $token"} -ContentType application/json -Body (@{sql=$sql}|ConvertTo-Json)).result[0].results[0]
$now=[DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
$health=[pscustomobject]@{alarm=$state.alarm;observed=$state.observed;clockOK=($now-$state.alarm -lt 660000);fresh=($now-$state.observed -lt 1200000)}
$health
if(!$health.clockOK -or !$health.fresh -or $script:warned){throw 'Review quota or weather health'}
