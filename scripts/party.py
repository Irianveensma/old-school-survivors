import bpy,json,mathutils
E='/home/claude/osrs/work/export/';I=json.load(open(E+'index.json'));by={}
for x in I: by.setdefault(x['id'],[]).append(x) if x['cat'] in('gear','weapons-melee','weapons-ranged','weapons-magic') else None
body=[x for x in I if x['cat']=='player' and x['name'].startswith('Body')]
sets=[([4745,4749,4751,4747],'barrow_torag_crush',.45),([4716,4720,4722,4718],'barrow_dharok_crush',.35),([4732,4736,4738,4734],'barrows_repeating_crossbow_fire',.3),([4708,4712,4714,4710],'zaros_vertical_casting',.5),([26382,26384,26386,11802],'ags_special_player',.45),([1042,11832,11834,11836,4151,6570],'slayer_abyssal_whip_attack',.35)]
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
for k,(ids,an,t) in enumerate(sets):
    before=set(bpy.data.objects);acts=set(bpy.data.actions)
    bpy.ops.import_scene.gltf(filepath=E+'player/player-base.glb');new=set(bpy.data.objects)-before
    arm=[o for o in new if o.type=='ARMATURE'][0]
    for o in list(new):
        if o.type=='MESH': bpy.data.objects.remove(o)
    act=[a for a in set(bpy.data.actions)-acts if a.name.split('.')[0]==an][0]
    for tr in arm.animation_data.nla_tracks: tr.mute=True
    arm.animation_data.action=act
    if act.slots: arm.animation_data.action_slot=act.slots[0]
    hide=set(s for i in ids for s in by[i][0].get('slots',[]))
    files=[by[i][0]['file'] for i in ids]+[b['file'] for b in body if not set(b['slots'])&hide]
    for f in files:
        b4=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=E+f)
        for o in set(bpy.data.objects)-b4:
            if o.type=='MESH' and o.data.color_attributes:
                for m in o.modifiers:
                    if m.type=='ARMATURE': m.object=arm
                o.parent=arm
        for o in set(bpy.data.objects)-b4:
            if o.type=='ARMATURE' or (o.type=='MESH' and not o.data.color_attributes): bpy.data.objects.remove(o)
    arm.rotation_mode='XYZ';arm.location.x=(k-2.5)*2.3;arm.rotation_euler.z=.45
    fr=act.frame_range;act.name=f'{an}_{k}'
    # shift so every attack is at its key moment on frame 0
    st=arm.animation_data.nla_tracks.new();sp=st.strips.new('p',0,act);sp.action_frame_start=fr[0]+t*(fr[1]-fr[0]);sp.action_frame_end=max(sp.action_frame_start+1,fr[1])
    if act.slots: sp.action_slot=act.slots[0]
    arm.animation_data.action=None
S.frame_set(0);c=bpy.data.objects.new('c',bpy.data.cameras.new('c'));S.collection.objects.link(c);S.camera=c;c.data.type='ORTHO';c.data.ortho_scale=14.5;c.location=(0,-20,4);c.rotation_euler=(mathutils.Vector((0,20,-2.8))).to_track_quat('-Z','Y').to_euler()
S.render.engine='CYCLES';S.cycles.samples=24;S.cycles.device='CPU';w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.045,.035,.022,1);w.node_tree.nodes['Background'].inputs[1].default_value=1
for e,r in((3.2,(.75,.15,.5)),(1.5,(1.1,0,-.8))):
    s=bpy.data.objects.new('s',bpy.data.lights.new('s','SUN'));s.data.energy=e*1.4;s.rotation_euler=r;S.collection.objects.link(s)
S.render.resolution_x=1600;S.render.resolution_y=440;S.view_settings.view_transform='Standard';S.render.filepath='/home/claude/osrs/out/party.png';bpy.ops.render.render(write_still=True)
