extends Node3D

const GER := Vector3(0, 0, -2)
const HORSE_START := Vector3(-4, 0, 1)
const HOST := Vector3(1.8, 0, 1.6)
const FESTIVAL := Vector3(5.4, 0, 2.6)
const GRASS_PALETTES := [Color("7d8d55"), Color("92985f"), Color("b28556"), Color("b3c0c8")]
const SKY_PALETTES := [Color("b9d9e3"), Color("a6d2e4"), Color("ddc2a1"), Color("c4d5e1")]
const HALF_GRID := 32
const GROUND_STEP := 1.75

var sun: DirectionalLight3D
var sky: ProceduralSkyMaterial
var atmosphere: Environment
var land_material := StandardMaterial3D.new()
var grass_material := StandardMaterial3D.new()
var current_ground := GRASS_PALETTES[1]
var current_sky := SKY_PALETTES[1]
var current_light := Color("ffe1b0")
var target_ground := current_ground
var target_sky := current_sky
var target_light := current_light
var target_energy := 0.83
var target_sun_x := -40.0

func _ready() -> void:
	_build_atmosphere()
	_build_terrain()
	_build_ger()
	_build_grass()
	_build_festival()

func change_weather(season: int, night: bool) -> void:
	target_ground = GRASS_PALETTES[season]
	target_sky = Color("263b66") if night else SKY_PALETTES[season]
	target_light = Color("9db4f1") if night else Color("ffe1b0")
	target_energy = 0.35 if night else 0.83
	target_sun_x = -26.0 if night else -40.0

func _process(delta: float) -> void:
	var weight := 1.0 - exp(-delta * 2.1)
	current_ground = current_ground.lerp(target_ground, weight)
	current_sky = current_sky.lerp(target_sky, weight)
	current_light = current_light.lerp(target_light, weight)
	sun.light_energy = lerpf(sun.light_energy, target_energy, weight)
	sun.rotation_degrees.x = lerpf(sun.rotation_degrees.x, target_sun_x, weight)
	sun.light_color = current_light
	land_material.albedo_color = current_ground
	grass_material.albedo_color = current_ground.darkened(0.38)
	sky.sky_top_color = current_sky.darkened(0.25)
	sky.sky_horizon_color = current_sky
	sky.ground_horizon_color = current_sky
	atmosphere.fog_light_color = current_sky
	atmosphere.ambient_light_color = current_sky.lightened(0.3)

func ground_height(x: float, z: float) -> float:
	var distance := Vector2(x, z).length()
	var fade := smoothstep(7.0, 21.0, distance)
	var ridges := sin(x * 0.155 + z * 0.14) * 1.6 + cos(z * 0.21 - x * 0.035) * 1.7
	var distant := smoothstep(15.0, 45.0, distance)
	return fade * (ridges + 2.3 + sin((x + z) * 0.34) * 0.38) + distant * (3.0 + sin(x * 0.13) * 2.2)

func marker_position(point: Vector3) -> Vector3:
	return Vector3(point.x, ground_height(point.x, point.z), point.z)

func _build_atmosphere() -> void:
	sky = ProceduralSkyMaterial.new()
	sky.sky_curve = 0.22
	var sky_resource := Sky.new()
	sky_resource.sky_material = sky
	atmosphere = Environment.new()
	atmosphere.background_mode = Environment.BG_SKY
	atmosphere.sky = sky_resource
	atmosphere.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	atmosphere.ambient_light_energy = 0.28
	atmosphere.fog_enabled = true
	atmosphere.fog_density = 0.006
	var world := WorldEnvironment.new()
	world.environment = atmosphere
	add_child(world)
	sun = DirectionalLight3D.new()
	sun.rotation_degrees = Vector3(-40, -35, 0)
	sun.light_energy = 0.83
	sun.shadow_enabled = true
	sun.directional_shadow_max_distance = 50.0
	add_child(sun)

func _vertex(surface: SurfaceTool, x: float, z: float) -> void:
	var height := ground_height(x, z)
	var path := smoothstep(0.2, 2.2, absf(x + 0.35 * z))
	var field := 0.71 + 0.10 * sin(x * 0.72 + z * 0.41) + 0.06 * cos(z * 1.47 - x)
	surface.set_color(Color(field, field, field * 0.85).lerp(Color("d2ae8d"), (1.0 - path) * 0.52))
	surface.add_vertex(Vector3(x, height, z))

func _build_terrain() -> void:
	var surface := SurfaceTool.new()
	surface.begin(Mesh.PRIMITIVE_TRIANGLES)
	for ix in range(-HALF_GRID, HALF_GRID):
		for iz in range(-HALF_GRID, HALF_GRID):
			var x := ix * GROUND_STEP
			var z := iz * GROUND_STEP
			_vertex(surface, x, z)
			_vertex(surface, x + GROUND_STEP, z)
			_vertex(surface, x, z + GROUND_STEP)
			_vertex(surface, x + GROUND_STEP, z)
			_vertex(surface, x + GROUND_STEP, z + GROUND_STEP)
			_vertex(surface, x, z + GROUND_STEP)
	surface.generate_normals()
	surface.index()
	var terrain := MeshInstance3D.new()
	terrain.mesh = surface.commit()
	land_material.vertex_color_use_as_albedo = true
	terrain.material_override = land_material
	add_child(terrain)
	terrain.create_trimesh_collision()

func _material(color: Color, path := "") -> StandardMaterial3D:
	var material := StandardMaterial3D.new()
	material.albedo_color = color
	material.roughness = 0.92
	if not path.is_empty():
		material.albedo_texture = load(path)
	return material

func _mesh(mesh: Mesh, at: Vector3, material: Material) -> MeshInstance3D:
	var instance := MeshInstance3D.new()
	instance.mesh = mesh
	instance.position = at
	instance.material_override = material
	add_child(instance)
	return instance

func _box(size: Vector3, at: Vector3, material: Material) -> void:
	var mesh := BoxMesh.new()
	mesh.size = size
	_mesh(mesh, at, material)

func _cylinder(top: float, bottom: float, height: float, at: Vector3, material: Material) -> void:
	var mesh := CylinderMesh.new()
	mesh.top_radius = top
	mesh.bottom_radius = bottom
	mesh.height = height
	mesh.radial_segments = 40
	_mesh(mesh, at, material)

func _build_ger() -> void:
	var felt := _material(Color.WHITE, "res://art/felt.webp")
	var wood := _material(Color("683026"))
	var dark := _material(Color("3e352b"))
	var door := _material(Color.WHITE, "res://art/door.webp")
	_cylinder(2.55, 2.56, 1.42, GER + Vector3(0, 0.71, 0), felt)
	_cylinder(0.42, 2.64, 0.96, GER + Vector3(0, 1.9, 0), felt)
	_cylinder(0.45, 0.45, 0.10, GER + Vector3(0, 2.40, 0), wood)
	_cylinder(0.11, 0.11, 0.98, GER + Vector3(0.66, 2.48, -0.28), dark)
	for height in [0.36, 1.10, 1.45]:
		_cylinder(2.58, 2.58, 0.036, GER + Vector3(0, height, 0), dark)
	_box(Vector3(1.18, 1.55, 0.20), GER + Vector3(0, 0.79, 2.46), wood)
	var painted_door := QuadMesh.new()
	painted_door.size = Vector2(0.99, 1.30)
	_mesh(painted_door, GER + Vector3(0, 0.79, 2.57), door)
	_box(Vector3(1.42, 0.13, 0.66), GER + Vector3(0, 0.08, 2.57), dark)
	var body := StaticBody3D.new()
	body.position = GER + Vector3(0, 1.0, 0)
	var collision := CollisionShape3D.new()
	var shape := CylinderShape3D.new()
	shape.radius = 2.54
	shape.height = 2.0
	collision.shape = shape
	body.add_child(collision)
	add_child(body)

func _build_grass() -> void:
	var leaves := SurfaceTool.new()
	leaves.begin(Mesh.PRIMITIVE_TRIANGLES)
	leaves.add_vertex(Vector3(-0.16, 0, 0))
	leaves.add_vertex(Vector3(-0.05, 0.31, -0.04))
	leaves.add_vertex(Vector3(-0.08, 0, 0.02))
	leaves.add_vertex(Vector3(-0.03, 0, -0.06))
	leaves.add_vertex(Vector3(0.13, 0.38, -0.08))
	leaves.add_vertex(Vector3(0.05, 0, -0.05))
	leaves.add_vertex(Vector3(0.08, 0, 0.14))
	leaves.add_vertex(Vector3(0.14, 0.23, 0.08))
	leaves.add_vertex(Vector3(0.12, 0, 0.06))
	leaves.generate_normals()
	grass_material.cull_mode = BaseMaterial3D.CULL_DISABLED
	grass_material.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	var grass := MultiMesh.new()
	grass.transform_format = MultiMesh.TRANSFORM_3D
	grass.mesh = leaves.commit()
	var transforms: Array[Transform3D] = []
	var random := RandomNumberGenerator.new()
	random.seed = 2808
	for i in 2200:
		var x := random.randf_range(-26.0, 26.0)
		var z := random.randf_range(-30.0, 24.0)
		if Vector2(x, z + 2.0).length() < 3.1 or absf(x + z * 0.35) < 1.2:
			continue
		var scale := random.randf_range(0.5, 1.4)
		var basis := Basis(Vector3.UP, random.randf_range(0.0, TAU)).scaled(Vector3.ONE * scale)
		transforms.append(Transform3D(basis, Vector3(x, ground_height(x, z) - 0.025, z)))
	grass.instance_count = transforms.size()
	for i in transforms.size():
		grass.set_instance_transform(i, transforms[i])
	var instance := MultiMeshInstance3D.new()
	instance.multimesh = grass
	instance.material_override = grass_material
	instance.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(instance)

func _build_festival() -> void:
	var rug := _material(Color("9d482e"))
	var trim := _material(Color("e0af68"))
	_box(Vector3(2.6, 0.045, 1.6), FESTIVAL, rug)
	for side in [-1, 1]:
		_box(Vector3(2.53, 0.052, 0.09), FESTIVAL + Vector3(0, 0, side * 0.69), trim)
	var post := _material(Color("785241"))
	_box(Vector3(0.11, 1.35, 0.11), FESTIVAL + Vector3(0, 0.65, -0.90), post)
	_box(Vector3(0.70, 0.34, 0.09), FESTIVAL + Vector3(0, 1.37, -0.90), post)
