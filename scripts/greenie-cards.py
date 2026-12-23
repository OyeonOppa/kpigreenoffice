# เรนเดอร์ Greenie ท่าต่างๆ สำหรับการ์ดเกมหน้าแรก:  python3 cards.py <สเกลความละเอียด> [ชื่อฉาก...]
# สคริปต์ Blender (bpy) ใช้ร่วมกับไฟล์ต้นฉบับโมเดล (build.py, shot.py, anim.py) ซึ่งไม่ได้อยู่ใน repo นี้
import sys, math, bpy
RES=float(sys.argv[1]); WANT=sys.argv[2:]; sys.argv=sys.argv[:1]
exec(open('shot.py').read()); exec(open('anim.py').read()); unlink(); rest()
from mathutils import Vector, Euler
def M(hexc,rough=.55,emit=0):
    m=bpy.data.materials.new(hexc); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    c=[(int(hexc[i:i+2],16)/255)**2.2 for i in (0,2,4)]+[1]; b.inputs['Base Color'].default_value=c; b.inputs['Roughness'].default_value=rough
    return m
PROPS=[]
def done(o,mat,bev=0,smooth=True):
    o.data.materials.clear(); o.data.materials.append(mat)
    if bev: md=o.modifiers.new('b','BEVEL'); md.width=bev*S; md.segments=4
    if smooth:
        for p in o.data.polygons: p.use_smooth=True
    PROPS.append(o); return o
P3=lambda p:Vector(p)*S
def box(p,d,mat,bev=.12,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=P3(p),rotation=[math.radians(a) for a in rot]); o=bpy.context.object; o.scale=P3(d); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); return done(o,mat,bev,False)
def cyl(p,r,h,mat,r2=None,rot=(0,0,0),bev=.06):
    bpy.ops.mesh.primitive_cone_add(vertices=48,radius1=r*S,radius2=(r if r2 is None else r2)*S,depth=h*S,location=P3(p),rotation=[math.radians(a) for a in rot]); return done(bpy.context.object,mat,bev,False)
def ball(p,r,mat,sc3=(1,1,1),rot=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16,radius=r*S,location=P3(p),rotation=[math.radians(a) for a in rot]); o=bpy.context.object; o.scale=sc3; return done(o,mat)
def torus(p,R_,r,mat,rot=(90,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R_*S,minor_radius=r*S,major_segments=48,location=P3(p),rotation=[math.radians(a) for a in rot]); return done(bpy.context.object,mat)
def text(s,p,size,mat):
    cu=bpy.data.curves.new('t','FONT'); cu.body=s; cu.size=size*S; cu.align_x='CENTER'; cu.align_y='CENTER'; cu.extrude=.06*S; cu.offset=.02*size*S
    o=bpy.data.objects.new('t',cu); sc.collection.objects.link(o); o.location=P3(p); o.rotation_euler=(math.radians(90),0,0); cu.materials.append(mat); PROPS.append(o)
white,dark=M('ffffff'),M('1d3b2c')
def bin_(x,y,col,h=2.2):
    m=M(col,.4); cyl((x,y,h/2),.68,h,m,r2=.86); cyl((x,y,h+.12),.95,.24,m); box((x,y,h+.34),(.6,.3,.22),m,.08)
    for dx in (-.26,.26): ball((x+dx,y-.82,h*.66),.17,white); ball((x+dx,y-.98,h*.66),.09,dark)
def star(p,r,mat):
    import bmesh
    me=bpy.data.meshes.new('s'); bm=bmesh.new()
    vs=[bm.verts.new((math.sin(i*math.pi/5)*(r if i%2==0 else r*.46)*S,0,math.cos(i*math.pi/5)*(r if i%2==0 else r*.46)*S)) for i in range(10)]
    f=bm.faces.new(vs); ex=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,vec=(0,r*.35*S,0),verts=[v for v in ex['geom'] if isinstance(v,bmesh.types.BMVert)]); bm.normal_update(); bm.to_mesh(me); bm.free()
    o=bpy.data.objects.new('s',me); sc.collection.objects.link(o); o.location=P3(p); me.materials.append(mat)
    md=o.modifiers.new('b','BEVEL'); md.width=r*.12*S; md.segments=3; PROPS.append(o)

def live():   # กระโดดเชียร์อยู่กลางถัง 4 สี
    pose(happy(.48))
    for x,c in ((-6.3,'2fbf5b'),(-4.1,'f2b81f'),(4.1,'3b82e8'),(6.3,'e5484d')): bin_(x,.4,c)
    gold=M('ffc933',.3)
    for p,r in (((-4.6,0,6.6),.55),((4.4,0,7.4),.7),((5.9,0,5.0),.38),((-6.2,0,4.6),.34)): star(p,r,gold)
    return dict(yaw=0,w=1500,h=1040,zc=4.45,span=11.0)
def sort():   # อุ้มขวดพลาสติก ข้างๆ มีนาฬิกาทราย
    pose(carryidle(.1))
    pet=M('7fd0ee',.15); y=-1.95; z=2.35
    cyl((0,y,z),.46,1.7,pet,rot=(0,90,0),bev=.2); cyl((1.02,y,z),.42,.36,pet,r2=.17,rot=(0,90,0)); cyl((1.34,y,z),.19,.28,M('1f8a4c'),rot=(0,90,0)); cyl((-.1,y,z),.475,.6,white,rot=(0,90,0),bev=.02)
    wood,sand,glass=M('c0803f'),M('f6c453'),M('eaf6ff',.1); x,hy=3.25,.6
    for z_ in (.12,3.08): cyl((x,hy,z_),.92,.24,wood)
    for dx in (-.72,.72): cyl((x+dx,hy,1.6),.09,2.75,wood)
    cyl((x,hy,.82),.62,1.1,sand,r2=.1); cyl((x,hy,2.1),.08,.6,sand,r2=.34)
    return dict(yaw=8,w=1000,h=900,zc=3.7,span=8.8)
def island():  # โบกมือบนเกาะ มีต้นไม้กับควันคาร์บอน
    pose(wave(.12))
    cyl((0,0,-.55),4.1,.7,M('f1d58e'),r2=4.5); cyl((0,0,-.12),3.85,.26,M('58b861'),r2=3.7,bev=.12)
    trunk,leaf,leaf2=M('a4713f'),M('2f9e52'),M('78c850')
    for x,y,k,m in ((-3.0,.6,1.25,leaf),(2.9,1.1,1.0,leaf2),(-2.0,1.9,.8,leaf2)):
        cyl((x,y,.6*k),.17*k,1.2*k,trunk); ball((x,y,1.65*k),.82*k,m); ball((x+.34*k,y-.2,2.2*k),.52*k,m)
    smoke=M('8b93a1',.9)
    for cx,cz,k in ((3.1,6.7,1.0),(-3.6,5.2,.62)):
        for dx,dz,r in ((0,0,.75),(-.72,-.16,.52),(.74,-.12,.56),(.16,.42,.55)): ball((cx+dx*k,.5,cz+dz*k),r*k,smoke)
        for dx in (-.26,.26): ball((cx+dx*k,.5-.74*k,cz),.12*k,dark)
    return dict(yaw=10,w=1100,h=1000,zc=3.25,span=10.4)
def calc():   # เอียงคอคิด ชูแว่นขยาย มีฟองความคิด CO2
    P=idle(0); P['head']['r']=(-4,0,-10); P['arm_R']={'r':[('Z',-70),('Y',30)],'l':(-.1,-.12,.3)}; P['arm_L']={'r':(0,0,16)}; pose(P)
    rim,lens=M('2b4a3a',.3),M('cdeffc',.05)
    hx_,hz=-2.75,3.0; torus((hx_,-1.0,hz),.78,.14,rim); cyl((hx_,-.95,hz),.72,.07,lens,rot=(90,0,0),bev=0); cyl((hx_+.62,-1.0,hz-.78),.14,.9,M('c0803f'),rot=(0,-40,0))
    cloud=M('ffffff',.8)
    for dx,dz,r in ((0,0,1.15),(-.95,-.15,.8),(.98,-.1,.82),(.3,.62,.82),(-.45,.55,.74)): ball((3.55+dx,.7,6.3+dz),r,cloud,(1,.55,1))
    ball((2.3,.5,4.95),.3,cloud); ball((1.95,.3,4.45),.17,cloud)
    text('CO₂',(3.55,-.45,6.35),1.05,M('12603a'))
    return dict(yaw=0,w=1150,h=900,zc=3.95,span=9.0)

for fn in (live,sort,island,calc):
    n=fn.__name__
    if WANT and n not in WANT: continue
    rest()
    for o in PROPS: bpy.data.objects.remove(o)
    PROPS.clear()
    cfg=fn(); cfg['w']=int(cfg['w']*RES); cfg['h']=int(cfg['h']*RES)
    co,rig=studio(samples=16 if RES<1 else 40,**cfg)
    sc.render.filepath=f'/tmp/cards/{n}.png'; bpy.ops.render.render(write_still=True)
    for o in [co]+rig: bpy.data.objects.remove(o)
    print('done',n,flush=True)
