"""Drop-layer renders for the Bangun Rumah video rebuild (drop-from-sky assembly).

Renders 6 images into web/stages/ at 1080x1920, same camera (0,-16,4.5),
35mm lens, same sun + fill lights, same materials, view_transform 'Standard':

  stage0_empty.png   - FULL render: setup_base() only (ground, tree, bush, clouds, sky)
  drop_foundation.png - TRANSPARENT: stage-1 additions only
  drop_skeleton.png   - TRANSPARENT: stage-2 additions only
  drop_walls.png      - TRANSPARENT: stage-3 additions only
  drop_roof.png       - TRANSPARENT: stage-4 additions only
  drop_finishing.png  - TRANSPARENT: stage-5 additions only

Helpers / materials / camera / lights / part functions are copied verbatim
from build_stages.py (NOT imported: build_stages.py runs its render loop
at module level). Run: blender -b --python build_drops.py
"""
import bpy
import math
import os
import time
import mathutils

OUTDIR = "/home/hatch/workspace/video-skills/bangun-rumah/web/stages"
os.makedirs(OUTDIR, exist_ok=True)

# ---------------------------------------------------------------- helpers
def flat_mat(name, rgb, emission=None, emission_strength=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes['Principled BSDF']
    bsdf.inputs['Base Color'].default_value = (*rgb, 1.0)
    bsdf.inputs['Roughness'].default_value = 1.0
    bsdf.inputs['Specular IOR Level'].default_value = 0.0
    if emission is not None:
        bsdf.inputs['Emission Color'].default_value = (*emission, 1.0)
        bsdf.inputs['Emission Strength'].default_value = emission_strength
    return m

def box(name, loc, scale, mat, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    for p in o.data.polygons:
        p.use_smooth = False
    o.data.materials.append(mat)
    return o

def cyl(name, loc, radius, depth, mat, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cylinder_add(radius=radius, depth=depth,
                                        location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    for p in o.data.polygons:
        p.use_smooth = False
    o.data.materials.append(mat)
    return o

def cone(name, loc, radius, depth, mat):
    bpy.ops.mesh.primitive_cone_add(radius1=radius, depth=depth, location=loc)
    o = bpy.context.active_object
    o.name = name
    for p in o.data.polygons:
        p.use_smooth = False
    o.data.materials.append(mat)
    return o

def ico(name, loc, radius, mat):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=radius, location=loc)
    o = bpy.context.active_object
    o.name = name
    for p in o.data.polygons:
        p.use_smooth = False
    o.data.materials.append(mat)
    return o

def prism_roof(name, loc, half_w, depth, base_z, peak_z, mat):
    verts = [
        (-half_w, -depth / 2, base_z), (half_w, -depth / 2, base_z),
        (half_w, depth / 2, base_z), (-half_w, depth / 2, base_z),
        (0, -depth / 2, peak_z), (0, depth / 2, peak_z),
    ]
    faces = [(0, 1, 4), (3, 5, 2), (0, 3, 2, 1), (1, 2, 5, 4), (0, 4, 5, 3)]
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    o = bpy.data.objects.new(name, me)
    o.location = loc
    bpy.context.collection.objects.link(o)
    for p in me.polygons:
        p.use_smooth = False
    o.data.materials.append(mat)
    return o

# wall segment along X at fixed y (x0..x1, z0..z1), thick 0.24
def wseg_x(name, x0, x1, y, z0, z1, mat):
    return box(name, ((x0 + x1) / 2, y, (z0 + z1) / 2),
               ((x1 - x0) / 2, 0.12, (z1 - z0) / 2), mat)

# wall segment along Y at fixed x (y0..y1, z0..z1), thick 0.24
def wseg_y(name, y0, y1, x, z0, z1, mat):
    return box(name, (x, (y0 + y1) / 2, (z0 + z1) / 2),
               (0.12, (y1 - y0) / 2, (z1 - z0) / 2), mat)

# ---------------------------------------------------------------- shared scene bits
def add_lights():
    sun_data = bpy.data.lights.new('Sun', 'SUN')
    sun_data.energy = 3.0
    sun_data.color = (1.0, 0.55, 0.22)
    sun = bpy.data.objects.new('Sun', sun_data)
    sun.rotation_euler = (math.radians(72), 0, math.radians(35))
    bpy.context.collection.objects.link(sun)

    fill_data = bpy.data.lights.new('Fill', 'SUN')
    fill_data.energy = 0.35
    fill_data.color = (0.55, 0.65, 0.95)
    fill = bpy.data.objects.new('Fill', fill_data)
    fill.rotation_euler = (math.radians(55), 0, math.radians(-140))
    bpy.context.collection.objects.link(fill)

def add_camera(scene):
    bpy.ops.object.camera_add(location=(0, -16, 4.5))
    cam = bpy.context.active_object
    cam.name = 'Camera'
    scene.camera = cam
    target = mathutils.Vector((0, 0, 1.8))
    direction = target - cam.location
    cam.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
    cam.data.lens = 35
    bpy.context.view_layer.update()
    return cam

def setup_render_common(scene):
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.resolution_x = 1080
    scene.render.resolution_y = 1920
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = 'PNG'
    scene.eevee.taa_render_samples = 32
    scene.view_settings.view_transform = 'Standard'
    scene.view_settings.look = 'None'

# ---------------------------------------------------------------- base scene (verbatim from build_stages.py)
def setup_base(M):
    scene = bpy.context.scene
    setup_render_common(scene)

    world = bpy.data.worlds.new('Sky')
    world.use_nodes = True
    bg = world.node_tree.nodes['Background']
    bg.inputs[0].default_value = (0.16, 0.32, 0.62, 1.0)
    bg.inputs[1].default_value = 0.45
    scene.world = world

    add_lights()

    # ground
    bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, 0))
    g = bpy.context.active_object
    g.name = 'Ground'
    for p in g.data.polygons:
        p.use_smooth = False
    g.data.materials.append(M['GRASS'])

    # tree (right side) — present in every stage
    cyl('Trunk', (3.6, -0.5, 0.8), 0.22, 1.6, M['TRUNK'])
    for (loc, r) in [((3.6, -0.5, 2.3), 1.15), ((3.0, -0.5, 2.9), 0.85),
                     ((4.2, -0.5, 2.9), 0.85)]:
        ico('Foliage', loc, r, M['LEAF'])

    # small bush (left side)
    ico('Bush', (-3.4, -0.8, 0.45), 0.6, M['LEAF'])

    # flat warm clouds
    for (i, (x, y, z)) in enumerate([(-4.5, -6, 8.5), (4.0, -8, 10.0), (0.5, -10, 9.0)]):
        box(f'Cloud{i}', (x, y, z), (1.4, 0.5, 0.45), M['WHITE'])

    cam = add_camera(scene)
    return scene, cam

# ---------------------------------------------------------------- transparent layer scene
def setup_layer_scene(M):
    """Same camera/lights/materials as the stage renders, but NO world,
    NO ground, NO tree/bush/clouds — transparent background so the layer
    composites exactly over the previous stage image."""
    scene = bpy.context.scene
    setup_render_common(scene)
    scene.render.film_transparent = True
    scene.render.image_settings.color_mode = 'RGBA'
    # SAME world as the stage renders: it still lights the parts (ambient
    # sky light) even though film_transparent keeps the background itself
    # out of the image. Without it the layers render noticeably darker.
    world = bpy.data.worlds.new('Sky')
    world.use_nodes = True
    bg = world.node_tree.nodes['Background']
    bg.inputs[0].default_value = (0.16, 0.32, 0.62, 1.0)
    bg.inputs[1].default_value = 0.45
    scene.world = world
    add_lights()
    cam = add_camera(scene)
    return scene, cam

def make_materials():
    return {
        'GRASS':   flat_mat('Grass', (0.26, 0.55, 0.20)),
        'WALL':    flat_mat('Wall', (0.93, 0.78, 0.52)),
        'ROOF':    flat_mat('Roof', (0.78, 0.30, 0.12)),
        'ROOF2':   flat_mat('Roof2', (0.66, 0.25, 0.11)),
        'DOOR':    flat_mat('Door', (0.30, 0.48, 0.72)),
        'DOOR_DK': flat_mat('DoorDk', (0.22, 0.38, 0.60)),
        'WIN':     flat_mat('Window', (1.0, 0.72, 0.30),
                            emission=(1.0, 0.60, 0.18), emission_strength=1.5),
        'TRUNK':   flat_mat('Trunk', (0.42, 0.27, 0.15)),
        'LEAF':    flat_mat('Leaf', (0.20, 0.52, 0.20)),
        'LEAF2':   flat_mat('Leaf2', (0.30, 0.58, 0.22)),
        'PATH':    flat_mat('Path', (0.84, 0.70, 0.50)),
        'WHITE':   flat_mat('White', (0.99, 0.88, 0.72)),
        'CONC':    flat_mat('Concrete', (0.72, 0.72, 0.70)),
        'CONC_DK': flat_mat('ConcreteDk', (0.55, 0.55, 0.53)),
        'BRICK':   flat_mat('Brick', (0.62, 0.30, 0.16)),
        'BRICK_DK':flat_mat('BrickDk', (0.52, 0.24, 0.13)),
        'DIRT':    flat_mat('Dirt', (0.45, 0.32, 0.18)),
        'DIRT_DK': flat_mat('DirtDk', (0.30, 0.20, 0.11)),
        'WOOD':    flat_mat('Wood', (0.55, 0.38, 0.20)),
        'PLY':     flat_mat('Plywood', (0.78, 0.60, 0.38)),
        'WOOD_DK': flat_mat('WoodDk', (0.42, 0.28, 0.15)),
        'GUTTER':  flat_mat('Gutter', (0.25, 0.25, 0.28)),
        'DARK':    flat_mat('Dark', (0.12, 0.11, 0.10)),
        'LAMP':    flat_mat('LampGlow', (1.0, 0.75, 0.35),
                            emission=(1.0, 0.65, 0.20), emission_strength=2.0),
        'FLOWER_R': flat_mat('FlowerR', (0.85, 0.20, 0.25)),
        'FLOWER_Y': flat_mat('FlowerY', (0.95, 0.80, 0.20)),
        'FLOWER_P': flat_mat('FlowerP', (0.90, 0.45, 0.65)),
        'FLOWER_W': flat_mat('FlowerW', (0.95, 0.93, 0.88)),
    }

# ---------------------------------------------------------------- shared parts
def footings(M):
    # trench ring (dark, recessed look) + concrete footings on top
    box('TrenchF', (0, -1.9, 0.02), (2.45, 0.35, 0.03), M['DIRT_DK'])
    box('TrenchB', (0, 1.9, 0.02), (2.45, 0.35, 0.03), M['DIRT_DK'])
    box('TrenchL', (-2.1, 0, 0.02), (0.35, 1.55, 0.03), M['DIRT_DK'])
    box('TrenchR', (2.1, 0, 0.02), (0.35, 1.55, 0.03), M['DIRT_DK'])
    box('FootF', (0, -1.9, 0.10), (2.3, 0.20, 0.15), M['CONC'])
    box('FootB', (0, 1.9, 0.10), (2.3, 0.20, 0.15), M['CONC'])
    box('FootL', (-2.1, 0, 0.10), (0.20, 1.7, 0.15), M['CONC'])
    box('FootR', (2.1, 0, 0.10), (0.20, 1.7, 0.15), M['CONC'])
    for (x, y) in [(-2.1, -1.9), (2.1, -1.9), (-2.1, 1.9), (2.1, 1.9)]:
        box('FootPad', (x, y, 0.10), (0.35, 0.35, 0.15), M['CONC_DK'])

def slab(M):
    box('Slab', (0, 0, 0.06), (2.2, 2.0, 0.06), M['CONC'])

def skeleton(M):
    # 6 columns + top beams + rebar rods
    for (x, y) in [(-2.0, -1.8), (2.0, -1.8), (-2.0, 1.8), (2.0, 1.8),
                   (-2.0, 0.0), (2.0, 0.0)]:
        box('Column', (x, y, 1.62), (0.18, 0.18, 1.5), M['CONC'])
        cyl('Rebar', (x, y, 3.30), 0.03, 0.5, M['DARK'])
    box('BeamF', (0, -1.8, 3.05), (2.15, 0.15, 0.15), M['CONC_DK'])
    box('BeamB', (0, 1.8, 3.05), (2.15, 0.15, 0.15), M['CONC_DK'])
    box('BeamL', (-2.0, 0, 3.05), (0.15, 1.95, 0.15), M['CONC_DK'])
    box('BeamR', (2.0, 0, 3.05), (0.15, 1.95, 0.15), M['CONC_DK'])
    box('BeamMid', (0, 0, 3.05), (2.15, 0.15, 0.15), M['CONC_DK'])

def full_front_wall(M, mat):
    # front wall y=-2.0 with door + 2 window openings
    wseg_x('FWallA', -2.2, -1.9, -2.0, 0, 3.0, mat)
    wseg_x('FWallSillL', -1.9, -0.9, -2.0, 0, 1.2, mat)
    wseg_x('FWallLintL', -1.9, -0.9, -2.0, 2.2, 3.0, mat)
    wseg_x('FWallB', -0.9, -0.55, -2.0, 0, 3.0, mat)
    wseg_x('FWallDoorTop', -0.55, 0.55, -2.0, 2.2, 3.0, mat)
    wseg_x('FWallC', 0.55, 0.9, -2.0, 0, 3.0, mat)
    wseg_x('FWallSillR', 0.9, 1.9, -2.0, 0, 1.2, mat)
    wseg_x('FWallLintR', 0.9, 1.9, -2.0, 2.2, 3.0, mat)
    wseg_x('FWallD', 1.9, 2.2, -2.0, 0, 3.0, mat)

def full_walls(M, mat):
    full_front_wall(M, mat)
    box('BWall', (0, 2.0, 1.5), (2.2, 0.12, 1.5), mat)
    box('LWall', (-2.2, 0, 1.5), (0.12, 2.0, 1.5), mat)
    box('RWall', (2.2, 0, 1.5), (0.12, 2.0, 1.5), mat)
    # dark interior visible through openings
    box('Interior', (0, -1.0, 1.5), (2.0, 0.8, 1.4), M['DARK'])

SLOPE = math.atan2(1.6, 2.7)  # roof slope angle ~30.6 deg

def tile_row(M, sign, d, mat):
    # tile row at slope-distance d from the eave
    x = sign * (2.7 - d * math.cos(SLOPE)) + sign * math.sin(SLOPE) * 0.10
    z = 3.0 + d * math.sin(SLOPE) + math.cos(SLOPE) * 0.10
    box('Tile', (x, 0, z), (0.25, 2.38, 0.035), mat, rot=(0, sign * SLOPE, 0))

def rafter(M, sign, y):
    x = sign * 1.35 + sign * math.sin(SLOPE) * 0.03
    z = 3.8 + math.cos(SLOPE) * 0.03
    # long axis must lie ALONG the slope: rotate by -(90deg - slope)
    box('Rafter', (x, y, z), (0.09, 0.06, 1.57), M['WOOD_DK'],
        rot=(0, -sign * (math.pi / 2 - SLOPE), 0))

def roof_under(M, mat=None):
    prism_roof('Roof', (0, 0, 0), 2.7, 4.6, 3.0, 4.6, mat or M['ROOF'])

def chimney(M):
    box('Chimney', (1.3, -0.8, 4.3), (0.3, 0.3, 0.7), M['BRICK'])
    box('ChimneyCap', (1.3, -0.8, 5.02), (0.4, 0.4, 0.06), M['CONC_DK'])
    cyl('ChimneyPot', (1.3, -0.8, 5.15), 0.12, 0.25, M['BRICK_DK'])

def window_frame(M, x):
    # white frame + cross bars around a front window opening (z 1.2..2.2)
    box('WinFrameT', (x, -2.10, 2.22), (0.55, 0.04, 0.05), M['WHITE'])
    box('WinFrameB', (x, -2.10, 1.18), (0.55, 0.04, 0.05), M['WHITE'])
    box('WinFrameL', (x - 0.52, -2.10, 1.7), (0.05, 0.04, 0.55), M['WHITE'])
    box('WinFrameR', (x + 0.52, -2.10, 1.7), (0.05, 0.04, 0.55), M['WHITE'])
    box('WinBarV', (x, -2.11, 1.7), (0.04, 0.03, 0.5), M['WHITE'])
    box('WinBarH', (x, -2.11, 1.7), (0.5, 0.03, 0.04), M['WHITE'])

def brick_pile(M, x, y):
    # small stack of loose bricks
    for (i, (dx, dz)) in enumerate([(0, 0), (0.25, 0), (-0.12, 0.12), (0.12, 0.12),
                                    (0, 0.24)]):
        box('LooseBrick', (x + dx, y, 0.18 + dz), (0.14, 0.09, 0.06), M['BRICK'])

# ---------------------------------------------------------------- drop layers (per-stage additions ONLY)
def layer_foundation(M):
    """Stage-1 additions: footings + dirt piles + stakes + shovel."""
    footings(M)
    cone('DirtPile1', (-3.2, 2.6, 0.25), 0.7, 0.5, M['DIRT'])
    cone('DirtPile2', (3.1, 2.8, 0.20), 0.55, 0.4, M['DIRT'])
    cone('DirtPile3', (3.3, -3.6, 0.15), 0.45, 0.3, M['DIRT'])
    for (x, y) in [(-2.6, -2.4), (2.6, -2.4), (-2.6, 2.4), (2.6, 2.4)]:
        box('Stake', (x, y, 0.25), (0.05, 0.05, 0.25), M['WOOD'])
    # shovel stuck in a dirt pile
    cyl('ShovelHandle', (-3.0, 2.4, 0.6), 0.03, 0.9, M['WOOD'],
        rot=(0.5, 0, 0.3))

def layer_skeleton(M):
    """Stage-2 additions: slab + skeleton + brick pile + cement bags."""
    slab(M)
    skeleton(M)
    brick_pile(M, 1.2, 1.0)
    box('CementBag', (-1.2, 1.2, 0.12), (0.35, 0.2, 0.12), M['CONC_DK'])
    box('CementBag2', (-1.2, 1.2, 0.36), (0.35, 0.2, 0.12), M['CONC_DK'])

def layer_walls(M):
    """Stage-3 additions: wall segments + brick piles + cement bag.
    (No footings/slab/skeleton — already present.)"""
    # front wall: raw brick left, plaster right, uneven heights
    wseg_x('W3FL', -2.2, -1.9, -2.0, 0, 2.4, M['BRICK'])
    wseg_x('W3SillL', -1.9, -0.9, -2.0, 0, 1.2, M['BRICK'])
    wseg_x('W3LintL', -1.9, -0.9, -2.0, 2.2, 2.6, M['BRICK'])
    wseg_x('W3B', -0.9, -0.55, -2.0, 0, 2.2, M['WALL'])
    wseg_x('W3DoorTop', -0.55, 0.0, -2.0, 2.2, 3.0, M['BRICK'])
    wseg_x('W3C', 0.55, 0.9, -2.0, 0, 1.6, M['BRICK'])
    wseg_x('W3SillR', 0.9, 1.9, -2.0, 0, 1.2, M['WALL'])
    wseg_x('W3D', 1.9, 2.2, -2.0, 0, 2.4, M['WALL'])
    # side walls: stepped tops
    wseg_y('W3L1', -2.0, 0.0, -2.2, 0, 3.0, M['BRICK'])
    wseg_y('W3L2', 0.0, 2.0, -2.2, 0, 1.8, M['WALL'])
    wseg_y('W3R1', -2.0, -0.5, 2.2, 0, 3.0, M['WALL'])
    wseg_y('W3R2', -0.5, 2.0, 2.2, 0, 2.2, M['BRICK'])
    # back wall: plaster left, brick right, partial
    wseg_x('W3BackL', -2.2, 0.5, 2.0, 0, 3.0, M['WALL'])
    wseg_x('W3BackR', 0.5, 2.2, 2.0, 0, 1.5, M['BRICK'])
    brick_pile(M, -3.0, -3.2)
    brick_pile(M, 3.0, -3.4)
    box('CementBag', (-1.2, 1.2, 0.12), (0.35, 0.2, 0.12), M['CONC_DK'])

def layer_roof(M):
    """Stage-4 additions: full walls + window/door frames + plywood roof +
    rafters + ridge beam + lower tile rows + chimney + scaffold + spare tiles.
    (No footings/slab/skeleton — already present.)"""
    full_walls(M, M['WALL'])
    window_frame(M, -1.4)
    window_frame(M, 1.4)
    # door frame only (no door yet)
    box('DoorFrameL', (-0.62, -2.10, 1.15), (0.06, 0.04, 1.15), M['WHITE'])
    box('DoorFrameR', (0.62, -2.10, 1.15), (0.06, 0.04, 1.15), M['WHITE'])
    box('DoorFrameT', (0, -2.10, 2.28), (0.68, 0.04, 0.06), M['WHITE'])
    # roof: plywood deck + rafters + lower tile rows only
    roof_under(M, M['PLY'])
    for y in [-1.6, -0.8, 0.0, 0.8, 1.6]:
        rafter(M, 1, y)
        rafter(M, -1, y)
    cyl('RidgeBeam', (0, 0, 4.58), 0.09, 4.6, M['WOOD_DK'],
        rot=(math.radians(90), 0, 0))
    for i, d in enumerate([0.25, 0.67, 1.09, 1.51]):
        tile_row(M, 1, d, M['ROOF'] if i % 2 == 0 else M['ROOF2'])
        tile_row(M, -1, d, M['ROOF2'] if i % 2 == 0 else M['ROOF'])
    chimney(M)
    # simple scaffold on the left side
    for (x, y) in [(-3.1, -1.5), (-3.1, 1.5), (-3.9, -1.5), (-3.9, 1.5)]:
        cyl('ScaffPole', (x, y, 1.5), 0.05, 3.0, M['WOOD_DK'])
    box('ScaffPlank', (-3.5, 0, 2.2), (0.35, 1.9, 0.05), M['WOOD'])
    box('ScaffPlank2', (-3.5, 0, 1.1), (0.35, 1.9, 0.05), M['WOOD'])
    # spare tile stacks waiting to go up
    for i in range(3):
        box('SpareTile', (-3.5, -0.6, 2.30 + i * 0.08),
            (0.28, 0.35, 0.035), M['ROOF'] if i % 2 == 0 else M['ROOF2'])
    for i in range(3):
        box('SpareTileG', (2.9, -3.0, 0.08 + i * 0.08),
            (0.28, 0.35, 0.035), M['ROOF2'] if i % 2 == 0 else M['ROOF'])

def layer_finishing(M):
    """Stage-5 additions: windows/door/steps/porch/full roof/gutters/fence/
    path/plants/lamp. (No footings/slab/skeleton/full_walls — already present
    in stage 4.)"""
    # ---- windows: glowing glass + frames + cross bars + shutters
    for x in (-1.4, 1.4):
        box('WinGlass', (x, -2.03, 1.7), (0.5, 0.06, 0.5), M['WIN'])
        window_frame(M, x)
        for sx in (-0.78, 0.78):
            box('Shutter', (x + sx, -2.09, 1.7), (0.21, 0.03, 0.48),
                M['DOOR_DK'])
            box('ShutterSlat', (x + sx, -2.12, 1.7), (0.21, 0.02, 0.05),
                M['DOOR'])
    # side windows (surface-mounted, stylised)
    for sx in (-1, 1):
        box('SideWin', (sx * 2.33, 0, 1.7), (0.05, 0.45, 0.45), M['WIN'])
        box('SideWinBarV', (sx * 2.37, 0, 1.7), (0.03, 0.04, 0.45), M['WHITE'])
        box('SideWinBarH', (sx * 2.37, 0, 1.7), (0.03, 0.45, 0.04), M['WHITE'])
    # ---- paneled front door + knob + frame
    box('Door', (0, -2.03, 1.1), (0.55, 0.06, 1.1), M['DOOR'])
    for (px, pz) in [(-0.28, 1.65), (0.28, 1.65), (-0.28, 0.65), (0.28, 0.65)]:
        box('DoorPanel', (px, -2.10, pz), (0.18, 0.02, 0.35), M['DOOR_DK'])
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.07, location=(0.32, -2.12, 1.1))
    knob = bpy.context.active_object
    knob.name = 'Knob'
    knob.data.materials.append(M['WHITE'])
    box('DoorFrameL', (-0.62, -2.10, 1.15), (0.06, 0.04, 1.15), M['WHITE'])
    box('DoorFrameR', (0.62, -2.10, 1.15), (0.06, 0.04, 1.15), M['WHITE'])
    box('DoorFrameT', (0, -2.10, 2.28), (0.68, 0.04, 0.06), M['WHITE'])
    # ---- door steps
    box('Step1', (0, -2.45, 0.09), (0.75, 0.30, 0.09), M['PATH'])
    box('Step2', (0, -2.28, 0.18), (0.65, 0.18, 0.09), M['PATH'])
    # ---- small porch roof over the door on two posts
    prism_roof('PorchRoof', (0, -2.55, 0), 1.05, 0.85, 2.55, 2.92, M['ROOF'])
    cyl('PorchPostL', (-0.9, -2.9, 1.28), 0.07, 2.55, M['WOOD_DK'])
    cyl('PorchPostR', (0.9, -2.9, 1.28), 0.07, 2.55, M['WOOD_DK'])
    # ---- roof: full tile rows + ridge cap + chimney
    roof_under(M)
    for i, d in enumerate([0.25, 0.67, 1.09, 1.51, 1.93, 2.35, 2.77]):
        m1 = M['ROOF'] if i % 2 == 0 else M['ROOF2']
        m2 = M['ROOF2'] if i % 2 == 0 else M['ROOF']
        tile_row(M, 1, d, m1)
        tile_row(M, -1, d, m2)
    cyl('RidgeCap', (0, 0, 4.62), 0.14, 4.8, M['ROOF2'],
        rot=(math.radians(90), 0, 0))
    chimney(M)
    # ---- gutters + downspout
    box('GutterL', (-2.74, 0, 3.02), (0.07, 2.35, 0.07), M['GUTTER'])
    box('GutterR', (2.74, 0, 3.02), (0.07, 2.35, 0.07), M['GUTTER'])
    cyl('Downspout', (2.74, -2.2, 1.5), 0.06, 3.0, M['GUTTER'])
    cyl('DownElbow', (2.74, -2.2, 3.0), 0.06, 0.3, M['GUTTER'],
        rot=(math.radians(90), 0, 0))
    # ---- wooden fence along the front (gap at the path)
    for i in range(12):
        x = -5.5 + i * 1.0
        if -0.9 < x < 0.9:
            continue
        box('FencePost', (x, -6.2, 0.48), (0.06, 0.06, 0.48), M['WOOD_DK'])
    for (x0, x1) in [(-5.5, -0.9), (0.9, 5.5)]:
        cx = (x0 + x1) / 2
        w = (x1 - x0) / 2
        box('FenceRail', (cx, -6.2, 0.38), (w, 0.04, 0.06), M['WOOD'])
        box('FenceRail2', (cx, -6.2, 0.72), (w, 0.04, 0.06), M['WOOD'])
    # ---- stone path (slabs) from frame bottom to the door
    for i, y in enumerate([-6.8, -6.0, -5.2, -4.4, -3.6, -2.9]):
        box('PathSlab', (0.06 if i % 2 else -0.06, y, 0.03),
            (0.45, 0.32, 0.03), M['PATH'])
    # ---- plants / bushes / flowers by the walls
    ico('Bush1', (-2.9, -2.4, 0.4), 0.55, M['LEAF2'])
    ico('Bush2', (2.9, -2.4, 0.45), 0.5, M['LEAF'])
    ico('Bush3', (-2.9, 1.6, 0.4), 0.5, M['LEAF'])
    for (x, fm) in [(-1.9, 'FLOWER_R'), (-1.1, 'FLOWER_Y'), (1.1, 'FLOWER_P'),
                    (1.9, 'FLOWER_W'), (-0.7, 'FLOWER_P'), (0.7, 'FLOWER_R')]:
        cyl('FlowerStem', (x, -2.45, 0.22), 0.02, 0.35, M['LEAF'])
        ico('Flower', (x, -2.45, 0.45), 0.09, M[fm])
    # potted plants flanking the door
    for sx in (-1, 1):
        cyl('Pot', (sx * 1.15, -2.35, 0.18), 0.18, 0.36, M['BRICK_DK'])
        ico('PotPlant', (sx * 1.15, -2.35, 0.55), 0.28, M['LEAF2'])
    # ---- outdoor lamp by the door
    cyl('LampPost', (1.35, -2.35, 0.55), 0.04, 1.1, M['DARK'])
    box('LampHead', (1.35, -2.35, 1.18), (0.12, 0.12, 0.12), M['DARK'])
    ico('LampGlow', (1.35, -2.35, 1.12), 0.09, M['LAMP'])

# ---------------------------------------------------------------- render loop
# (name, filename, setup_fn, build_fn) — setup_fn None means base scene
jobs = [
    ('stage0_empty',   'stage0_empty.png',   'base',  None),
    ('drop_foundation', 'drop_foundation.png', 'layer', layer_foundation),
    ('drop_skeleton',   'drop_skeleton.png',   'layer', layer_skeleton),
    ('drop_walls',      'drop_walls.png',      'layer', layer_walls),
    ('drop_roof',       'drop_roof.png',       'layer', layer_roof),
    ('drop_finishing',  'drop_finishing.png',  'layer', layer_finishing),
]

timings = {}
for label, fname, kind, build_fn in jobs:
    t0 = time.time()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    M = make_materials()
    if kind == 'base':
        scene, cam = setup_base(M)
    else:
        scene, cam = setup_layer_scene(M)
        build_fn(M)
    out = os.path.join(OUTDIR, fname)
    scene.render.filepath = out
    bpy.ops.render.render(write_still=True)
    timings[label] = time.time() - t0
    print(f"{label.upper()} DONE in {timings[label]:.1f}s -> {out}")

print("ALL DROPS DONE", timings)
