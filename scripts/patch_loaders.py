import sys
d=sys.argv[1]
ops=lambda a,b,c:f"""if (opcode == {a}) {{
            dataview.readUint8(); dataview.readUint8(); dataview.readString();
        }} else if (opcode == {b}) {{
            dataview.readUint8(); dataview.readUint16(); dataview.readUint16(); dataview.readInt32(); dataview.readInt32(); dataview.readString();
        }} else if (opcode == {c}) {{
            dataview.readUint8(); dataview.readUint16(); dataview.readUint16(); dataview.readUint16(); dataview.readInt32(); dataview.readInt32(); dataview.readString();
        }} else """
p=d+'/NpcLoader.js';s=open(p).read()
if '/*OSRSGAME*/' not in s:
    s=s.replace("        if (opcode == 1) {","        /*OSRSGAME*/"+ops(251,252,253)+"""if (opcode == 42) {
            def.fullRecolor = dataview.readUint16();
        } else if (opcode == 61 || opcode == 62) {
            let n = dataview.readUint8(), a = [];
            for (let i = 0; i < n; i++) a.push(dataview.readInt32());
            if (opcode == 61) def.models = a; else def.chatheadModels = a;
        } else if (opcode == 130 || opcode == 147) {
        } else if (opcode == 1) {""",1)
    s=s.replace("this.widthScale = ","def.widthScale = "); open(p,'w').write(s)
p=d+'/ItemLoader.js';s=open(p).read()
if '/*OSRSGAME*/' not in s:
    f={44:"inventoryModel",46:"maleModel1",47:"maleModel2",49:"femaleModel1",50:"femaleModel2",51:"maleHeadModel",52:"maleHeadModel2",53:"femaleHeadModel",54:"femaleHeadModel2"}
    x="/*OSRSGAME*/"+ops(200,201,202)
    for k,v in f.items(): x+=f"if (opcode == {k}) {{ def.{v} = dataview.readInt32(); }} else "
    for k,v in ((45,"male"),(48,"female")): x+=f"if (opcode == {k}) {{ def.{v}Model0 = dataview.readInt32(); def.{v}Offset = dataview.readUint8(); }} else "
    x+="if (opcode == 15 || opcode == 160 || opcode == 251) {} else if (opcode == 99) { def.fullRecolor = dataview.readUint16(); } else if (opcode == 161) { let n = dataview.readUint16(); for (let i = 0; i < n; i++) dataview.readUint16(); } else "
    s=s.replace("        if (opcode == 0) {","        "+x+"if (opcode == 0) {",1); open(p,'w').write(s)
p=d+'/ObjectLoader.js';s=open(p).read()
if '/*OSRSGAME*/' not in s:
    s=s.replace("        if (opcode == 1) {","        /*OSRSGAME*/"+ops(100,101,102)+"""if (opcode == 6 || opcode == 7) {
            let n = dataview.readUint8(); if (n > 0) { def.objectModels = []; def.objectTypes = opcode == 6 ? [] : null; }
            for (let i = 0; i < n; i++) { def.objectModels.push(dataview.readInt32()); if (opcode == 6) def.objectTypes.push(dataview.readUint8()); }
        } else if (opcode == 42) { dataview.readUint16();
        } else if (opcode == 96) { dataview.readUint8();
        } else if (opcode == 97 || opcode == 98) {
            dataview.readUint16(); dataview.readUint16(); if (opcode == 98) dataview.readInt24();
            let n = dataview.readUint8(); for (let i = 0; i <= n; i++) dataview.readInt24();
        } else if (opcode == 1) {""",1); open(p,'w').write(s)
