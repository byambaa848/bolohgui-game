extends Node3D

const SaveGame = preload("res://scripts/save_game.gd")
const Dialogue = preload("res://scripts/dialogue.gd")
const Shagai = preload("res://scripts/shagai.gd")
const Archery = preload("res://scripts/archery.gd")
const Race = preload("res://scripts/race.gd")
const Landscape = preload("res://scripts/landscape.gd")
const SEASONS := ["Хавар", "Зун", "Намар", "Өвөл"]
const COURSE_ARROWS := ["→", "↘", "↓", "↙", "←", "↖", "↑", "↗"]
const ACTIONS := {
	"move_left": [KEY_A, KEY_LEFT], "move_right": [KEY_D, KEY_RIGHT],
	"move_forward": [KEY_W, KEY_UP], "move_back": [KEY_S, KEY_DOWN],
	"jump": [KEY_SPACE], "gallop": [KEY_SHIFT], "interact": [KEY_E], "dismiss": [KEY_ESCAPE],
}
const CAMERA_OFFSET := Vector3(2.3, 5.8, 11.5)
const CAMERA_LOOK_AHEAD := Vector3(2.3, 0.9, -2.35)

@onready var landscape = $Landscape
@onready var visitor = $Visitor
@onready var camera: Camera3D = $Camera
@onready var hud = $VisitHUD
@onready var ambience = $Ambience

var progress: Dictionary
var on_foot: Sprite3D
var riding: Sprite3D
var horse: Sprite3D
var banner: MeshInstance3D
var race := Race.new()
var shagai: RefCounted
var archery: RefCounted
var shagai_first := -1
var horse_rest := Landscape.HORSE_START
var host := Landscape.HOST
var festival := Landscape.FESTIVAL
var interaction := ""
var race_message := ""
var save_failed := false
var motion_clock := 0.0

func _ready() -> void:
	_bind_actions()
	progress = SaveGame.load_progress()
	if not FileAccess.file_exists(SaveGame.FILE):
		progress.season = 1
	visitor.position = landscape.marker_position(Vector3(-5.8, 0, 4.4))
	host = landscape.marker_position(host)
	festival = landscape.marker_position(festival)
	horse_rest = landscape.marker_position(horse_rest)
	on_foot = _sprite(visitor, "walker", Vector3.ZERO, 1.67)
	riding = _sprite(visitor, "rider", Vector3.ZERO, 2.55)
	riding.hide()
	horse = _sprite(self, "horse", horse_rest, 1.74)
	_sprite(self, "elder", host, 1.65)
	_marker("Өвөө", host, 2.14)
	_marker("Наадгай", festival, 1.94)
	_build_race_marker()
	camera.position = visitor.position + CAMERA_OFFSET
	camera.look_at(visitor.position + CAMERA_LOOK_AHEAD)
	hud.time_requested.connect(_toggle_time)
	hud.season_requested.connect(_next_season)
	hud.script_requested.connect(_toggle_script)
	hud.audio_requested.connect(_toggle_audio)
	hud.inventory_requested.connect(_inventory)
	hud.close_requested.connect(_close_dialog)
	hud.title_script.visible = progress.script
	_weather()

func _bind_actions() -> void:
	for action: String in ACTIONS:
		if InputMap.has_action(action):
			continue
		InputMap.add_action(action)
		for code: int in ACTIONS[action]:
			var event := InputEventKey.new()
			event.physical_keycode = code
			InputMap.action_add_event(action, event)

func _sprite(parent: Node3D, key: String, at: Vector3, height: float) -> Sprite3D:
	var sprite := Sprite3D.new()
	sprite.texture = load("res://art/" + key + ".png")
	sprite.pixel_size = height / sprite.texture.get_height()
	sprite.position = at + Vector3.UP * height * 0.5
	sprite.billboard = BaseMaterial3D.BILLBOARD_FIXED_Y
	sprite.alpha_cut = SpriteBase3D.ALPHA_CUT_DISCARD
	sprite.alpha_scissor_threshold = 0.38
	sprite.shaded = true
	sprite.texture_filter = BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
	parent.add_child(sprite)
	return sprite

func _marker(text: String, at: Vector3, y: float) -> void:
	var label := Label3D.new()
	label.text = text
	label.font_size = 60
	label.pixel_size = 0.005
	label.position = at + Vector3.UP * y
	label.billboard = BaseMaterial3D.BILLBOARD_ENABLED
	label.modulate = Color("ffdfa1")
	label.outline_modulate = Color("222b21")
	label.outline_size = 12
	add_child(label)

func _build_race_marker() -> void:
	banner = MeshInstance3D.new()
	var ring := TorusMesh.new()
	ring.inner_radius = 1.22
	ring.outer_radius = 1.49
	banner.mesh = ring
	var material := StandardMaterial3D.new()
	material.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	material.albedo_color = Color("f6c260")
	banner.material_override = material
	banner.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(banner)
	banner.hide()

func _process(delta: float) -> void:
	var focus: Vector3 = visitor.position
	camera.position = camera.position.lerp(focus + CAMERA_OFFSET, 1.0 - exp(-delta * 4.5))
	camera.look_at(camera.position - CAMERA_OFFSET + CAMERA_LOOK_AHEAD)
	var speed := Vector2(visitor.velocity.x, visitor.velocity.z).length()
	if absf(visitor.velocity.x) > 0.4:
		on_foot.flip_h = visitor.velocity.x < 0
		riding.flip_h = on_foot.flip_h
	motion_clock += delta * (6.0 + speed)
	on_foot.position.y = 0.835 + sin(motion_clock) * minf(speed * 0.014, 0.06)
	riding.position.y = 1.275 + sin(motion_clock) * minf(speed * 0.012, 0.10)
	ambience.footsteps(delta, visitor.mounted, speed)
	if race.running:
		_update_race(delta)
	if archery != null and hud.meter != null:
		hud.meter.value = archery.advance(delta)
	_update_hint()

func _unhandled_input(event: InputEvent) -> void:
	if event.is_action_pressed("dismiss") and hud.dialog.visible:
		_close_dialog()
		get_viewport().set_input_as_handled()
	elif event.is_action_pressed("interact") and not event.is_echo() and not hud.dialog.visible:
		_interact()
		get_viewport().set_input_as_handled()

func _nearest() -> String:
	if race.running:
		return ""
	if visitor.mounted:
		return "dismount"
	var selected := ""
	var nearest := 2.3
	var targets := {"mount": horse_rest, "talk": host, "festival": festival}
	for id: String in targets:
		var distance: float = visitor.position.distance_to(targets[id])
		if distance < nearest:
			selected = id
			nearest = distance
	return selected

func _update_hint() -> void:
	interaction = _nearest()
	var copy := {
		"mount": "E  ·  Морь унах", "dismount": "E  ·  Мориноос буух",
		"talk": "E  ·  Өвөөтэй ярилцах", "festival": "E  ·  Наадгай үзэх",
	}
	var fallback := "Өвөөтэй уулзахын тулд гэрийн улаан хаалга руу очоорой."
	if race.running:
		fallback = "Алтан тойрог дундуур дарааллаар нь давхиарай."
	hud.update_movement(copy.get(interaction, fallback), visitor.mounted, visitor.stamina)
	hud.race_status.text = "Ахиц хадгалахад алдаа гарлаа." if save_failed else race_message

func _interact() -> void:
	match _nearest():
		"mount": _set_mounted(true)
		"dismount": _set_mounted(false)
		"talk": _visit()
		"festival": _festival_menu()

func _set_mounted(value: bool) -> void:
	if visitor.mounted == value:
		return
	if value:
		visitor.velocity = Vector3.ZERO
	else:
		horse_rest = landscape.marker_position(visitor.position)
		horse.position = horse_rest + Vector3.UP * 0.87
		horse.flip_h = riding.flip_h
	visitor.mounted = value
	horse.visible = not value
	on_foot.visible = not value
	riding.visible = value

func _toggle_time() -> void:
	progress.night = not progress.night
	_weather()
	_save()

func _next_season() -> void:
	progress.season = (progress.season + 1) % SEASONS.size()
	_weather()
	_save()

func _toggle_script() -> void:
	progress.script = not progress.script
	hud.title_script.visible = progress.script
	_save()

func _toggle_audio() -> void:
	hud.sound_button.text = "Дуу хаах" if ambience.toggle() else "Дуу асаах"

func _weather() -> void:
	landscape.change_weather(progress.season, progress.night)
	hud.set_weather(SEASONS[progress.season], progress.night)
	ambience.night = progress.night

func _save() -> void:
	save_failed = SaveGame.save_progress(progress) != OK

func _card(title: String, copy: String, options: Array) -> void:
	visitor.blocked = true
	hud.show_card(title, copy, options)

func _close_dialog() -> void:
	archery = null
	hud.dialog.hide()
	visitor.blocked = false

func _inventory() -> void:
	if race.running:
		return
	archery = null
	var lines := PackedStringArray()
	for entry: Dictionary in Dialogue.VISIT:
		if entry.token in progress.tokens:
			lines.append("✓  " + entry.name)
	if lines.is_empty():
		lines.append("Өвөөтэй ярилцаад өвийн тэмдэг цуглуулаарай.")
	var names := {"shagai": "Шагай", "race": "Морь уралдуулах", "archery": "Сур харвах"}
	for key: String in SaveGame.ACTIVITIES:
		if progress.best.has(key):
			lines.append("%s · дээд оноо %d" % [names[key], progress.best[key]])
	_card("Өвийн сан · %d/3" % progress.tokens.size(), "\n".join(lines), [])

func _visit() -> void:
	_card("Өвөө", "За, энэ айлд бууж цай ууя. Үүдээр орохын өмнө юу хийхээ бодоорой.", [
		["Айлд зочлох", _question.bind(0)],
		["Наадгай асуух", _festival_menu],
	])

func _question(index: int) -> void:
	if index >= Dialogue.VISIT.size():
		_card("Айлчлал дууслаа", "Сайн явж ирээрэй гэж айлынхан үдлээ. Цуглуулсан тэмдгээ Өвийн сангаас харж болно.", [
			["Өвийн сан", _inventory],
		])
		return
	var entry: Dictionary = Dialogue.VISIT[index]
	var choices: Array = []
	for i in entry.options.size():
		choices.append([entry.options[i], _answer.bind(index, i)])
	_card(entry.name, entry.question, choices)

func _answer(index: int, selected: int) -> void:
	var entry: Dictionary = Dialogue.VISIT[index]
	var correct: bool = selected == entry.correct
	if correct and entry.token not in progress.tokens:
		progress.tokens.append(entry.token)
		_save()
	var choices := [["Цааш", _question.bind(index + 1)]]
	if not correct:
		choices.push_front(["Дахин оролдох", _question.bind(index)])
	_card("Зөв сонголт" if correct else "Өвөө ингэж тайлбарлав", entry.detail, choices)

func _festival_menu() -> void:
	archery = null
	_card("Талын наадгай", "Тоглох наадгайгаа сонгоорой.", [
		["Шагай няслах", _start_shagai],
		["Морь уралдуулах", _start_race],
		["Сур харвах", _start_archery],
	])

func _start_shagai() -> void:
	shagai = Shagai.new()
	_next_throw()

func _next_throw() -> void:
	shagai.throw_bones()
	shagai_first = -1
	_shagai_options()

func _shagai_options() -> void:
	var choices: Array = []
	for i in shagai.bones.size():
		if i != shagai_first:
			choices.append(["%d. %s" % [i + 1, shagai.bones[i]], _pick_bone.bind(i)])
	var advice := "Ижил талтай хоёр шагайг сонго."
	if shagai_first >= 0:
		advice = "Сонгосон тал  ·  " + shagai.bones[shagai_first] + "\nИжил талыг оноож няслаарай."
	_card("Шагай няслах · %d/%d" % [shagai.turn + 1, Shagai.ROUNDS], advice, choices)

func _pick_bone(index: int) -> void:
	if shagai_first < 0:
		shagai_first = index
		_shagai_options()
		return
	var hit: bool = shagai.flick(shagai_first, index)
	if shagai.turn >= Shagai.ROUNDS:
		_finish_activity("shagai", shagai.score, "Шагайн дүн")
	else:
		_card("Онов" if hit else "Зөрлөө", "Оноо %d/%d" % [shagai.score, Shagai.ROUNDS], [["Дахин орхих", _next_throw]])

func _start_archery() -> void:
	archery = Archery.new()
	_archery_card()

func _archery_card() -> void:
	_card("Сур харвах · %d/%d" % [archery.shots + 1, Archery.SHOTS], "Хэмжүүр голдоо ирэх мөчид харваарай.", [["Харвах", _shoot]])
	hud.add_meter()

func _shoot() -> void:
	var points: int = archery.shoot()
	if archery.shots >= Archery.SHOTS:
		var score: int = archery.score
		archery = null
		_finish_activity("archery", score, "Сурын дүн")
	else:
		_card("Энэ сумны оноо %d" % points, "Дараагийн сумаа бэлдээрэй.", [["Үргэлжлүүлэх", _archery_card]])

func _start_race() -> void:
	_close_dialog()
	visitor.position = festival
	_set_mounted(true)
	visitor.stamina = 100.0
	race.start()
	_show_checkpoint()

func _update_race(delta: float) -> void:
	var checkpoint := race.checkpoint
	var score := race.advance(visitor.position, delta)
	if score >= 0:
		banner.hide()
		race_message = ""
		_finish_activity("race", score, "Уралдааны дүн")
		return
	if checkpoint != race.checkpoint:
		_show_checkpoint()
	var goal: Vector3 = Race.CHECKPOINTS[race.checkpoint] - visitor.position
	var direction := Vector2(goal.x, goal.z)
	var arrow: String = COURSE_ARROWS[posmod(roundi(direction.angle() / (TAU / 8.0)), 8)]
	race_message = "Тойрог %d/%d  ·  %s %.0f м  ·  %.1f секунд" % [
		race.checkpoint + 1, Race.CHECKPOINTS.size(), arrow, direction.length(), Race.LIMIT - race.elapsed,
	]

func _show_checkpoint() -> void:
	banner.position = landscape.marker_position(Race.CHECKPOINTS[race.checkpoint]) + Vector3.UP * 0.10
	banner.show()

func _finish_activity(id: String, score: int, title: String) -> void:
	progress.best[id] = maxi(score, progress.best.get(id, 0))
	_save()
	_card(title, "Оноо %d  ·  Дээд оноо %d" % [score, progress.best[id]], [["Бусад наадгай", _festival_menu]])
