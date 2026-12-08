extends SceneTree

const World = preload("res://scenes/steppe.tscn")
const SaveGame = preload("res://scripts/save_game.gd")
const Shagai = preload("res://scripts/shagai.gd")
const Archery = preload("res://scripts/archery.gd")
const Race = preload("res://scripts/race.gd")

var failed := false

func _initialize() -> void:
	call_deferred("_run")

func _check(condition: bool, message: String) -> void:
	if not condition:
		failed = true
		push_error(message)

func _frames(count: int) -> void:
	for i in count:
		await physics_frame

func _run() -> void:
	var world = World.instantiate()
	if world.get_script() == null:
		world.free()
		push_error("The main Godot scene did not load its script.")
		quit(1)
		return
	root.add_child(world)
	await _frames(12)
	_check(world.visitor.is_on_floor(), "Player collision did not settle on the terrain")
	_check(world.horse.texture != null and world.riding.texture != null, "Horse and rider textures must load")
	_check(world.ambience.layers.size() == 2 and world.ambience.layers[0].stream != null, "Ambient tracks must load")
	if "--capture" in OS.get_cmdline_user_args():
		await RenderingServer.frame_post_draw
		_check(root.get_texture().get_image().save_png("/tmp/bolohgui-godot-preview.png") == OK, "Snapshot failed")

	var start: Vector3 = world.visitor.position
	Input.action_press("move_right")
	await _frames(18)
	Input.action_release("move_right")
	_check(world.visitor.position.x - start.x > 0.5, "Player did not move horizontally")
	Input.action_press("jump")
	await _frames(2)
	Input.action_release("jump")
	await _frames(8)
	_check(world.visitor.position.y > start.y + 0.35, "Player did not jump")

	world.visitor.position = world.horse_rest
	world._interact()
	_check(world.visitor.mounted and not world.horse.visible and world.riding.visible, "Mount transition failed")
	Input.action_press("move_back")
	Input.action_press("gallop")
	await _frames(24)
	Input.action_release("gallop")
	Input.action_release("move_back")
	_check(world.visitor.stamina < 95.0, "Galloping must drain stamina")
	world._interact()
	_check(not world.visitor.mounted and world.horse.visible, "Dismount transition failed")

	world.visitor.position = world.host
	world._interact()
	_check(world.visitor.blocked and world.hud.dialog.visible, "NPC interaction did not open")
	world.hud.options[0].pressed.emit()
	world.hud.options[1].pressed.emit()
	_check("threshold" not in world.progress.tokens, "Incorrect answer incorrectly awarded a token")
	world.hud.options[0].pressed.emit()
	world.hud.options[0].pressed.emit()
	_check("threshold" in world.progress.tokens, "Correct answer did not award a token")
	world._close_dialog()
	_check(not world.visitor.blocked, "Closing dialogue should resume movement")
	world._toggle_time()
	world._next_season()
	world._toggle_script()
	_check(world.landscape.target_energy < 1 and world.hud.title_script.visible, "Environment and script toggles did not apply")
	var restored := SaveGame.load_progress()
	_check("threshold" in restored.tokens and restored.night and restored.script, "Saved progress did not reload")
	world.progress.best.shagai = 2
	world._finish_activity("shagai", 1, "Шалгалт")
	_check(SaveGame.load_progress().best.shagai == 2, "Replaying must not lower the best score")

	var shagai := Shagai.new()
	shagai.throw_bones()
	var pair_exists := shagai.bones.any(func(side: String) -> bool: return shagai.bones.count(side) >= 2)
	_check(shagai.bones.size() == 4 and pair_exists, "Shagai roll must offer a matching pair")
	shagai.bones.assign(["ямаа", "морь", "ямаа", "хонь"])
	_check(shagai.flick(0, 2) and not shagai.flick(0, 1) and shagai.score == 1, "Shagai match scoring failed")
	var archery := Archery.new()
	_check(archery.shoot() == 3 and archery.shots == 1, "Centered shot must score three points")
	archery.advance(0.5)
	_check(archery.shoot() == 0, "Shot beyond the scoring band must miss")
	var race := Race.new()
	race.start()
	race.advance(Race.CHECKPOINTS[1], 1.0)
	_check(race.checkpoint == 0, "Race must require ordered markers")
	for marker: Vector3 in Race.CHECKPOINTS:
		race.advance(marker, 1.0)
	_check(not race.running and race.checkpoint == Race.CHECKPOINTS.size(), "Race must finish after all checkpoints")
	race.start()
	_check(race.advance(Vector3.ZERO, Race.LIMIT) == 0 and not race.running, "Race deadline did not stop the run")

	if not failed:
		print("Godot smoke: terrain collision, movement, jump, horse, stamina, dialogue, save/reload, weather, script and three mini-games passed.")
	quit(1 if failed else 0)
