set -e
B=https://hits.fayon14.workers.dev
echo "== health ==" && curl -s $B/health; echo
echo "== cards ==" && curl -s $B/api/cards | python3 -c "import json,sys;d=json.load(sys.stdin);print('ver',d['ver'],'cards',len(d['cards']))"
S1=$((RANDOM))
curl -s -X POST $B/api/register -H 'Content-Type: application/json' -d "{\"name\":\"rt$S1\",\"secret\":\"secretpass99\"}" > /dev/null
curl -s -X POST $B/api/register -H 'Content-Type: application/json' -d "{\"name\":\"rt2$S1\",\"secret\":\"secretpass99\"}" > /dev/null
TA=$(curl -s -X POST $B/api/login -H 'Content-Type: application/json' -d "{\"name\":\"rt$S1\",\"secret\":\"secretpass99\"}" | python3 -c "import json,sys;print(json.load(sys.stdin)['token'])")
TB=$(curl -s -X POST $B/api/login -H 'Content-Type: application/json' -d "{\"name\":\"rt2$S1\",\"secret\":\"secretpass99\"}" | python3 -c "import json,sys;print(json.load(sys.stdin)['token'])")
echo "users rt$S1 rt2$S1"
echo "== mailday + 5-pack burst (save hardening: no cards may be lost) =="
curl -s -X POST $B/api/mailday -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d '{}' | python3 -c "import json,sys;d=json.load(sys.stdin);print('mailday +'+str(d['pay']),'streak',d['streak'])"
for i in 1 2 3 4 5; do
  curl -s -X POST $B/api/pack -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d '{}' | python3 -c "
import json,sys
d=json.load(sys.stdin)
if 'error' in d: print('pack',\"$i\",'ERROR',d['error'])
else: print('pack',\"$i\",'pulled',len(d['pulled']),'credit',d['me']['credit'],'cards',len(d['me']['col']['cards']))"
done
echo "-- settled state after burst (expect 13 cards, credit 330-500) --"
curl -s $B/api/me -H "Authorization: Bearer $TA" | python3 -c "import json,sys;d=json.load(sys.stdin);print('credit',d['credit'],'cards',len(d['col']['cards']),'pitL',d['pitL'],'pitN',d['pitN'])"
echo "== rt2: mailday + 2 packs =="
curl -s -X POST $B/api/mailday -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d '{}' > /dev/null
for i in 1 2; do curl -s -X POST $B/api/pack -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d '{}' > /dev/null; done
echo "== jobs (15s shift) =="
curl -s -X POST $B/api/job/start -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d '{"id":"sort"}' | python3 -c "import json,sys;d=json.load(sys.stdin);a=d['active'];print('sort shift, ready in',round((a['ready']-d['now'])/1000),'s, pay',a['pay'])"
sleep 17
curl -s -X POST $B/api/job/claim -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d '{}' | python3 -c "import json,sys;d=json.load(sys.stdin);print('claimed +'+str(d['pay']),'credit',d['me']['credit'],'cards',len(d['me']['col']['cards']))"
echo "== market =="
CID=$(curl -s $B/api/me -H "Authorization: Bearer $TA" | python3 -c "import json,sys;print(json.load(sys.stdin)['col']['cards'][0]['uid'])")
LID=$(curl -s -X POST $B/api/market/list -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d "{\"uid\":\"$CID\",\"ask\":80}" | python3 -c "import json,sys;print(json.load(sys.stdin)['listing']['id'])")
echo "listing $LID"
echo "-- double-list guard --"
curl -s -X POST $B/api/market/list -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d "{\"uid\":\"$CID\",\"ask\":90}"; echo
echo "-- rt2 buys --"
curl -s -X POST $B/api/market/buy -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d "{\"id\":\"$LID\"}" | python3 -c "import json,sys;d=json.load(sys.stdin);print('bought',d['bought']['card']['i'],'for',d['bought']['ask'],'credit',d['me']['credit'],'cards',len(d['me']['col']['cards']))"
echo "-- seller net +76 of 80 --"
curl -s $B/api/me -H "Authorization: Bearer $TA" | python3 -c "import json,sys;d=json.load(sys.stdin);print('credit',d['credit'],'cards',len(d['col']['cards']))"
echo "-- feed --"
curl -s $B/api/econ -H "Authorization: Bearer $TA" | python3 -c "import json,sys;d=json.load(sys.stdin);print(d['feed'])"
echo "== trade regression (rt sends rt2 an offer, rt2 accepts) =="
T2=$(curl -s $B/api/me -H "Authorization: Bearer $TA" | python3 -c "import json,sys;print(json.load(sys.stdin)['col']['cards'][0]['uid'])")
OFF=$(curl -s -X POST $B/api/offer -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d "{\"to\":\"rt2$S1\",\"give\":[\"$T2\"],\"credit\":0,\"want\":0}" | python3 -c "import json,sys;print(json.load(sys.stdin)['offer']['id'])")
curl -s -X POST $B/api/offer/respond -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d "{\"id\":\"$OFF\",\"answer\":\"accept\"}" | python3 -c "import json,sys;d=json.load(sys.stdin);print('trade accepted, rt2 cards',len(d['me']['col']['cards']))"
echo "== econ summary =="
curl -s $B/api/econ -H "Authorization: Bearer $TA" | python3 -c "
import json,sys
d=json.load(sys.stdin)
print('highest:',sorted(d['p'].items(),key=lambda x:-x[1])[:4])
print('lowest:',sorted(d['p'].items(),key=lambda x:x[1])[:4])
print('movers:',d['m'])"
