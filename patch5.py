g=open('game.html').read()

# 1. aura halo: smaller + weaker on commons
olda = '''+\'<ellipse cx="48" cy="62" rx="40" ry="48" fill="url(#ah\'+uid+\')"/>\''''
assert g.count(olda)==1, 'aura-ellipse'
newa = '''+\'<ellipse cx="48" cy="62" rx="\'+(prem?40:32)+\'" ry="\'+(prem?48:38)+\'" fill="url(#ah\'+uid+\')" opacity="\'+(prem?1:.7)+\'"/>\''''
g = g.replace(olda, newa)

# 2. halo gradient stop weaker on commons
oldg = '''<radialGradient id="ah\'+uid+\'"><stop offset="0" stop-color="\'+P[2]+\'" stop-opacity=".5"/><stop offset=".6" stop-color="\'+P[1]+\'" stop-opacity=".18"/>'''
assert g.count(oldg)==1, 'halo-grad'
newg = '''<radialGradient id="ah\'+uid+\'"><stop offset="0" stop-color="\'+P[2]+\'" stop-opacity="\'+(prem?".5":".34")+\'"/><stop offset=".6" stop-color="\'+P[1]+\'" stop-opacity=".14"/>'''
g = g.replace(oldg, newg)

# 3. blurred copy weaker on commons
oldb = '''+\'<g filter="url(#au\'+uid+\')" opacity=".55">\'+CR+\'</g>\'+CR;'''
assert g.count(oldb)==1, 'blurcopy'
newb = '''+\'<g filter="url(#au\'+uid+\')" opacity="\'+(prem?".55":".4")+\'">\'+CR+\'</g>\'+CR;'''
g = g.replace(oldb, newb)

# 4. creature: per-card rotation + placement jitter
oldx = '''const csx=(1.06+((def.si*17)%100)/100*0.26).toFixed(3),csy=(0.94+((def.si*23)%100)/100*0.22).toFixed(3);'''
assert g.count(oldx)==1, 'csx'
newx = '''const csx=(1.06+((def.si*17)%100)/100*0.26).toFixed(3),csy=(0.94+((def.si*23)%100)/100*0.22).toFixed(3),crot=((def.si*31)%13-6),cdx=((def.si*11)%7-3),cdy=((def.si*13)%5-2);'''
g = g.replace(oldx, newx)
oldcr = '''const CR=\'<g transform="\'+rot2+\'"><g transform="translate(48 58) scale(\'+csx+\' \'+csy+\') translate(-48 -58)"><g transform="\'+flipT+\'">\'+f.svg+\'</g></g></g>\';'''
assert g.count(oldcr)==1, 'cr'
newcr = '''const CR=\'<g transform="rotate(\'+crot+\' 48 58) translate(\'+cdx+\' \'+cdy+\')"><g transform="\'+rot2+\'"><g transform="translate(48 58) scale(\'+csx+\' \'+csy+\') translate(-48 -58)"><g transform="\'+flipT+\'">\'+f.svg+\'</g></g></g></g>\';'''
g = g.replace(oldcr, newcr)

# 5. per-card signature mark, bottom-left
anchor = newb
sig = ('+\'+function(){var k=(def.si*7)%5,o=\'<g opacity=".45" stroke="\'+INK+\'" stroke-width="1.1" fill="none">\';'
       'if(k===0){for(var i=0;i<3;i++)o+=\'<circle cx="\'+(9+i*4)+\'" cy="116" r="1.3"/>\';}'
       'else if(k===1){o+=\'<path d="M8 118 L11 113 L14 118 L17 113 L20 118"/>\';}'
       'else if(k===2){for(var i=0;i<3;i++)o+=\'<path d="M\'+(9+i*4)+\' 114 L\'+(9+i*4)+\' 118"/>\';}'
       'else if(k===3){o+=\'<circle cx="12" cy="116" r="3"/><circle cx="12" cy="116" r="1"/>\';}'
       'else{for(var i=0;i<3;i++)o+=\'<rect x="\'+(9+i*4)+\'" y="\'+(113+(i%2)*3)+\'" width="2.4" height="3"/>\';}'
       'return o+\'</g>\'}();')
g = g.replace(anchor, anchor + sig)

open('game.html','w').write(g)
print('patched', len(g))
