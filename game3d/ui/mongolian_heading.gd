extends Control

const FONT = preload("res://art/NotoSansMongolian-Regular.ttf")

func _init() -> void:
	custom_minimum_size = Vector2(64, 180)
	mouse_filter = Control.MOUSE_FILTER_IGNORE

func _draw() -> void:
	# The Mongolian OpenType font shapes the letters as one joined run.
	# Rotate the shaped line as a whole to read from top to bottom.
	draw_set_transform(Vector2(size.x * 0.48, 13), PI / 2)
	draw_string(FONT, Vector2.ZERO, "ᠮᠣᠩᠭᠣᠯ ᠶᠣᠰᠣ", HORIZONTAL_ALIGNMENT_LEFT, -1, 32, Color("f5d59c"))
