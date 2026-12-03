set -e
B=https://hits.fayon14.workers.dev
S=$RANDOM
reg(){ curl -s -X POST $B/api/register -H 'content-type: application/json' -d "{\"name\":\"$1\",\"secret\":\"tradepass123\"}"; }
T1=$(reg "wt1$S"); T2=$(reg "wt2$S")
N1=$(echo $T1|python3 -c "import sys,json;print(json.load(sys.stdin)['name'])"); K1=$(echo $T1|python3 -c "import sys,json;print(json.load(sys.stdin)['token'])")
N2=$(echo $T2|python3 -c "import sys,json;print(json.load(sys.stdin)['name'])"); K2=$(echo $T2|python3 -c "import sys,json;print(json.load(sys.stdin)['token'])")
curl -s -X POST $B/api/pack -H "authorization: Bearer $K1" >/dev/null
curl -s -X POST $B/api/pack -H "authorization: Bearer $K2" >/dev/null
CID=$(curl -s $B/api/me -H "authorization: Bearer $K1" | python3 -c "import sys,json;print(json.load(sys.stdin)['col']['cards'][0]['uid'])")
OFF=$(curl -s -X POST $B/api/trade -H "authorization: Bearer $K1" -H 'content-type: application/json' -d "{\"to\":\"$N2\",\"give\":[{\"uid\":\"$CID\"}],\"credit\":0}")
OID=$(echo "$OFF" | python3 -c "import sys,json;print(json.load(sys.stdin)['offer']['id'])")
curl -s -X POST $B/api/trade/respond -H "authorization: Bearer $K2" -H 'content-type: application/json' -d "{\"id\":\"$OID\",\"action\":\"accept\",\"credit\":0}" >/dev/null
echo "accept #1 done; now accept AGAIN (double-fire convergence test):"
curl -s -X POST $B/api/trade/respond -H "authorization: Bearer $K2" -H 'content-type: application/json' -d "{\"id\":\"$OID\",\"action\":\"accept\",\"credit\":0}" >/dev/null || true
curl -s $B/api/me -H "authorization: Bearer $K1" | python3 -c "import sys,json;d=json.load(sys.stdin);c=d['col']['cards'];n=sum(1 for x in c if x['uid']=='$CID');print(' t1: cards',len(c),'copies of card:',n,'(want 0)')"
curl -s $B/api/me -H "authorization: Bearer $K2" | python3 -c "import sys,json;d=json.load(sys.stdin);c=d['col']['cards'];n=sum(1 for x in c if x['uid']=='$CID');print(' t2: cards',len(c),'copies of card:',n,'(want 1)')"
