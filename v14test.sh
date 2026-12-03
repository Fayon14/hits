set -e
B=https://hits.fayon14.workers.dev
S1=$((RANDOM))
curl -s -X POST $B/api/register -H 'Content-Type: application/json' -d "{\"name\":\"mkt$S1\",\"secret\":\"secretpass99\"}" > /dev/null
curl -s -X POST $B/api/register -H 'Content-Type: application/json' -d "{\"name\":\"mkt2$S1\",\"secret\":\"secretpass99\"}" > /dev/null
TA=$(curl -s -X POST $B/api/login -H 'Content-Type: application/json' -d "{\"name\":\"mkt$S1\",\"secret\":\"secretpass99\"}" | python3 -c "import json,sys;print(json.load(sys.stdin)['token'])")
TB=$(curl -s -X POST $B/api/login -H 'Content-Type: application/json' -d "{\"name\":\"mkt2$S1\",\"secret\":\"secretpass99\"}" | python3 -c "import json,sys;print(json.load(sys.stdin)['token'])")
echo "users: mkt$S1 mkt2$S1"
curl -s -X POST $B/api/mailday -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d '{}' > /dev/null
curl -s -X POST $B/api/mailday -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d '{}' > /dev/null
for i in 1 2; do curl -s -X POST $B/api/pack -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d '{}' > /dev/null; curl -s -X POST $B/api/pack -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d '{}' > /dev/null; done
echo "== jobs =="
curl -s $B/api/jobs -H "Authorization: Bearer $TA" | python3 -c "import json,sys;d=json.load(sys.stdin);print([(j['id'],j['pay']) for j in d['jobs']])"
curl -s -X POST $B/api/job/start -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d '{"id":"sort"}' | python3 -c "import json,sys;d=json.load(sys.stdin);a=d['active'];print('started sort, ready in',round((a['ready']-d['now'])/1000),'s')"
echo "-- claim too early (expect Shift not over yet) --"
curl -s -X POST $B/api/job/claim -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d '{}'; echo
echo "-- waiting 130s --"
sleep 130
echo "-- claim now (expect +15) --"
curl -s -X POST $B/api/job/claim -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d '{}' | python3 -c "import json,sys;d=json.load(sys.stdin);print('claimed',d['done']['id'],'pay',d['done']['pay'],'credit',d['me']['credit'])"
echo "-- credit persisted? --"
curl -s $B/api/me -H "Authorization: Bearer $TA" | python3 -c "import json,sys;d=json.load(sys.stdin);print('A credit',d['credit'])"
echo "== market =="
CID=$(curl -s $B/api/me -H "Authorization: Bearer $TA" | python3 -c "import json,sys;print(json.load(sys.stdin)['col']['cards'][0]['uid'])")
LID=$(curl -s -X POST $B/api/market/list -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d "{\"uid\":\"$CID\",\"ask\":80}" | python3 -c "import json,sys;print(json.load(sys.stdin)['listing']['id'])")
echo "listing $LID"
echo "-- double list same card (expect error) --"
curl -s -X POST $B/api/market/list -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d "{\"uid\":\"$CID\",\"ask\":90}"; echo
echo "-- B buys --"
curl -s -X POST $B/api/market/buy -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d "{\"id\":\"$LID\"}" | python3 -c "import json,sys;d=json.load(sys.stdin);print('bought',d['bought']['card']['i'],'for',d['bought']['ask'],'B credit',d['me']['credit'],'B cards',len(d['me']['col']['cards']))"
echo "-- A credit (expect +76 of 80) --"
curl -s $B/api/me -H "Authorization: Bearer $TA" | python3 -c "import json,sys;d=json.load(sys.stdin);print('A credit',d['credit'],'A cards',len(d['col']['cards']))"
echo "-- feed --"
curl -s $B/api/econ -H "Authorization: Bearer $TA" | python3 -c "import json,sys;d=json.load(sys.stdin);print('feed:',d['feed'])"
echo "-- double buy fails --"
curl -s -X POST $B/api/market/buy -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d "{\"id\":\"$LID\"}"; echo
echo "-- own-listing guard --"
CIDB=$(curl -s $B/api/me -H "Authorization: Bearer $TB" | python3 -c "import json,sys;print(json.load(sys.stdin)['col']['cards'][0]['uid'])")
L2=$(curl -s -X POST $B/api/market/list -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d "{\"uid\":\"$CIDB\",\"ask\":40}" | python3 -c "import json,sys;print(json.load(sys.stdin)['listing']['id'])")
curl -s -X POST $B/api/market/buy -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d "{\"id\":\"$L2\"}"; echo
echo "== econ summary =="
curl -s $B/api/econ -H "Authorization: Bearer $TA" | python3 -c "
import json,sys
d=json.load(sys.stdin)
top=sorted(d['p'].items(),key=lambda x:-x[1])[:4]
low=sorted(d['p'].items(),key=lambda x:x[1])[:4]
print('highest:',top)
print('lowest:',low)
print('movers:',d['m'])"
