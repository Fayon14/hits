import json, random, collections, hashlib

R = random.Random(20261203)
cards = json.load(open('cards.json'))
FAMS = ['FM','BS','AC','DI','RS','DN']

# ---- 1. fix duplicate names ----
seen=set();
for i,c in enumerate(cards):
    if c['n'] in ('Joystick Juggernaut','Skee Ball Sage'):
        repl={'Joystick Juggernaut':['Token Hog Juggernaut','Joystick Bully'],'Skee Ball Sage':['Skee Ball Hermit','Skee Ball Monk']}
        idx=0 if c['n'] not in seen else 1; seen.add(c['n']); c['n']=repl[c['n']][idx]

# ---- 2. rarity ----
# weighted by card strength so strong cards skew higher rarity
def rarity_for(c, rnd):
    power = c['c']*1.2 + c['a']*1.5 + c['h']*1.3
    weights = [42, 26, 18, 10, 4]
    if power >= 16: weights = [10, 20, 28, 26, 16]
    elif power >= 12: weights = [22, 28, 26, 16, 8]
    elif power >= 9:  weights = [38, 30, 20, 9, 3]
    return rnd.choices(['C','U','R','E','L'], weights=weights)[0]

# ---- 3. art spec ----
ARCH = ['blob','cat','dog','bot','ghost','skater','bird','fang','golem','fish',
        'worm','snail','bat','crab','octo','shroom','cactus','tv','mummy','ufo']
SCENES = ['burst','checker','diner','drivein','stage','stars','awning','target',
          'hills','skyline','marquee','grid']
EYES = ['dot','oval','sleepy','star','wide','wink']
MOUTH = ['smile','flat','open','fangs','zig']
POSE = ['idle','lean','bounce','tilt']
PROPS = ['none','coffee','ticket','boombox','guitar','sign','pizza','tape','balloon','cone']
PAT = ['none','spots','stripes','patch','stars']
ACC = ['none','cap','horns','antenna','bow','glasses','scarf','crown']
FAMPAL = {  # three palettes per family: [bg, p1, p2]
 'FM': [('#EADCBF','#8C5A2B','#C94F38'),('#E8D9C4','#A3661F','#3E8E8B'),('#EFE3CB','#C94F38','#4A6B8A')],
 'BS': [('#D9E1E6','#4A6B8A','#C94F38'),('#DCE3DE','#3E8E8B','#8A3E4A'),('#E3E4D8','#7A6A3E','#4A6B8A')],
 'AC': [('#E4D7EA','#7A3E8A','#3E8E8B'),('#E7D8E0','#8A3E6A','#4A6B8A'),('#DDE0EA','#3E5E8A','#C94F38')],
 'DI': [('#E7D5D3','#8A3E4A','#3E8E8B'),('#E9D9CE','#A34E2B','#7A3E8A'),('#EBD8D8','#6A3E4A','#C94F38')],
 'RS': [('#F1E2CE','#A3661F','#8A3E4A'),('#EDE0D0','#8A5E2B','#3E8E8B'),('#F0DCC8','#C97438','#4A6B8A')],
 'DN': [('#E3ECE4','#3E8E8B','#C94F38'),('#E8EBDB','#7A8A3E','#8A3E4A'),('#E6EAE0','#5A8A5E','#A3661F')]}
FAMPAL['DN'] = [('#E3ECE4','#3E8E8B','#C94F38'),('#E8EBDB','#7A8A3E','#8A3E4A'),('#E6EAE0','#5A8A5E','#A3661F')]

sig_seen = set()
def art_spec(c, rnd):
    # bias archetype by family flavor but allow spread
    bias = {'FM':['blob','cat','golem','bot','ghost','shroom','snail','dog'],
            'BS':['skater','dog','cat','blob','bird','ufo','cactus','tv'],
            'AC':['bot','tv','ghost','blob','octo','fish','bat','mummy'],
            'DI':['fang','ghost','bat','mummy','worm','cat','golem','shroom'],
            'RS':['bird','octo','bot','cat','tv','fish','blob','cactus'],
            'DN':['shroom','dog','cat','blob','fish','snail','ufo','bot']}
    arch = rnd.choice(bias[c['fa']] + ARCH)
    for _ in range(6):
        sp = {'a':arch,'s':rnd.randrange(len(SCENES)),'p':rnd.randrange(3),
              'e':rnd.randrange(len(EYES)),'m':rnd.randrange(len(MOUTH)),
              'o':rnd.randrange(len(POSE)),'t':rnd.randrange(len(PROPS)),
              'g':rnd.randrange(len(PAT)),'x':rnd.randrange(len(ACC)),
              'b':rnd.randrange(4)}
        sig = (c['fa'],sp['a'],sp['s'],sp['p'],sp['e'],sp['m'],sp['o'],sp['t'],sp['g'],sp['x'],sp['b'])
        if sig not in sig_seen: break
    sig_seen.add(sig)
    return sp

for c in cards:
    c['r'] = rarity_for(c, R)
    c['ar'] = art_spec(c, R)

# ---- 4. new cards: 40 per family ----
kw2ab = collections.defaultdict(list)
for c in cards: kw2ab[c['kw']].append(c['ab'])
for k in kw2ab: kw2ab[k] = sorted(kw2ab[k])[0]

ADJ = {
 'FM': ['Estate Sale','Swap Meet','Bargain Bin','Discount','Markdown','Yard Sale','Thrift Store','Secondhand','Pre-Owned','Clearance','Closeout','Vintage','Used','Refurbished','As-Is','No-Refund','Price-Sticker','Layaway','Rain Check','Hand-Me-Down','Flea Circus','Peddler','Haggler','Coupon','Receipt','Shopping Cart','Dollar Bin','Free Box','Antique','Knockoff','Garage Sale','Trunk Sale','Wholesale','Overstock','Store Credit','Cash Only'],
 'BS': ['Kickflip','Ollie','Grind Rail','Half-Pipe','Wax','Fakie','Nollie','Heelflip','Pop Shove-It','Manual','Bank','Ledge','Curb','Vert','Bowl','Rail','Deck','Truck','Bearing','Griptape','Tail Whip','Blunt Slide','Nose Grab','Melon','Benihana','Wallride','Powerslide','Skatepark','Coping','Drop-In','Transition','Bank Rollover','Session','Steez','Bail'],
 'AC': ['High Score','Joystick','Pixel','Token','Coin-Op','Insert Coin','Cabinet','Screen Burn','Combo','Extra Life','Power-Up','Marquee','Dip Switch','Attract Mode','Combo Breaker','Arcade','Pinball','Claw Machine','Air Hockey','Skee Ball','Ticket Taker','Prize Counter','Continue','Game Over','Blitter','Raster','Chiptune','CRT','Quarters','Leaderboard','Reset Button','Boss Fight','Save Point','Turbo','Warp Zone'],
 'DI': ['Drive-In','Popcorn','Matinee','Static','Midnight','Double Feature','Concession','Projector','Intermission','Grindhouse','B-Movie','Creature Feature','Late Show','Glow Screen','Speaker Pole','Ticket Booth','Snack Bar','Coming Soon','Third Feature','Newsreel','Cartoon Short','Serial','Cliffhanger','Marquee Bulb','Usher','Projection Booth','Back Row','Front Row','Balcony','Spotlight','Monster Mash','Kaiju','Bela','Slime','B Movie'],
 'RS': ['B-Side','Vinyl','Needle','Encore','Bootleg','Liner Notes','Wax','Groove','Turntable','45 RPM','33 RPM','Cassette','Boombox','Mixtape','Jukebox','Encore','Reverb','Tremolo','Fuzz Pedal','Air Guitar','Liner Note','Power Chord','Riff','Loop Pedal','Bass Line','Hi-Hat','Drop Needle','Scratch','Remix','B-Side Ballad','One-Hit','Chart Topper','Static Hymn','Crooner','Detroit','Motown'],
 'DN': ['Bottomless Cup','Blue Plate','Meatloaf','Pie','Stack of Pancakes','Milkshake','Fry','Burger','Griddle','Coffee Refill','Hash Brown','Corners Booth','Neon Sign','Lemonade','Tuna Melt','Patty Melt','Onion Ring','Cherry Coke','Float','Sundae','Waffle','Bacon','Eggs Over','Toast','Jelly','Syrup','Ketchup','Napkin Dispenser','Tip Jar','Check Please','Open 24 Hours','Night Shift','Gravy','Coleslaw','Pastrami'],
}
NOUN = {
 'FM': ['Goblin','Gremlin','Troll','Wizard','Phantom','Sasquatch','Bandit','Baron','Duchess','Whelp','Scamp','Hoarder','Clerk','Barker','Curio','Rummager','Digger','Picker','Trader','Sifter','Magpie','Raccoon','Opossum','Ferret','Vulture','Rat','Mole','Weasel','Crab','Gnome','Imp','Sprite','Wraith','Specter','Golem','Yeti'],
 'BS': ['Kid','Betty','Bandit','Phantom','Rat','Session','Demon','Angel','Gremlin','Wizard','Duke','Baron','Queen','King','Ghost','Hound','Hawk','Crow','Fox','Skunk','Gator','Otter','Possum','Falcon','Shark','Viper','Ronin','Samurai','Vandal','Prophet','Sage','Maverick','Ace','Rocket','Comet'],
 'AC': ['Ronin','Wizard','Juggernaut','Sage','Phantom','Kid','Bandit','Duchess','Knight','Goblin','Gremlin','Troll','Bot','Droid','Drone','Sprite','Imp','Wraith','Specter','Golem','Giant','Titan','Cyclops','Gargoyle','Chimera','Hydra','Kraken','Banshee','Ghoul','Fiend','Warlock','Oracle','Siren','Valkyrie','Paladin'],
 'DI': ['Dracula','Draugr','Gargoyle','Ghoul','Reaper','Phantom','Creature','Beast','Fiend','Terror','Horror','Wraith','Specter','Banshee','Lich','Wight','Shade','Mothman','Bigfoot','Werewolf','Zombie','Mummy','Swamp Thing','Kaiju','Golem','Yeti','Bogeyman','Grimalkin','Hag','Crone','Poltergeist','Vampire','Sasquatch','Chupacabra','Jersey Devil'],
 'RS': ['Gargoyle','Crooner','Diva','Maestro','Virtuoso','Bandit','Phantom','Siren','Oracle','Jester','Minstrel','Troubadour','Duke','Baron','Duchess','Countess','DJ','Crate Digger','Collector','Hoarder','Wizard','Sorcerer','Witch','Bard','Piper','Drummer','Trombonist','Cellist','Harpist','Organist','Choir','Chorus','Quartet','Trio','Duet'],
 'DN': ['Sorcerer','Cook','Waitress','Busboy','Regular','Phantom','Golem','Gremlin','Goblin','Troll','Ogre','Yeti','Sasquatch','Bandit','Baron','Duchess','Whelp','Scamp','Hoarder','Stacker','Flipper','Pourer','Griddler','Syrup Sage','Coffee Cleric','Fry Baron','Pickle Pirate','Napkin Knight','Tip Thief','Booth Bruiser','Milkshake Mage','Waffle Wizard','Bacon Bandit','Toast Titan','Gravy Ghost'],
}
FLAV = {
 'FM': ["Every mark on it is a story somebody overpaid for.","Priced to move. Priced to haunt.","It came with the lot. The lot regrets it.","Sticker says one thing, spirit says another.","Somebody's grandma loved this. Now it bites.","One owner. Sixty years. Still bitter.","Take it, no takebacks, no refunds.","The tag was handwritten. So was the curse.","It works fine if you hold it just right.","Lost and found never claimed it. It noticed."],
 'BS': ["Fell once. Got up louder.","The board chose violence.","Grip tape so worn it's basically smooth jazz.","Landed it in a dream once and never let it go.","Concrete remembers everything.","Bails with dignity. Mostly.","Skates like the sidewalk owes it money.","New deck day is the best day.","Bearing eight, heart rate two-eighty.","Kick. Push. Repeat. Vengefully."],
 'AC': ["Still glowing after the arcade closed.","It ate a whole roll of quarters.","Blames the joystick. Every time.","High score initials: AAA. Coward's move.","The cabinet hums when it's winning.","Free play was a mistake.","One more game turned into nine.","The attract mode knows your name.","Perfect score, zero social life.","Coin-op conscience: none."],
 'DI': ["Seen every double feature twice.","The popcorn is buttered. The stakes are not.","Sneaks in through the projection booth.","Concession stand ethics: questionable.","Intermission is its hunting window.","B-movie royalty, no agent.","The screen glows. It glows back.","Late show regular, never pays.","Booed once. Never forgave.","Speaks only in trailer voice."],
 'RS': ["Crackles on the good parts only.","Digs crates with хирургic intent.".replace('хирург','surgical'),"B-side believer, A-side skeptic.","Skips straight to track seven.","Liner notes longer than the songs.","The needle drops and it drops you.","Turntable buzz is its love language.","45s only. It has standards.","Humming something from 1963.","Bootleg sound, legit heart."],
 'DN': ["Bottomless cup, bottomless grudge.","Runs on grease and grudges.","Orders off-menu. Every time.","The booth by the window is load-bearing.","Tips in exact change and vengeance.","Open 24 hours. Regret closed.","Coffee so old it has opinions.","The pie case is a locked tomb.","Refill? The look says never.","Griddle scars and diner pride."],
}
FA_RE = {'FM':'Flea Market','BS':'Board Shop','AC':'Arcade','DI':'Dive-In','RS':'Record Shop','DN':'Diner'}

KW_POOL = list(kw2ab.keys())
new_cards = []
for fa in FAMS:
    used = {c['n'] for c in cards if c['fa']==fa}
    existing_ids = [c['id'] for c in cards if c['fa']==fa]
    start = max(int(i[2:]) for i in existing_ids) + 1
    combos = [(a,b) for a in ADJ[fa] for b in NOUN[fa]]
    R.shuffle(combos)
    picked, k = [], 0
    for a,b in combos:
        name = a + ' ' + b
        # avoid repeating an already-used noun-adj pair that equals an existing name's words is overkill; just ensure global name uniqueness
        if name in used or name in {c['n'] for c in new_cards}: continue
        picked.append(name); used.add(name); k += 1
        if k >= 40: break
    assert len(picked) == 40, (fa, len(picked))
    for j, name in enumerate(picked):
        rar = R.choices(['C','U','R','E','L'], weights=[40,27,19,10,4])[0]
        budget = {'C':(1,5),'U':(2,7),'R':(4,10),'E':(7,13),'L':(10,17)}[rar]
        total = R.randint(*budget)
        cost = max(1, min(8, R.randint(1, min(8, max(2, total//2+1)))))
        a = R.randint(0, max(1,(total - cost)))
        h = max(1, total - cost - a) or 1
        kw = R.choice(KW_POOL)
        c = {'id': '%s%02d' % (fa.lower(), start+j), 'n': name, 'fa': fa,
             'c': cost, 'a': a, 'h': h, 'kw': kw, 'ab': kw2ab[kw],
             'fl': R.choice(FLAV[fa]), 'si': 360 + len(new_cards) + 1}
        c['r'] = rar
        c['ar'] = art_spec(c, R)
        new_cards.append(c)

allc = cards + new_cards
# ---- assertions ----
assert len(allc) == 600
assert len({c['id'] for c in allc}) == 600, 'dup ids'
names = [c['n'] for c in allc]
assert len(set(names)) == 600, [n for n,cnt in collections.Counter(names).items() if cnt>1]
sigs = [(c['fa'],)+tuple(v for k,v in c['ar'].items()) for c in allc]
assert len(set(sigs)) == 600, 'dup art signatures'
rar = collections.Counter(c['r'] for c in allc)
print('rarity distribution:', dict(rar))
print('per family:', dict(collections.Counter(c['fa'] for c in allc)))
# fix serial numbers to be 1..600 in id order
allc.sort(key=lambda c:(FAMS.index(c['fa']), c['id']))
for i,c in enumerate(allc): c['si'] = i+1
json.dump(allc, open('cards600.json','w'))
print('wrote cards600.json:', len(allc))
