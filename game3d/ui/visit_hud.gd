extends CanvasLayer

signal time_requested
signal season_requested
signal audio_requested
signal script_requested
signal inventory_requested
signal close_requested

const MongolianHeading = preload("res://ui/mongolian_heading.gd")
const INK := Color("172824")
const PAPER := Color("f5ebd5")
const GOLD := Color("f5d59c")
const SOFT := Color("cdcbb8")

var root: Control
var hud_status: Label
var weather: Label
var hint: Label
var race_status: Label
var stamina: ProgressBar
var stamina_box: HBoxContainer
var dialog: PanelContainer
var dialog_rows: VBoxContainer
var meter: ProgressBar
var title_script: Control
var sound_button: Button
var options: Array[Button] = []

func _ready() -> void:
	var theme := Theme.new()
	theme.default_font_size = 16
	theme.set_color("font_color", "Label", PAPER)
	theme.set_color("font_color", "Button", PAPER)
	theme.set_color("font_hover_color", "Button", GOLD)
	theme.set_stylebox("normal", "Button", _style(Color("2d4038"), Color("536354"), 8, 9))
	theme.set_stylebox("hover", "Button", _style(Color("3f5549"), GOLD, 8, 9))
	theme.set_stylebox("pressed", "Button", _style(Color("1c2824"), GOLD, 8, 9))
	theme.set_stylebox("focus", "Button", _style(Color(0, 0, 0, 0), GOLD, 8, 0))
	root = Control.new()
	root.theme = theme
	root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(root)
	root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_build_header()
	_build_footer()
	title_script = MongolianHeading.new()
	root.add_child(title_script)
	title_script.set_anchors_and_offsets_preset(Control.PRESET_CENTER_RIGHT)
	title_script.position += Vector2(-55, -90)
	title_script.hide()
	dialog = PanelContainer.new()
	dialog.add_theme_stylebox_override("panel", _style(Color("192b25f7"), Color("aa996c"), 14, 24))
	root.add_child(dialog)
	dialog.set_anchors_and_offsets_preset(Control.PRESET_CENTER)
	dialog.offset_left = -265
	dialog.offset_right = 265
	dialog.offset_top = -195
	dialog.offset_bottom = 195
	dialog_rows = VBoxContainer.new()
	dialog_rows.add_theme_constant_override("separation", 10)
	dialog.add_child(dialog_rows)
	dialog.hide()

func _style(background: Color, border: Color, radius: int, padding: int) -> StyleBoxFlat:
	var box := StyleBoxFlat.new()
	box.bg_color = background
	box.border_color = border
	box.set_border_width_all(1)
	box.set_corner_radius_all(radius)
	box.content_margin_left = padding
	box.content_margin_right = padding
	box.content_margin_top = padding
	box.content_margin_bottom = padding
	return box

func _label(text: String, size: int, color := PAPER) -> Label:
	var label := Label.new()
	label.text = text
	label.add_theme_font_size_override("font_size", size)
	label.add_theme_color_override("font_color", color)
	return label

func _button(text: String, action: Callable) -> Button:
	var button := Button.new()
	button.text = text
	button.pressed.connect(action)
	return button

func _build_header() -> void:
	var bar := PanelContainer.new()
	bar.add_theme_stylebox_override("panel", _style(Color("182a24ef"), Color("697365"), 12, 14))
	root.add_child(bar)
	bar.set_anchors_and_offsets_preset(Control.PRESET_TOP_WIDE)
	bar.offset_left = 18
	bar.offset_right = -18
	bar.offset_top = 16
	var row := HBoxContainer.new()
	row.add_theme_constant_override("separation", 10)
	bar.add_child(row)
	var identity := VBoxContainer.new()
	identity.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	row.add_child(identity)
	identity.add_child(_label("БОЛОХГҮЙ!  ·  Талын аялал", 22, GOLD))
	weather = _label("", 13, SOFT)
	identity.add_child(weather)
	row.add_child(_button("Өдөр / шөнө", func() -> void: time_requested.emit()))
	row.add_child(_button("Улирал", func() -> void: season_requested.emit()))
	row.add_child(_button("Бичиг", func() -> void: script_requested.emit()))
	sound_button = _button("Дуу асаах", func() -> void: audio_requested.emit())
	row.add_child(sound_button)
	row.add_child(_button("Өвийн сан", func() -> void: inventory_requested.emit()))

func _build_footer() -> void:
	var footer := PanelContainer.new()
	footer.add_theme_stylebox_override("panel", _style(Color("182a24ee"), Color("697365"), 12, 12))
	root.add_child(footer)
	footer.set_anchors_and_offsets_preset(Control.PRESET_BOTTOM_WIDE)
	footer.offset_left = 18
	footer.offset_right = -18
	footer.offset_top = -126
	footer.offset_bottom = -16
	var rows := VBoxContainer.new()
	rows.add_theme_constant_override("separation", 5)
	footer.add_child(rows)
	hint = _label("", 18, GOLD)
	rows.add_child(hint)
	var row := HBoxContainer.new()
	row.add_theme_constant_override("separation", 20)
	rows.add_child(row)
	hud_status = _label("WASD / сум  ·  Явах    Space  ·  Үсрэх    Shift  ·  Давхих", 13, SOFT)
	hud_status.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	row.add_child(hud_status)
	stamina_box = HBoxContainer.new()
	stamina_box.add_child(_label("Морины тэнхээ", 13, SOFT))
	stamina = ProgressBar.new()
	stamina.show_percentage = false
	stamina.custom_minimum_size = Vector2(130, 12)
	stamina_box.add_child(stamina)
	row.add_child(stamina_box)
	race_status = _label("", 14, GOLD)
	rows.add_child(race_status)

func set_weather(season: String, night: bool) -> void:
	weather.text = "%s  ·  %s" % [season, "Шөнө" if night else "Өдөр"]

func update_movement(text: String, riding: bool, energy: float) -> void:
	hint.text = text
	stamina_box.visible = riding
	stamina.value = energy

func show_card(title: String, description: String, choices: Array) -> void:
	for old in dialog_rows.get_children():
		dialog_rows.remove_child(old)
		old.queue_free()
	options.clear()
	meter = null
	var heading := _label(title, 25, GOLD)
	dialog_rows.add_child(heading)
	var copy := _label(description, 16)
	copy.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	dialog_rows.add_child(copy)
	for choice: Array in choices:
		var button := _button(choice[0], choice[1])
		options.append(button)
		dialog_rows.add_child(button)
	dialog_rows.add_child(_button("Хаах  ·  Esc", func() -> void: close_requested.emit()))
	dialog.show()
	if not options.is_empty():
		options[0].grab_focus()

func add_meter() -> void:
	meter = ProgressBar.new()
	meter.show_percentage = false
	meter.custom_minimum_size = Vector2(0, 15)
	dialog_rows.add_child(meter)
	dialog_rows.move_child(meter, 2)
