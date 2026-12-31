import bpy as b, math,os,sys
from mathutils import Vector, Matrix
from math import radians as r
os.makedirs("frames",exist_ok=True)
b.ops.wm.read_factory_settings(use_empty=True)
S=b.context.scene
S.render.engine='CYCLES'
S.cycles.samples=5
S.cycles.use_denoising=False
S.cycles.max_bounces=1
S.render.film_transparent=True
S.render.resolution_percentage=100
S.render.resolution_x=800;S.render.resolution_y=800
S.render.image_settings.file_format='PNG'
S.render.image_settings.color_mode='RGBA'
S.view_settings.view_transform='AgX'
S.view_settings.look='AgX - Medium High Contrast'
S.world=b.data.worlds.new("Studio")
S.world.use_nodes=True
S.world.node_tree.nodes['Background'].inputs[0].default_value=(.62,.64,.68,1)
S.world.node_tree.nodes['Background'].inputs[1].default_value=.63
def mat(name,c,rough=.38,metal=0):
 m=b.data.materials.new(name);m.use_nodes=True
 p=m.node_tree.nodes['Principled BSDF']
 p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal
 return m
shell=mat('Textured charcoal',(.024,.027,.032),.35,.23)
rim=mat('Satin lip',(.049,.055,.061),.24,.4)
keys=mat('Keycaps',(.054,.058,.066),.32,.25)
seam=mat('Recess',(.003,.004,.005),.52)
silver=mat('USB rim',(.3,.31,.33),.24,.82)
back=mat('Moulded grip',(.032,.035,.041),.41,.27)
ink=mat('E-paper',(.65,.67,.63),.7)
nodes=ink.node_tree.nodes;links=ink.node_tree.links
tex=nodes.new('ShaderNodeTexImage');tex.image=b.data.images.load(os.path.abspath('public/media/rrg.webp'))
uv=nodes.new('ShaderNodeTexCoord'); sep=nodes.new('ShaderNodeSeparateXYZ');links.new(uv.outputs['Generated'],sep.inputs[0])
combine=nodes.new('ShaderNodeCombineXYZ')
for i,(axis,scale,offset) in enumerate([('X',.526,.237),('Z',.91,.052)]):
 x=nodes.new('ShaderNodeMath');x.operation='MULTIPLY_ADD'
 links.new(sep.outputs[axis],x.inputs[0]);x.inputs[1].default_value=scale;x.inputs[2].default_value=offset
 links.new(x.outputs[0],combine.inputs[i])
links.new(combine.outputs[0],tex.inputs[0]);tex.extension='EXTEND'
ramp=nodes.new('ShaderNodeValToRGB');ramp.color_ramp.elements[0].position=.025;ramp.color_ramp.elements[0].color=(.03,.034,.04,1)
ramp.color_ramp.elements[1].position=.29;ramp.color_ramp.elements[1].color=(.57,.61,.55,1)
links.new(tex.outputs[0],ramp.inputs[0]);links.new(ramp.outputs[0],nodes['Principled BSDF'].inputs['Base Color'])
# Screen print uses the crown portion of the supplied wordmark.
mask=nodes.new('ShaderNodeMath');mask.operation='LESS_THAN';mask.inputs[1].default_value=.308;links.new(x.outputs[0],mask.inputs[0])
mix=nodes.new('ShaderNodeMixRGB');mix.inputs[2].default_value=(.57,.61,.55,1)
links.new(mask.outputs[0],mix.inputs[0]);links.new(ramp.outputs[0],mix.inputs[1]);links.new(mix.outputs[0],nodes['Principled BSDF'].inputs['Base Color'])
root=b.data.objects.new('RFID Detective',None);S.collection.objects.link(root)
def box(name,pos,dims,bevel,m):
 b.ops.mesh.primitive_cube_add(size=1,location=pos);o=b.context.object;o.name=name;o.dimensions=dims
 b.ops.object.transform_apply(location=False,rotation=False,scale=True)
 o.data.materials.append(m);o.parent=root
 if bevel:
  mod=o.modifiers.new('Fillet','BEVEL');mod.width=bevel;mod.segments=6;mod.harden_normals=True
  o.modifiers.new('Surface','WEIGHTED_NORMAL')
 return o
box('Body',(0,0,0),(2.12,.442,3.67),.072,shell)
box('Rear split',(0,.166,0),(2.112,.054,3.656),.025,seam)
box('Rear lid',(0,.193,0),(2.105,.092,3.65),.045,shell)
box('Display trim',(0,-.217,.105),(1.842,.027,3.098),.013,rim)
box('Inner gasket',(0,-.227,.105),(1.818,.023,3.077),.011,seam)
box('E-ink',(0,-.237,.105),(1.769,.012,3.026),.005,ink)
for i in range(4):
 z=.96-i*.386
 box('Key surround',(1.056,-.015,z),(.037,.177,.226),.018,seam)
 box('Key',(1.068,-.015,z),(.06,.142,.198),.03,keys)
box('Mount',(1.057,-.03,-1.52),(.018,.16,.29),.009,seam)
box('Mount inner',(1.067,-.028,-1.52),(.009,.082,.213),.004,keys)
box('USB bezel',(.13,0,-1.836),(.383,.164,.015),.007,silver)
box('USB-C',(.13,0,-1.845),(.36,.132,.012),.006,seam)
box('Tab',(.13,0,-1.852),(.25,.026,.012),.004,keys)
for i in range(3):box('Opening',(-.56+i*.095,0,-1.838),(.033,.038,.015),.007,seam)
box('Slider',(-.1,0,1.836),(.4,.168,.018),.009,seam)
box('Top key',(-.1,0,1.852),(.34,.135,.037),.016,keys)
box('Reverse plate',(0,.244,0),(2.018,.027,3.56),.013,back)
for i in range(27):
 z=-2.25+i*.171
 low=max(-.98,(-1.755-z)/.575);high=min(.98,(1.755-z)/.575)
 if high-low<.1:continue
 x=(low+high)/2
 o=box('Rear rib',(x,.26,z+.575*x),((high-low)*1.154,.025,.081),.012,shell);o.rotation_euler.y=-.522
# Shallow embossed crown and fasteners on reverse
v=[(-.329,.269,.595),(-.329,.269,1.06),(-.164,.269,.89),(0,.269,1.06),(.164,.269,.89),(.329,.269,1.06),(.329,.269,.595)]
mesh=b.data.meshes.new('Emblem');mesh.from_pydata(v,[],[list(reversed(range(7)))])
o=b.data.objects.new('Crown',mesh);S.collection.objects.link(o);o.parent=root;o.data.materials.append(keys);o.modifiers.new('Stamp','SOLIDIFY').thickness=.009
for x,z in [(0,1.47),(.63,.287)]:
 b.ops.mesh.primitive_cylinder_add(vertices=40,radius=.055,depth=.022,location=(x,.27,z),rotation=(math.pi/2,0,0));o=b.context.object;o.parent=root;o.data.materials.append(seam)
 box('Fastener',(x,.284,z),(.055,.004,.01),.001,rim)
def aim(o):o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
def light(loc,w,size,sy,c=(1,1,1)):
 b.ops.object.light_add(type='AREA',location=loc);o=b.context.object;aim(o);o.data.shape='RECTANGLE';o.data.energy=w;o.data.size=size;o.data.size_y=sy;o.data.color=c
light((-4,-3,5),370,3,5)
light((5,1,3),315,2,5,(.9,.95,1))
light((0,-3,-5),110,4,1)
light((-3,4,-2),330,2,5)
b.ops.object.camera_add(location=(0,-12,0));cam=b.context.object;aim(cam);cam.data.type='ORTHO';cam.data.ortho_scale=4.94;S.camera=cam
def render(angle,name):
 root.rotation_mode='QUATERNION'
 root.rotation_quaternion=(Matrix.Rotation(r(15),4,'Y')@Matrix.Rotation(r(-11),4,'X')@Matrix.Rotation(r(-angle),4,'Z')).to_quaternion()
 S.render.filepath=os.path.abspath('frames/'+name+'.png')
 b.ops.render.render(write_still=True)
if 'all' in sys.argv:
 S.render.resolution_x=S.render.resolution_y=760;S.cycles.samples=8
 for i in range(90):render(32+i*4,str(i).zfill(3))
else:
 render(32,'test');render(212,'back')
