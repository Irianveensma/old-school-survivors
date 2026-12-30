import bpy,json,sys
I=json.load(open('/home/claude/osrs/work/export/index.json'));bad=[];n=0;na=0
for x in I:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    try:
        bpy.ops.import_scene.gltf(filepath='/home/claude/osrs/work/export/'+x['file'])
        m=[o for o in bpy.data.objects if o.type=='MESH' and o.data.color_attributes];a=[o for o in bpy.data.objects if o.type=='ARMATURE']
        if not m: bad.append((x['name'],'geen mesh'))
        if x['bones'] and (not a or len(a[0].data.bones)<x['bones']): bad.append((x['name'],'botten'))
        if len(bpy.data.actions)<len(x['anims']): bad.append((x['name'],'animaties',len(bpy.data.actions),len(x['anims'])))
        n+=1;na+=len(bpy.data.actions)
    except Exception as e: bad.append((x['name'],str(e)[:100]))
open('/home/claude/osrs/work/verify.txt','w').write(f'{n} ok, {na} animaties\n'+'\n'.join(map(str,bad)))
