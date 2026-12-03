set -e
B=https://hits.fayon14.workers.dev
S=$RANDOM
reg(){ curl -s -X POST $B/api/register -H 'content-type: application/json' -d "{\"name\":\"$1\",\"secret\":\"tradepass123\"}"; }
T1=$(reg "rt1$S"); T2=$(reg "rt2$S")
N1=$(echo $T1|python3 -c "import sys,json;print(json.load(sys.stdin)['name'])"); K1=$(echo $T1|python3 -c "import sys,json;print(json.load(sys.stdin)['token'])")
N2=$(echo $T2|python3 -c "import sys,json;print(json.load(sys.stdin)['name'])"); K2=$(echo $T2|python3 -c "import sys,json;print(json.load(sys.stdin)['token'])")
curl -s -X POST $B/api/pack -H "authorization: Bearer $K1" >/dev/null
curl -s -X POST $B/api/pack -H "authorization: Bearer $K2" >/dev/null
echo "t1=$N1 t2=$N2 (both ripped a pack)"
OFF=$(curl -s -X POST $B/api/trade -H "authorization: Bearer $K1" -H 'content-type: application/json' -d "{\"to\":\"$N2\",\"give\":[{\"uid\":\"$(curl -s $B/api/me -H "authorization: Bearer $K1" | python3 -c "import sys,json;print(json.load(sys.stdin)['col']['cards'][0]['uid'])")\"}],\"credit\":25}")
OID=$(echo "$OFF" | python3 -c "import sys,json;print(json.load(sys.stdin)['offer']['id'])")
CARDID=$(echo "$OFF" | python3 -c "import sys,json;o=json.load(sys.stdin)['offer']['give'][0];print(o['uid'])")
echo "offer $OID: card $CARDID + 25c to t2"
echo "t1 immediately after offer (no escrow expected):"
curl -s $B/api/me -H "authorization: Bearer $K1" | python3 -c "import sys,json;d=json.load(sys.stdin);c=d['col']['cards'];print(' credit',d['credit'],'cards',len(c),'offered card still here?',any(x['uid']=='$CARDID' for x in c))"
curl -s -X POST $B/api/trade/respond -H "authorization: Bearer $K2" -H 'content-type: application/json' -d "{\"id\":\"$OID\",\"action\":\"accept\",\"credit\":25}" >/dev/null
echo "t2 accepted with 25c counter — immediate reads:"
curl -s $B/api/me -H "authorization: Bearer $K1" | python3 -c "import sys,json;d=json.load(sys.stdin);c=d['col']['cards'];print(' t1: credit',d['credit'],'cards',len(c),'card gone?',not any(x['uid']=='$CARDID' for x in c))"
curl -s $B/api/me -H "authorization: Bearer $K2" | python3 -c "import sys,json;d=json.load(sys.stdin);c=d['col']['cards'];r=[x for x in c if x['uid']=='$CARDID'];print(' t2: credit',d['credit'],'cards',len(c),'card received?',bool(r),'full def intact?',bool(r and r[0].get('i') and r[0].get('n') is not None))"
echo "instant re-check (race window):"
curl -s $B/api/me -H "authorization: Bearer $K1" | python3 -c "import sys,json;c=json.load(sys.stdin)['col']['cards'];print(' t1 has $CARDID?',any(x['uid']=='$CARDID' for x in c),'(must be False)')"
echo "double-decline guard + second offer decline:"
OFF2=$(curl -s -X POST $B/api/trade -H "authorization: Bearer $K1" -H 'content-type: application/json' -d "{\"to\":\"$N2\",\"give\":[{\"uid\":\"$(curl -s $B/api/me -H "authorization: Bearer $K1" | python3 -c "import sys,json;print(json.load(sys.stdin)['col']['cards'][0]['uid'])")\"}],\"credit\":0}")
OID2=$(echo "$OFF2"|python3 -c "import sys,json;print(json.load(sys.stdin)['offer']['id'])")
C1B=$(curl -s $B/api/me -H "authorization: Bearer $K1" | python3 -c "import sys,json;print(len(json.load(sys.stdin)['col']['cards']))")
curl -s -X POST $B/api/trade/respond -H "authorization: Bearer $K2" -H 'content-type: application/json' -d "{\"id\":\"$OID2\",\"action\":\"decline\"}" >/dev/null
C1A=$(curl -s $B/api/me -H "authorization: Bearer $K1" | python3 -c "import sys,json;print(len(json.load(sys.stdin)['col']['cards']))")
echo " decline: t1 cards before=$C1B after=$C1A (must be equal, no moves on decline)"
curl -s -X POST $B/api/trade/respond -H "authorization: Bearer $K2" -H 'content-type: application/json' -d "{\"id\":\"$OID2\",\"action\":\"accept\"}" | python3 -c "import sys,json;d=json.load(sys.stdin);print(' second respond:',d.get('error','UNEXPECTED SUCCESS'))"
