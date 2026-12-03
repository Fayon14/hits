set -e
B=https://hits.fayon14.workers.dev
S3=$((RANDOM))
curl -s -X POST $B/api/register -H 'Content-Type: application/json' -d "{\"name\":\"mz$S3\",\"secret\":\"secretpass99\"}" > /dev/null
curl -s -X POST $B/api/register -H 'Content-Type: application/json' -d "{\"name\":\"mz2$S3\",\"secret\":\"secretpass99\"}" > /dev/null
TA=$(curl -s -X POST $B/api/login -H 'Content-Type: application/json' -d "{\"name\":\"mz$S3\",\"secret\":\"secretpass99\"}" | python3 -c "import json,sys;print(json.load(sys.stdin)['token'])")
TB=$(curl -s -X POST $B/api/login -H 'Content-Type: application/json' -d "{\"name\":\"mz2$S3\",\"secret\":\"secretpass99\"}" | python3 -c "import json,sys;print(json.load(sys.stdin)['token'])")
echo "users mz$S3 mz2$S3"
# settle both accounts: mailday + 2 packs each, then wait for propagation
for T in $TA $TB; do
 curl -s -X POST $B/api/mailday -H "Authorization: Bearer $T" -H 'Content-Type: application/json' -d '{}' > /dev/null
 curl -s -X POST $B/api/pack -H "Authorization: Bearer $T" -H 'Content-Type: application/json' -d '{}' > /dev/null
 curl -s -X POST $B/api/pack -H "Authorization: Bearer $T" -H 'Content-Type: application/json' -d '{}' > /dev/null
done
sleep 12
getcards(){ curl -s $B/api/me -H "Authorization: Bearer $1" | python3 -c "
import json,sys
d=json.load(sys.stdin)
cs=d.get('col',{}).get('cards',[])
print(d.get('credit'),len(cs),(cs[0]['uid'] if cs else ''))"; }
echo -n "mz1 settled: "; getcards $TA
echo -n "mz2 settled: "; getcards $TB
echo "== market: list, guards, buy =="
CID=$(getcards $TA | awk '{print $3}')
LID=$(curl -s -X POST $B/api/market/list -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d "{\"uid\":\"$CID\",\"ask\":80}" | python3 -c "import json,sys;print(json.load(sys.stdin)['listing']['id'])")
echo "listed $LID"
echo -n "double-list guard: "; curl -s -X POST $B/api/market/list -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d "{\"uid\":\"$CID\",\"ask\":90}"; echo
sleep 10
curl -s -X POST $B/api/market/buy -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d "{\"id\":\"$LID\"}" | python3 -c "import json,sys;d=json.load(sys.stdin);print('mz2 bought',d['bought']['card']['i'],'for',d['bought']['ask'],'credit',d['me']['credit'],'cards',len(d['me']['col']['cards']))"
sleep 10
echo -n "mz1 after sale (expect 230+76=306 credit, 9 cards): "; getcards $TA
echo -n "own-listing guard: "; LID2=$(curl -s -X POST $B/api/market/list -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d "{\"uid\":\"$(getcards $TB | awk '{print $3}')\",\"ask\":60}" | python3 -c "import json,sys;print(json.load(sys.stdin)['listing']['id'])"); curl -s -X POST $B/api/market/buy -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d "{\"id\":\"$LID2\"}"; echo
echo "== trade regression =="
T2=$(getcards $TA | awk '{print $3}')
OFF=$(curl -s -X POST $B/api/offer -H "Authorization: Bearer $TA" -H 'Content-Type: application/json' -d "{\"to\":\"mz2$S3\",\"give\":[\"$T2\"],\"credit\":0,\"want\":0}" | python3 -c "import json,sys;print(json.load(sys.stdin)['offer']['id'])")
sleep 8
curl -s -X POST $B/api/trade/respond -H "Authorization: Bearer $TB" -H 'Content-Type: application/json' -d "{\"id\":\"$OFF\",\"action\":\"accept\",\"give\":[],\"credit\":0}" | python3 -c "import json,sys;d=json.load(sys.stdin);print('accepted, mz2 cards',len(d['me']['col']['cards']))" || echo "accept retry needed"
echo "== econ =="
curl -s $B/api/econ -H "Authorization: Bearer $TA" | python3 -c "
import json,sys
d=json.load(sys.stdin)
print('highest:',sorted(d['p'].items(),key=lambda x:-x[1])[:4])
print('lowest:',sorted(d['p'].items(),key=lambda x:x[1])[:4])
print('movers:',d['m'])
print('feed:',d['feed'][:2])"
