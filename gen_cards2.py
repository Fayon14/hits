import json, random, collections, re
R = random.Random(20261204)
cards = json.load(open('cards1050.json'))
FAMS = ['FM','BS','AC','DI','RS','DN']

# keyword values + canonical ability text from the existing set
m = re.search(r'KWV=\{([^}]*)\}', open('worker.js').read())
KWV = {}
for part in m.group(1).split(','):
    k,v = part.rsplit(':',1)
    KWV[k.strip().strip("'")] = int(v)
kw2ab = collections.defaultdict(list)
for c in cards: kw2ab[c['kw']].append(c['ab'])
kw2ab = {k: sorted(v)[0] for k,v in kw2ab.items()}
KWV = {k:v for k,v in KWV.items() if k in kw2ab}  # only keywords with canonical ability text

ADJ = {
 'FM': ['Estate Sale','Swap Meet','Bargain Bin','Discount','Markdown','Yard Sale','Thrift Store','Secondhand','Pre-Owned','Clearance','Closeout','Vintage','Used','Refurbished','As-Is','No-Refund','Price-Sticker','Layaway','Rain Check','Hand-Me-Down','Flea Circus','Peddler','Haggler','Coupon','Receipt','Shopping Cart','Dollar Bin','Free Box','Antique','Knockoff','Garage Sale','Trunk Sale','Wholesale','Overstock','Store Credit','Cash Only','Curbside','Mismatched Sock','Lost-And-Found','Sticker-Shock','Half-Price','Barter-Only','Dust-Covered','Attic Fresh','Estate Find'],
 'BS': ['Kickflip','Ollie','Grind Rail','Half-Pipe','Wax','Fakie','Nollie','Heelflip','Pop Shove-It','Manual','Bank','Ledge','Curb','Vert','Bowl','Rail','Deck','Truck','Bearing','Griptape','Tail Whip','Blunt Slide','Nose Grab','Melon','Benihana','Wallride','Powerslide','Skatepark','Coping','Drop-In','Transition','Session','Steez','Bail','Dust','Concrete','Quarter Pipe','Flat Bank','Stair Set','Hubba','A-Frames','Spine Ramp','Cracked Pavement','Chain Link'],
 'AC': ['High Score','Joystick','Pixel','Token','Coin-Op','Insert Coin','Cabinet','Screen Burn','Combo','Extra Life','Power-Up','Marquee','Dip Switch','Attract Mode','Combo Breaker','Arcade','Pinball','Claw Machine','Air Hockey','Skee Ball','Ticket Taker','Prize Counter','Continue','Game Over','Blitter','Raster','Chiptune','CRT','Quarters','Leaderboard','Reset Button','Boss Fight','Save Point','Turbo','Warp Zone','Two-Player','Invincibility','Cartridge','D-Pad','Start Button','High Streak','Time Attack','Cheat Code','Eight Bit','Sixteen Bit'],
 'DI': ['Drive-In','Popcorn','Matinee','Static','Midnight','Double Feature','Concession','Projector','Intermission','Grindhouse','B-Movie','Creature Feature','Late Show','Glow Screen','Speaker Pole','Ticket Booth','Snack Bar','Coming Soon','Third Feature','Newsreel','Cartoon Short','Serial','Cliffhanger','Marquee Bulb','Usher','Projection Booth','Back Row','Front Row','Balcony','Spotlight','Monster Mash','Kaiju','Slime','B Movie','Sunday Matinee','Rerun','Fog Machine','Cracked Lens','Reel Change','Terrace Seating','Last Showing','Sold-Out Screen','Trailer Reel','Sticky Floor'],
 'RS': ['B-Side','Vinyl','Needle','Encore','Bootleg','Liner Notes','Wax','Groove','Turntable','45 RPM','33 RPM','Cassette','Boombox','Mixtape','Jukebox','Reverb','Tremolo','Fuzz Pedal','Air Guitar','Power Chord','Riff','Loop Pedal','Bass Line','Hi-Hat','Drop Needle','Scratch','Remix','One-Hit','Chart Topper','Static Hymn','Crooner','Motown','Doo-Wop','Gospel Soul','Tin Pan','Shelf Copy','First Pressing','Warped Copy','Sleeve Worn','Promo Only','Radio Edit','Deep Cut','Store Copy','Gold Record'],
 'DN': ['Bottomless Cup','Blue Plate','Meatloaf','Pie','Stack of Pancakes','Milkshake','Fry','Burger','Griddle','Coffee Refill','Hash Brown','Corners Booth','Neon Sign','Lemonade','Tuna Melt','Patty Melt','Onion Ring','Cherry Coke','Float','Sundae','Waffle','Bacon','Eggs Over','Toast','Jelly','Syrup','Ketchup','Napkin Dispenser','Tip Jar','Check Please','Open 24 Hours','Night Shift','Gravy','Coleslaw','Pastrami','Counter Seat','Wheel of Pie','Straw Hat','Split the Check','House Blend','Bottom Shelf','Spinny Stool','Free Refill','Platinum Plate'],
}
NOUN = {
 'FM': ['Goblin','Gremlin','Troll','Wizard','Phantom','Sasquatch','Bandit','Baron','Duchess','Whelp','Scamp','Hoarder','Clerk','Barker','Curio','Rummager','Digger','Picker','Trader','Sifter','Magpie','Raccoon','Opossum','Ferret','Vulture','Rat','Mole','Weasel','Crab','Gnome','Imp','Sprite','Wraith','Specter','Golem','Yeti','Mimic','Pack Rat','Hound','Toad'],
 'BS': ['Kid','Betty','Bandit','Phantom','Rat','Session','Demon','Angel','Gremlin','Wizard','Duke','Baron','Queen','King','Ghost','Hound','Hawk','Crow','Fox','Skunk','Gator','Otter','Possum','Falcon','Shark','Viper','Ronin','Samurai','Vandal','Prophet','Sage','Maverick','Ace','Rocket','Comet','Lizard','Wolverine','Mongoose','Boa','Kodiak'],
 'AC': ['Ronin','Wizard','Juggernaut','Sage','Phantom','Kid','Bandit','Duchess','Knight','Goblin','Gremlin','Troll','Bot','Droid','Drone','Sprite','Imp','Wraith','Specter','Golem','Giant','Titan','Cyclops','Gargoyle','Chimera','Hydra','Kraken','Banshee','Ghoul','Fiend','Warlock','Oracle','Siren','Valkyrie','Paladin','Serpent','Sphinx','Manticore','Golem Mk II','Avatar'],
 'DI': ['Dracula','Draugr','Gargoyle','Ghoul','Reaper','Phantom','Creature','Beast','Fiend','Terror','Horror','Wraith','Specter','Banshee','Lich','Wight','Shade','Mothman','Bigfoot','Werewolf','Zombie','Mummy','Kaiju','Golem','Yeti','Bogeyman','Hag','Crone','Poltergeist','Vampire','Sasquatch','Chupacabra','Jersey Devil','Husk','Creep','Lurker','Thing','Shambler','Watcher','Crawler'],
 'RS': ['Gargoyle','Crooner','Diva','Maestro','Virtuoso','Bandit','Phantom','Siren','Oracle','Jester','Minstrel','Troubadour','Duke','Baron','Duchess','Countess','DJ','Crate Digger','Collector','Hoarder','Wizard','Sorcerer','Witch','Bard','Piper','Drummer','Trombonist','Cellist','Harpist','Organist','Choir','Chorus','Quartet','Trio','Duet','Vocalist','Songbird','Nightjar','Mockingbird','Lyrebird'],
 'DN': ['Sorcerer','Cook','Waitress','Busboy','Regular','Phantom','Golem','Gremlin','Goblin','Troll','Ogre','Yeti','Sasquatch','Bandit','Baron','Duchess','Whelp','Scamp','Hoarder','Stacker','Flipper','Pourer','Griddler','Syrup Sage','Coffee Cleric','Fry Baron','Pickle Pirate','Napkin Knight','Tip Thief','Booth Bruiser','Milkshake Mage','Waffle Wizard','Bacon Bandit','Toast Titan','Gravy Ghost','Short-Order Djinn','Line Chef','Dish Troll','Pie Sentinel','Countertop Titan'],
}
ROOTS = {
 'FM': ['thrift','haggl','bargain','swap','curb','coupon','rummag','price','vintag','refurb','mark','clearance','garage','estate','flea','dime','hock','barter','receipt','layaway','lint','dusty','bin','tag','awnin','sticker','basket','penni','nickel','worthless','treasure','aisle','closet','wardrobe','junk','as-is'],
 'BS': ['kickflip','ollie','grind','wax','fakie','rail','deck','truck','bearing','grip','curb','vert','bowl','halfpipe','steez','bail','sk8','concrete','dust','powder','grit','tail','nose','stance','push','cruiser','longboard','hubba','coping','ledge','bank','transition','park','pavement','curbside'],
 'AC': ['token','pixel','joystick','quarter','combo','cabinet','marquee','coin','insert','continu','credit','lif','power','level','boss','save','reset','warp','turbo','chip','sprite','raster','blit','cathod','phosphor','score','streak','dipswitch','attract','attractmode','leaderboard','arcade','pinn','skeeball','claw','prize'],
 'DI': ['popcorn','matinee','midnight','static','projector','concession','reel','screen','grindhouse','monster','kaiju','creature','feature','marquee','usher','balcony','spotlight','gravel','speaker','snack','butter','slime','fog','cliff','serial','trailer','candy','soda','lurk','shamble','mumm','haunt','shadow','dusk','flicker','grain'],
 'RS': ['vinyl','needle','groove','bootleg','b-side','mixtap','cassette','boombox','jukebox','reverb','tremolo','fuzz','riff','chord','bass','hihat','scratch','remix','wax','stereo','mono','hi-fi','turntab','stylus','sleeve','liner','encore','anthem','ballad','melody','harmonica','tambourine','echo','frequency','hiss','dust'],
 'DN': ['waffle','griddle','coffee','pancake','milkshak','syrup','bacon','burger','gravy','pie','slaw','pickle','napkin','ketchup','onion','fry','hash','toast','jelly','booth','stool','tip','neon','diner','blueplate','meatloaf','melt','sundae','float','refill','biscuit','eggs','counter','check','plate','pour'],
}
SUF = ['saur','drake','gon','oth','ling','ox','rat','coon','imp','claw','snout','fang','wing','shell','back','tail','tusk','jaw','beak','fin','horn','paw','mander','irtle','puff','guin','zard','toise','gator','antula','quatic','munk','dozer','griff','nyx','ope','at','awk','uise','oach']
FLAV2 = {
 'FM': ['Sold as-is. That was the mistake.','Somebody priced it out of spite.','Smells like an attic with opinions.','The layaway plan has a layaway plan.','Nine tags, ten stickers, one winner.','Comes with the box. The box bites.','Traded four times. Bitter each time.','The maker never signed it. It knows.','Appraised once, argued ever since.','Cash only. It watches your wallet.','Marked fragile. Took it personally.','The free box has a landlord now.','One careful owner. The other two were not.','Left the lot with more than it came with.'],
 'BS': ['Waxed for speed, cursed for fun.','The rail filed a complaint.','Sessions do not end, they pause.','Grew up on the parking lot curb.','Every scar on it is a trophy shelf.','Bailed once. Kept the momentum.','The coping still echoes it.','Grip over grace. Always grip.','It does not push, it hunts.','Sponsors send form letters. It eats them.','The helmet is decoration.','Learned everything the hard way. Landed it anyway.'],
 'AC': ['Still warm from the last player.','Chews through credits like nothing.','The marquee light never went out.','It remembers every quarter spent.','Blames the cabinet, not the hands.','Beat it once. It remembers who.','The ticket spool never empties.','Sleeps in attract mode. Waits.','Speed options: normal and faster.','The leaderboard has one name on it.','Powered by loose change and spite.','Continue? It hopes you say no.'],
 'DI': ['Third billing, first fear.','The projector flickers on purpose.','Arrives only during the trailers.','The parking lot knows its engine sound.','Boo the screen, not the creature.','Popcorn is the only witness.','Held over by popular demand.','The speaker pole crackles when it hunts.','First feature: gone. Second: running.','It works the intermission like a shift.','Rated B for bitter.','Sold out since 1978. Somehow.'],
 'RS': ['The pressing has a hidden track. Bad news.','Flips the record over before you can ask.','Digs deeper crates than anyone.','Every sleeve has its name in pencil.','Waits by the needle like a stagehand.','The chorus hits and it hits back.','Sold-out shows, empty fridge.','Turntable torque, personal grudge.','The liner notes are a threat.','Bootlegs only. The real thing scares it.','Plays it at the wrong speed on purpose.','A-side is for tourists.'],
 'DN': ['Orders the whole menu. Takes one bite.','The griddle never fully cools.','Tips in buttons and old receipts.','Refills are a hostage situation.','The booth remembers everyone who sat there.','Cooks fast. Leaves faster.','Blue plate special, black plate temper.','The pie case clicks shut on its own.','Runs the counter from the shadows.','Coffee strong enough to file taxes.','The check comes folded like a threat.','Stays open later than the night shift.'],
}
FLAV_ADJ = {
 'FM': {'Estate Sale':'The lawyers never found it. It found them.','Swap Meet':'Two tables in a parking lot. War.','Thrift Store':'Three dollars. One curse.','Yard Sale':'Saturday only. It stays all year.','Vintage':'Old enough to hold grudges properly.','Coupon':'Clip it wrong and learn things.','Discount':'Half off. Twice as angry.'},
 'BS': {'Kickflip':'Pop, flick, menace.','Ollie':'The first thing it learned. The last thing you see.','Half-Pipe':'Air time is thinking time.','Grind Rail':'Sparks are a warning label.','Vert':'Straight up. Straight down. Straight at you.'},
 'AC': {'High Score':'Three letters. All of them mean trouble.','Token':'One token is never one token.','Power-Up':'Fruit on the ceiling. Lies on the floor.','Insert Coin':'It hears the slot from across the arcade.','Continue':'The countdown is a courtesy.'},
 'DI': {'Popcorn':'Extra butter, zero mercy.','Midnight':'Showtime is a threat.','Double Feature':'Two movies, one survivor.','Static':'The hiss is applause.','Drive-In':'It has seen every car leave twice.'},
 'RS': {'B-Side':'The hidden track is hidden for a reason.','Vinyl':'Warm wax, cold stare.','Bootleg':'Recorded loud, pressed furious.','45 RPM':'Spins fast on purpose.','Mixtape':'Side A is a warning.'},
 'DN': {'Bottomless Cup':'The refill is coming. Not for you.','Pie':'Do not ask which kind.','Milkshake':'Thick enough to fight.','Open 24 Hours':'Neither is it.','Gravy':'Covers everything. Explains nothing.'},
}

def art_spec(c, rnd, sig_seen):
    bias = {'FM':['blob','cat','golem','bot','ghost','shroom','snail','dog'],
            'BS':['skater','dog','cat','blob','bird','ufo','cactus','tv'],
            'AC':['bot','tv','ghost','blob','octo','fish','bat','mummy'],
            'DI':['fang','ghost','bat','mummy','worm','cat','golem','shroom'],
            'RS':['bird','octo','bot','cat','tv','fish','blob','cactus'],
            'DN':['shroom','dog','cat','blob','fish','snail','ufo','bot']}
    ARCH = ['blob','cat','dog','bot','ghost','skater','bird','fang','golem','fish','worm','snail','bat','crab','octo','shroom','cactus','tv','mummy','ufo']
    SCENES = ['burst','checker','diner','drivein','stage','stars','awning','target','hills','skyline','marquee','grid']
    EYES = ['dot','oval','sleepy','star','wide','wink']
    MOUTH = ['smile','flat','open','fangs','zig']
    POSE = ['idle','lean','bounce','tilt']
    PROPS = ['none','coffee','ticket','boombox','guitar','sign','pizza','tape','balloon','cone']
    PAT = ['none','spots','stripes','patch','stars']
    ACC = ['none','cap','horns','antenna','bow','glasses','scarf','crown']
    arch = rnd.choice(bias[c['fa']] + ARCH)
    for _ in range(20):
        sp = {'a':arch,'s':rnd.randrange(len(SCENES)),'p':rnd.randrange(3),
              'e':rnd.randrange(len(EYES)),'m':rnd.randrange(len(MOUTH)),
              'o':rnd.randrange(len(POSE)),'t':rnd.randrange(len(PROPS)),
              'g':rnd.randrange(len(PAT)),'x':rnd.randrange(len(ACC)),
              'b':rnd.randrange(4)}
        sig = (c['fa'],sp['a'],sp['s'],sp['p'],sp['e'],sp['m'],sp['o'],sp['t'],sp['g'],sp['x'],sp['b'])
        if sig not in sig_seen: break
    sig_seen.add(sig)
    return sp

sig_seen = set()
for c in cards:
    sig_seen.add((c['fa'],)+tuple(v for k,v in sorted(c['ar'].items())))

# tier keyword pools by KWV value
tiers = {0:[],1:[],2:[]}  # simple, mid, big
for k,v in KWV.items():
    tiers[0 if v<=6 else (1 if v<=8 else 2)].append(k)
W = {'C':[85,14,1],'U':[60,32,8],'R':[30,50,20],'E':[15,50,35],'L':[5,35,60]}

per_fam = {'FM':167,'BS':167,'AC':167,'DI':167,'RS':166,'DN':166}
assert sum(per_fam.values())==1000
new_cards = []
for fa in FAMS:
    used_names = {c['n'] for c in cards if c['fa']==fa} | {c['n'] for c in new_cards}
    existing_ids = [c['id'] for c in cards if c['fa']==fa] + [c['id'] for c in new_cards if c['fa']==fa]
    start = max(int(re.sub(r'\D','',i)) for i in existing_ids) + 1
    # build candidate names: portmanteaus first, then adj+noun combos
    cands = []
    pcombos = [(r,s) for r in ROOTS[fa] for s in SUF]
    R.shuffle(pcombos)
    for r,s in pcombos:
        root = r.rstrip('e')
        if not root or len(root)<3: continue
        w = root + s
        n = w[0].upper()+w[1:]
        if n not in used_names: cands.append(n); used_names.add(n)
    acomp = [(a,b) for a in ADJ[fa] for b in NOUN[fa]]
    R.shuffle(acomp)
    for a,b in acomp:
        n = a+' '+b
        if n not in used_names: cands.append(n); used_names.add(n)
    picked = cands[:per_fam[fa]]
    assert len(picked)==per_fam[fa], (fa,len(picked))
    for j, name in enumerate(picked):
        rar = R.choices(['C','U','R','E','L'],weights=[40,27,19,10,4])[0]
        budget = {'C':(1,5),'U':(2,7),'R':(4,10),'E':(7,13),'L':(10,17)}[rar]
        total = R.randint(*budget)
        cost = max(1, min(8, R.randint(1, min(8, max(2, total//2+1)))))
        a = R.randint(0, max(1,(total-cost)))
        h = max(1, total-cost-a) or 1
        ti = R.choices([0,1,2], weights=W[rar])[0]
        kw = R.choice(tiers[ti])
        c = {'id':'%s%02d'%(fa.lower(),start+j),'n':name,'fa':fa,'c':cost,'a':a,'h':h,
             'kw':kw,'ab':kw2ab[kw],'si':1051+len(new_cards),'r':rar,'fig':None,'ar':None}
        # flavor: prefer adj-keyed line, else family bank
        if ' ' in name and name.split(' ')[0] in FLAV_ADJ[fa]:
            fl = FLAV_ADJ[fa][name.split(' ')[0]]
        else:
            fl = R.choice(FLAV2[fa] + FLAV_ADJ[fa].get('',[])) if False else R.choice(FLAV2[fa])
        c['fl'] = fl
        c['ar'] = art_spec(c, R, sig_seen)
        new_cards.append(c)

allc = cards + new_cards
assert len(allc)==2050
assert len({c['id'] for c in allc})==2050, 'dup ids'
names=[c['n'] for c in allc]
dupes=[n for n,cnt in collections.Counter(names).items() if cnt>1]
assert not dupes, dupes[:5]
sigs=[(c['fa'],)+tuple(v for k,v in sorted(c['ar'].items())) for c in allc]
assert len(set(sigs))==2050, 'dup art sigs'
allc.sort(key=lambda c:(FAMS.index(c['fa']), c['id']))
for i,c in enumerate(allc): c['si']=i+1
for c in allc:
    if not c.get('fig'): c['fig']=c['ar']['a']
json.dump(allc, open('cards2050.json','w'))
print('wrote cards2050.json:', len(allc))
print('rarity:', dict(collections.Counter(c['r'] for c in allc)))
print('per family:', dict(collections.Counter(c['fa'] for c in allc)))
print('kw used in new:', dict(collections.Counter(c['kw'] for c in new_cards)).__len__(), 'unique of', len(KWV))
