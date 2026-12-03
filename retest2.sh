set -e
B=https://hits.fayon14.workers.dev
S2=$((RANDOM))
curl -s -X POST $B/api/register -H 'Content-Type: application/json' -d "{\"name\":\"rv$S2\",\"secret\":\"secretpass99\"}" > /dev/null
curl -s -X POST $B/api/register -H 'Content-Type: application/json' -d "{\"name\":\"rv2$S2\",\"secret\":\"secretpass99\"}" > /dev/null
TA=$(curl -s -X POST $B/api/login -H 'Content-Type: application/json' -d "{\"name\":\"rv$S2\",\"secret\":\"secretpass99\"}" | python3 -c "import json,sys;print(json.load(sys.stdin)['token'])")
TB=$(curl -s -X POST $B/api/login -H 'Content-Type: application/json' -d "{\"name\":\"rv2$S2\",\"secret\":\"secretpass99\"}" | python3 -c "import json,sys;print(json.load(sys.stdin)['token'])")
echo "users rv$S2 rv2$S2"
state(){ curl -s $B/api/me -H "Authorization: Bearer $1" | python3 -c "import json,sys;d=json.load(sys.stdin);print('credit',d.get('credit'),'cards',len(d.get('col',{}).get('cards',[])))"; }
echo "== burst: mailday + 2 packs (230 -> 30, 10 cards) =="
curl -s -X POST $B/api/mailday -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d '{}' > /dev/null
curl -s -X POST $B/api/pack -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d '{}' > /dev/null
curl -s -X POST $B/api/pack -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d '{}' > /dev/null
echo "-- settled state (3 spaced reads, then 8s wait, final): --"
state $TA; sleep 2; state $TA; sleep 2; state $TA
sleep 8; echo -n "final: "; state $TA
echo "== rt2: mailday + 2 packs =="
curl -s -X POST $B/api/mailday -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d '{}' > /dev/null
curl -s -X POST $B/api/pack -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d '{}' > /dev/null
curl -s -X POST $B/api/pack -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d '{}' > /dev/null
sleep 6; echo -n "rt2 settled: "; state $TB
echo "== job claim with polling =="
curl -s -X POST $B/api/job/start -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d '{"id":"sort"}' | python3 -c "import json,sys;d=json.load(sys.stdin);a=d['active'];print('shift',a['id'],'ready in',round((a['ready']-d['now'])/1000),'s')"
for i in 1 2 3 4 5 6 7 8; do
  sleep 3
  R=$(curl -s -X POST $B/api/job/claim -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d '{}')
  OK=$(echo "$R" | python3 -c "import json,sys;d=json.load(sys.stdin);print('ok' if 'pay' in d else 'wait:'+d.get('error','?'))" 2>/dev/null || echo "raw:$R")
  echo "try $i: $OK"
  case "$OK" in ok*) break;; esac
done
echo "== market =="
CID=$(curl -s $B/api/me -H "Authorization: Bearer $TA" | python3 -c "import json,sys;print(json.load(sys.stdin)['col']['cards'][0]['uid'])")
LID=$(curl -s -X POST $B/api/market/list -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d "{\"uid\":\"$CID\",\"ask\":80}" | python3 -c "import json,sys;print(json.load(sys.stdin)['listing']['id'])")
echo "listed $LID"
echo -n "double-list guard: "; curl -s -X POST $B/api/market/list -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d "{\"uid\":\"$CID\",\"ask\":90}"; echo
curl -s -X POST $B/api/market/buy -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d "{\"id\":\"$LID\"}" | python3 -c "import json,sys;d=json.load(sys.stdin);print('rt2 bought',d['bought']['card']['i'],'credit',d['me']['credit'],'cards',len(d['me']['col']['cards']))"
sleep 8; echo -n "rt1 settled after sale (+76): "; state $TA
echo "== trade regression =="
T2=$(curl -s $B/api/me -H "Authorization: Bearer $TA" | python3 -c "import json,sys;print(json.load(sys.stdin)['col']['cards'][0]['uid'])")
OFF=$(curl -s -X POST $B/api/offer -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d "{\"to\":\"rv2$S2\",\"give\":[\"$T2\"],\"credit\":0,\"want\":0}" | python3 -c "import json,sys;print(json.load(sys.stdin)['offer']['id'])")
curl -s -X POST $B/api/offer/respond -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d "{\"id\":\"$OFF\",\"answer\":\"accept\"}" | python3 -c "import json,sys;d=json.load(sys.stdin);print('accepted, rt2 cards',len(d['me']['col']['cards']))"
echo "== econ =="
curl -s $B/api/econ -H "Authorization: Bearer $TA" | python3 -c "
import json,sys
d=json.load(sys.stdin)
print('highest:',sorted(d['p'].items(),key=lambda x:-x[1])[:4])
print('lowest:',sorted(d['p'].items(),key=lambda x:x[1])[:4])
print('movers:',d['m'])
print('feed:',d['feed'][:2])"
