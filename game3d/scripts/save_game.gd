extends RefCounted

const FILE = "user://steppe-save.json"
const VERSION = 1
const TOKENS = ["threshold", "tea", "farewell"]
const ACTIVITIES = ["shagai", "race", "archery"]

static func new_progress() -> Dictionary:
	return {"tokens": [], "best": {}, "season": 0, "night": false, "script": false}

static func load_progress(path := FILE) -> Dictionary:
	var progress := new_progress()
	if not FileAccess.file_exists(path):
		return progress
	var data: Variant = JSON.parse_string(FileAccess.get_file_as_string(path))
	if not data is Dictionary or data.get("version") != VERSION:
		return progress
	if data.get("tokens") is Array:
		for token: String in TOKENS:
			if token in data.tokens:
				progress.tokens.append(token)
	if data.get("best") is Dictionary:
		for activity: String in ACTIVITIES:
			var score: Variant = data.best.get(activity)
			if (score is float or score is int) and score >= 0 and score <= 100000:
				progress.best[activity] = int(score)
	var season: Variant = data.get("season")
	if season is float or season is int:
		progress.season = clampi(int(season), 0, 3)
	progress.night = data.get("night") == true
	progress.script = data.get("script") == true
	return progress

static func save_progress(progress: Dictionary, path := FILE) -> Error:
	var data := progress.duplicate(true)
	data.version = VERSION
	var file := FileAccess.open(path + ".tmp", FileAccess.WRITE)
	if file == null:
		return FileAccess.get_open_error()
	file.store_string(JSON.stringify(data, "\t"))
	file.flush()
	var error := file.get_error()
	file.close()
	if error != OK:
		return error
	return DirAccess.rename_absolute(path + ".tmp", path)
