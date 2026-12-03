import re, json

NEW = [
# --- Record Shop (rs11-rs25, +15) ---
("rs11","Crate Dust Djinn","RS",3,2,4,"Echo","Echo: replays its last attack for half damage next turn.","Lives between track 4 and track 5.","ghost",104),
("rs12","B-Side Heartthrob","RS",2,3,2,"Rush","Rush: can attack the turn it arrives.","Famous on side two of one single.","imp",77),
("rs13","The Listening Booth","RS",4,1,6,"Guard","Guard: attacks against it deal 1 less.","Headphones sanitized between heartbreaks.","golem",110),
("rs14","Warped Vinyl Sphinx","RS",5,3,5,"Warp","Warp: the defender skips its next charge.","Answers only in the key of G.","beast",92),
("rs15","Liner Notes Rat","RS",1,2,2,"Lucky","Lucky: 1 in 4 attacks deal double.","Reads every credit. Remembers every grudge.","beast",61),
("rs16","Jukebox Bueller","RS",3,3,3,"Coin Fed","Coin Fed: gains +1 attack each time it takes damage.","Plays your song if you believe hard enough.","bot",88),
("rs17","45 Adapter Idol","RS",2,1,5,"Sturdy","Sturdy: survives its first knockout at 1 health.","Holds the whole party up without asking for credit.","bot",55),
("rs18","Static Angel","RS",4,2,3,"Static Field","Static Field: enemy attacks here cost 1 more energy.","Appears when the needle drops on a first press.","ghost",99),
("rs19","Mixtape Archaeologist","RS",2,2,3,"Excavate","Excavate: on arrival, look at the top card of your deck.","Digs for feelings other people dubbed over.","imp",70),
("rs20","Import Store Banshee","RS",3,4,2,"Shriek","Shriek: first attack each turn is free.","Screams at import prices in a language you don't speak.","ghost",84),
("rs21","Turntable Arm Bar","RS",3,3,2,"Lock","Lock: the defender cannot retreat this turn.","Wrestles the needle back for one more spin.","skater",66),
("rs22","Doo-Wop Gargoyle","RS",4,4,4,"Harmony","Harmony: +1 attack for each other Record Shop card out.","Perches on the marquee, hums in fifths.","golem",101),
("rs23","Store Copy Only","RS",2,0,7,"Not For Sale","Not For Sale: cannot attack. Enemy energy refunds are halved.","The sticker means it. It has always meant it.","golem",118),
("rs24","Midnight Order Elf","RS",2,1,3,"Backorder","Backorder: arrives 1 turn late, attacks first forever after.","Promises your record ships Tuesday. Every Tuesday.","imp",59),
("rs25","Gold Record Ghost","RS",5,2,4,"Legacy","Legacy: leaves a +1/+1 echo on your next card played.","Sales went platinum. The ghost went gold.","ghost",107),
# --- Diner (dn11-dn25, +15) ---
("dn11","Griddle Sentinel","DN",3,2,5,"Guard","Guard: attacks against it deal 1 less.","Stands between you and the last pancake.","golem",95),
("dn12","Bottomless Coffee Kid","DN",2,2,2,"Refill","Refill: restore 1 energy to your pool each turn.","Has been twelve years old since 1987.","imp",64),
("dn13","Pie Case Mirage","DN",3,3,3,"Flavor Illusion","Flavor Illusion: 1 in 3 attacks are mirrored back.","The coconut cream is a painting. You'll order it anyway.","ghost",81),
("dn14","Order Up Velocity","DN",4,3,2,"Rush","Rush: can attack the turn it arrives.","Seventy-six plates, one hallway, zero survivors.","skater",102),
("dn15","Tip Jar Deity","DN",3,2,4,"Tithe","Tithe: heal 1 for every attack it lands.","Grants small wishes for exact change.","imp",73),
("dn16","Laminated Menu Titan","DN",5,1,6,"Sturdy","Sturdy: survives its first knockout at 1 health.","Sticky on the corners. Immovable at heart.","golem",115),
("dn17","The Last Booth","DN",2,1,8,"Fortress","Fortress: cannot attack. Blocks one extra attacker.","Reserved for breakups and dictionary-sized orders.","golem",123),
("dn18","Milkshake Cyclone","DN",3,3,2,"Vortex","Vortex: attacks hit the next defender too for 1.","Two straws enter, one straw leaves.","beast",87),
("dn19","Night Shift Seraph","DN",4,2,4,"Graveyard","Graveyard: +2 attack after 9 PM store time.","Works the hours nobody admits exist.","ghost",93),
("dn20","Condiment Caddy Knight","DN",2,3,3,"Array","Array: redirects the first attack aimed at your leader.","Ketchup, mustard, diplomacy.","bot",69),
("dn21","Jukebox Quarter Thief","DN",2,4,1,"Pickpocket","Pickpocket: steal 1 energy on a hit.","Loves D3. Steals for D3.","fang",58),
("dn22","Blue Plate Special","DN",3,4,3,"Special","Special: changes its attack each turn, 2 to 4.","Changes daily. Fights like it's personal.","golem",90),
("dn23","Refill Witch","DN",2,2,5,"Bottomless","Bottomless: your leader heals 1 each turn.","You will say when. You will not say when.","ghost",76),
("dn24","Check Presenter Duelist","DN",3,2,3,"Parry","Parry: 1 in 2 enemy attacks bounce for 1.","Reaches the table first, wins the honor.","skater",83),
("dn25","Closing Time Leviathan","DN",6,2,6,"Final Call","Final Call: doubles its attack on your last card in hand.","Arrives at 1:57 AM. Eats the leftovers of the day.","beast",120),
# --- Flea Market (fm21-fm33, +13) ---
("fm21","Price Sticker Wasp","FM",1,3,1,"Mark Up","Mark Up: on a hit, the defender costs 1 more next turn.","Stings with $4.99.","fang",52),
("fm22","Estate Sale Oracle","FM",3,2,4,"Appraise","Appraise: reveal the enemy's hand for a turn.","Knows what grandma paid in 1972.","ghost",86),
("fm23","Tarp Canvas Colossus","FM",5,2,6,"Canopy","Canopy: your other cards take 1 less damage.","The whole market lives under its shadow.","golem",117),
("fm24","Dime Bin Kraken","FM",4,4,2,"Deep Bins","Deep Bins: on arrival, draw 1 card.","Eight arms, all digging.","beast",98),
("fm25","Bartering Mule","FM",3,1,5,"Haul","Haul: carries 1 extra energy for you.","Carries your profit and your pride.","beast",79),
("fm26","Coupon Falcon","FM",2,3,2,"Clip","Clip: destroys one enemy attachment on arrival.","Swoops on expired deals.","bird",63),
("fm27","Folding Table Quartet","FM",2,2,4,"Set Up","Set Up: arrives with a +0/+2 shield token.","Four legs each, none of them even.","bot",71),
("fm28","Haggler's Ghost","FM",2,3,3,"Haggle","Haggle: when it attacks, steal 1 energy from the defender's next turn.","Still negotiating. It's been 30 years.","ghost",74),
("fm29","Fanny Pack Basilisk","FM",3,2,3,"Guard","Guard: attacks against it deal 1 less.","Don't look directly at the pouch.","beast",80),
("fm30","Cash Box Mimic","FM",2,4,2,"Snap Shut","Snap Shut: deals double to anything that paid energy this turn.","Make change. Make a mistake. Make a run for it.","fang",68),
("fm31","Vintage Denim Warlock","FM",4,2,3,"Double Stitch","Double Stitch: survives the first knockout at 1 health.","Every stitch authentic. Every rumor true.","imp",94),
("fm32","Parking Lot Vulture","FM",3,2,2,"Circling","Circling: +1 attack for each enemy that moved this turn.","Waits for you to give up on that spot.","bird",72),
("fm33","Closing Bell Behemoth","FM",6,3,5,"Last Call","Last Call: your other cards gain +1 attack the turn it arrives.","Everything must go. Including you.","golem",121),
# --- Board Shop (bs21-bs33, +13) ---
("bs21","Griptape Banshee","BS",3,3,2,"Squeal","Squeal: 1 in 3 attacks stun the defender a turn.","Cries every time you land.","ghost",82),
("bs22","Seven-Ply Sage","BS",4,2,5,"Layers","Layers: takes 1 less damage from everything.","Knows all because it is all.","golem",109),
("bs23","Truck King Pin","BS",3,3,3,"Pivot","Pivot: can redirect one enemy attack each turn.","Holds the line. Grinds the rest.","bot",89),
("bs24","Bearing Wasp Swarm","BS",1,4,1,"Swarm","Swarm: attack doubles if it took no damage last turn.","Precision in numbers. Speed in fury.","fang",56),
("bs25","Rail Rat King","BS",4,3,3,"Crown Slide","Crown Slide: untouched turns stack +1 attack, max +3.","Rode the rail until it rode back.","beast",100),
("bs26","Wax Wizard","BS",2,2,4,"Slick","Slick: enemy attacks here cost 1 more energy.","Curses ledges with speed.","imp",65),
("bs27","Copin' It Skater","BS",2,1,3,"Bail","Bail: 1 in 2 lethal hits leave it at 1 health.","Almost had it. Almost.","skater",60),
("bs28","Ledger Ledge Daemon","BS",3,3,4,"Haunt","Haunt: returns to your hand instead of dying, once.","Follows you up the stairs.","ghost",91),
("bs29","Hardware Monk","BS",2,1,6,"Patience","Patience: +1 health every turn it does nothing.","Oiled, humble, at peace.","bot",75),
("bs30","Videotape Crusader","BS",3,3,2,"Rewind","Rewind: on death, undo its last wound and heal.","Every fall is footage. Every glory is footage.","imp",85),
("bs31","Drain Ditch Dragon","BS",5,3,4,"Channel","Channel: heals 2 whenever it kills.","Lives where the rain runs.","beast",112),
("bs32","Sticker Slapper","BS",2,2,2,"Slap","Slap: on arrival, +1 attack to a chosen friend.","Deck art by morning. Legend by lunch.","imp",62),
("bs33","Demo Day Colossus","BS",5,4,4,"Floor Test","Floor Test: immune the turn it arrives.","You may ride it. You may not keep it.","golem",116),
# --- Arcade (ac21-ac32, +12) ---
("ac21","Token Golem","AC",2,2,4,"Feed Me","Feed Me: eats 1 enemy energy each turn it survives.","Accepts only the shiny ones.","golem",78),
("ac22","Combo Counter Fiend","AC",3,3,2,"Combo","Combo: each hit this turn adds +1 to the next.","Hits grow when you believe.","imp",67),
("ac23","CRT Phantom","AC",3,2,3,"Flicker","Flicker: 1 in 3 attacks miss it entirely.","Visible only between frames.","ghost",97),
("ac24","Ticket Vortex Wraith","AC",2,4,2,"Vacuum","Vacuum: pulls 1 ticket-token from the enemy bank.","Pulls tickets from children's dreams.","ghost",105),
("ac25","Joystick Juggernaut","AC",4,3,4,"Full Throw","Full Throw: attacks cannot be redirected.","One direction. All the way.","bot",103),
("ac26","High Score Valkyrie","AC",3,3,3,"AAA","AAA: on a kill, gain 1 bonus energy.","Records initials, keeps souls.","bird",96),
("ac27","Skee Ball Sage","AC",3,1,6,"Rollover","Rollover: heal 2 each turn it stays put.","The 100-point hole is a lifestyle.","golem",114),
("ac28","Prize Counter Basilisk","AC",4,2,3,"Gaze","Gaze: 1 in 2 enemy attacks are petrified to 0.","Stares at the giant stuffed banana. The banana stares back.","beast",106),
("ac29","Coin Slot Vampire","AC",2,3,2,"Drain","Drain: heals for half of what it deals.","Drinks quarters. Avoids tokens.","fang",70),
("ac30","Attract Mode Demon","AC",4,3,3,"Demo","Demo: plays a free fake attack each turn.","Plays itself perfectly so you feel worse.","ghost",111),
("ac31","Pinball Tilt Tyrant","AC",5,2,4,"Tilt","Tilt: shrugs off the first stun each turn.","One nudge too many ends kingdoms.","bot",119),
("ac32","Change Machine Chimera","AC",3,2,4,"Exchange","Exchange: swap its health with the defender's lowest.","Dollar in. Regret out.","beast",108),
# --- Deli/Ice (di21-di32, +12) ---
("di21","Frozen Yogurt Chimera","DI",3,2,3,"Swirl","Swirl: gains the keyword of the last card that died.","Three flavors, one creature, zero answers.","beast",87),
("di22","Gumball Sentinel","DI",2,1,5,"Bowl","Bowl: blocks the first attack aimed at your leader.","Guards the quarter. Dispenses hope.","golem",84),
("di23","Slurpee Brain Freeze","DI",2,3,2,"Freeze","Freeze: 1 in 2 hits skip the defender's next attack.","Strikes 2.5 seconds after joy.","ghost",66),
("di24","Big Gulp Golem","DI",4,1,6,"Supersize","Supersize: costs 1 less if you spent energy last turn.","Holds 44 ounces and zero secrets.","golem",101),
("di25","Hot Case Harpy","DI",3,3,2,"Rollers","Rollers: moves between lanes for free each turn.","Circles the taquitos forever.","bird",73),
("di26","Lottery Ticket Pixie","DI",2,2,2,"Scratch","Scratch: 1 in 4 attacks deal 5 instead.","Wins you $2 on a $3 ticket. Every time.","imp",59),
("di27","Aisle 7 Minotaur","DI",4,3,4,"Maze","Maze: enemy cards arrive 1 turn late while it lives.","You entered for batteries. You will leave with a mop.","beast",95),
("di28","Icee Wendigo","DI",3,2,4,"Chill","Chill: enemy attacks cost 1 more here.","Blue. Colder than it should be. Sees you.","ghost",89),
("di29","Pump 3 Oracle","DI",3,2,3,"Forecast","Forecast: name a card, it can't be played next turn.","Predicts gas prices and heartbreak.","bot",76),
("di30","Energy Wall Revenant","DI",2,4,3,"Buzz","Buzz: reflects 1 damage to every attacker.","Twenty flavors of pure static.","ghost",92),
("di31","Checkout Impostor","DI",3,2,3,"Line Cut","Line Cut: attacks before the defender can react.","Has one item. Has fifteen stories.","imp",70),
("di32","Rear Cooler Kraken","DI",5,2,5,"Cold Reach","Cold Reach: can attack any lane from anywhere.","Grabs ankles from behind the milk.","beast",113),
]

src = open('worker.js').read()
m = re.search(r"const SET=(\[.*?\]);\n", src, re.S)
old_set = json.loads(m.group(1))
assert len(old_set) == 100, len(old_set)
existing_ids = {c['id'] for c in old_set}
cards = []
for (cid, n, fa, c, a, h, kw, ab, fl, fig, si) in NEW:
    assert cid not in existing_ids, cid
    cards.append({"id":cid,"n":n,"fa":fa,"c":c,"a":a,"h":h,"kw":kw,"ab":ab,"fl":fl,"fig":fig,"si":si})
full = old_set + cards
assert len(full) == 180
new_arr = json.dumps(full, separators=(',',':'), ensure_ascii=False)
src = src[:m.start()] + "const SET=" + new_arr + ";\n" + src[m.end():]
open('worker.js','w').write(src)

# keep the repo copy in sync
json.dump(full, open('cards.json','w'), indent=1, ensure_ascii=False)
from collections import Counter
print('SET now', len(full), Counter(c['fa'] for c in full))
