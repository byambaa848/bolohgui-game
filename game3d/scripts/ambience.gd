extends Node

const STREAMS := ["res://audio/wind.ogg", "res://audio/evening.ogg"]

var layers: Array[AudioStreamPlayer] = []
var steps: AudioStreamPlayer
var enabled := false
var night := false
var stride_time := 0.0

func _ready() -> void:
	for path: String in STREAMS:
		var player := AudioStreamPlayer.new()
		player.stream = load(path)
		player.volume_db = -60.0
		add_child(player)
		layers.append(player)
	steps = AudioStreamPlayer.new()
	steps.stream = load("res://audio/hoof.wav")
	steps.volume_db = -16.0
	add_child(steps)

func toggle() -> bool:
	enabled = not enabled
	if enabled:
		for layer in layers:
			if not layer.playing:
				layer.play()
	return enabled

func _process(delta: float) -> void:
	for i in layers.size():
		var audible := enabled and ((i == 1) == night)
		var layer := layers[i]
		layer.volume_db = move_toward(layer.volume_db, -11.0 if audible else -60.0, delta * 23.0)
		if not enabled and layer.volume_db <= -59.0:
			layer.stop()

func footsteps(delta: float, riding: bool, speed: float) -> void:
	if not enabled or not riding or speed < 1.0:
		stride_time = 0.0
		return
	stride_time += delta
	if stride_time >= (0.35 if speed > 7.0 else 0.57):
		stride_time = 0.0
		steps.play()
