extends RefCounted

const SIDES := ["морь", "тэмээ", "хонь", "ямаа"]
const ROUNDS := 3
var turn := 0
var score := 0
var bones: Array[String] = []

func throw_bones() -> void:
	bones.clear()
	var pair: String = SIDES.pick_random()
	bones.append_array([pair, pair, SIDES.pick_random(), SIDES.pick_random()])
	bones.shuffle()

func flick(first: int, second: int) -> bool:
	var match_found := first != second and bones[first] == bones[second]
	score += 1 if match_found else 0
	turn += 1
	return match_found
