import bpy,sys,math,mathutils
for i,(f,a,fr) in enumerate([("speler-dharok","attack",8),("speler-bandos","attack",8),("graardor","walk",10),("abyssal-demon","walk",10)]):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=f"/home/claude/osrs/out/{f}.glb")
    arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
    print(f,"bones",len(arm.data.bones),"actions",[x.name for x in bpy.data.actions])
    act=[x for x in bpy.data.actions if x.name.startswith(a)][0]
    for t in arm.animation_data.nla_tracks: t.mute=True
    arm.animation_data.action=act
    if hasattr(act,'slots') and act.slots: arm.animation_data.action_slot=act.slots[0]
    s=bpy.context.scene; s.frame_set(fr); bpy.context.view_layer.update()
    dg=bpy.context.evaluated_depsgraph_get(); me=[o for o in bpy.data.objects if o.type=='MESH' and len(o.data.vertices)>100][0].evaluated_get(dg)
    pts=[me.matrix_world@v.co for v in me.data.vertices]; lo=[min(p[k] for p in pts) for k in range(3)]; hi=[max(p[k] for p in pts) for k in range(3)]
    c=mathutils.Vector([(lo[k]+hi[k])/2 for k in range(3)]); r=max(hi[k]-lo[k] for k in range(3))
    print(" size",[round(hi[k]-lo[k],2) for k in range(3)])
    cam=bpy.data.objects.new("c",bpy.data.cameras.new("c")); s.collection.objects.link(cam); s.camera=cam; d=mathutils.Vector((.7,-1,.25)).normalized(); cam.location=c+d*r*2.6; cam.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler()
    s.render.engine='CYCLES'; s.cycles.samples=12; s.cycles.device='CPU'
    w=bpy.data.worlds.new("w"); s.world=w; w.use_nodes=True; w.node_tree.nodes["Background"].inputs[0].default_value=(.35,.33,.3,1)
    sun=bpy.data.objects.new("s",bpy.data.lights.new("s",'SUN')); sun.data.energy=2.5; sun.rotation_euler=(.7,.2,.5); s.collection.objects.link(sun)
    s.render.resolution_x=360; s.render.resolution_y=400; s.view_settings.view_transform='Standard'; s.render.filepath=f"/home/claude/osrs/work/b{i}.png"; bpy.ops.render.render(write_still=True)
