set -e
B=https://hits.fayon14.workers.dev
S=$RANDOM
T1=$(curl -s -X POST $B/api/register -H 'content-type: application/json' -d "{\"name\":\"tradet1$S\",\"secret\":\"tradepass123\"}")
T2=$(curl -s -X POST $B/api/register -H 'content-type: application/json' -d "{\"name\":\"tradet2$S\",\"secret\":\"tradepass123\"}")
N1=$(echo $T1 | python3 -c "import sys,json;print(json.load(sys.stdin)['name'])"); K1=$(echo $T1 | python3 -c "import sys,json;print(json.load(sys.stdin)['token'])")
N2=$(echo $T2 | python3 -c "import sys,json;print(json.load(sys.stdin)['name'])"); K2=$(echo $T2 | python3 -c "import sys,json;print(json.load(sys.stdin)['token'])")
echo "t1=$N1 t2=$N2 (both start 150c)"
for K in $K1 $K2; do curl -s -X POST $B/api/pack -H "authorization: Bearer $K" > /dev/null; done
COL=$(curl -s $B/api/me -H "authorization: Bearer $K1")
echo "$COL" | python3 -c "import sys,json;d=json.load(sys.stdin);c=d['col']['cards'];print('t1 after pack: credit',d['credit'],'cards',len(c))"
UID1=$(echo "$COL" | python3 -c "import sys,json;print(json.load(sys.stdin)['col']['cards'][0]['uid'])")
OFF=$(curl -s -X POST $B/api/trade -H "authorization: Bearer $K1" -H 'content-type: application/json' -d "{\"to\":\"$N2\",\"give\":[{\"uid\":\"$UID1\"}],\"credit\":25}")
OID=$(echo "$OFF" | python3 -c "import sys,json;print(json.load(sys.stdin)['offer']['id'])")
echo "t1 offered card $UID1 + 25c, offer id $OID"
echo "t2 incoming:"; curl -s $B/api/trades -H "authorization: Bearer $K2" | python3 -c "import sys,json;d=json.load(sys.stdin);print(' open incoming:',[o['id'] for o in d['in']])"
curl -s $B/api/me -H "authorization: Bearer $K1" | python3 -c "import sys,json;d=json.load(sys.stdin);c=d['col']['cards'];print('t1 after offer: credit',d['credit'],'cards',len(c),'offered card gone?',not any(x['uid']=='$UID1' for x in c))"
curl -s -X POST $B/api/trade/respond -H "authorization: Bearer $K2" -H 'content-type: application/json' -d "{\"id\":\"$OID\",\"action\":\"accept\",\"credit\":25}" > /dev/null
echo "t2 accepted with 25c"
curl -s $B/api/me -H "authorization: Bearer $K1" | python3 -c "import sys,json;d=json.load(sys.stdin);print('t1 final: credit',d['credit'],'cards',len(d['col']['cards']))"
curl -s $B/api/me -H "authorization: Bearer $K2" | python3 -c "import sys,json;d=json.load(sys.stdin);c=d['col']['cards'];print('t2 final: credit',d['credit'],'cards',len(c),'received the offered card?',any(x['uid']=='$UID1' for x in c))"
echo "decline path test:"
OFF2=$(curl -s -X POST $B/api/trade -H "authorization: Bearer $K1" -H 'content-type: application/json' -d "{\"to\":\"$N2\",\"give\":[{\"uid\":\"$(curl -s $B/api/me -H "authorization: Bearer $K1" | python3 -c "import sys,json;print(json.load(sys.stdin)['col']['cards'][0]['uid'])")\"}],\"credit\":0}")
OID2=$(echo "$OFF2" | python3 -c "import sys,json;print(json.load(sys.stdin)['offer']['id'])")
curl -s -X POST $B/api/trade/respond -H "authorization: Bearer $K2" -H 'content-type: application/json' -d "{\"id\":\"$OID2\",\"action\":\"decline\"}" > /dev/null
curl -s $B/api/me -H "authorization: Bearer $K1" | python3 -c "import sys,json;d=json.load(sys.stdin);print('t1 after decline: cards back?',len(d['col']['cards']),'credit',d['credit'])"
