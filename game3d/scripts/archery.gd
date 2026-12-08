extends RefCounted

const SHOTS := 3
var time := 0.0
var shots := 0
var score := 0

func advance(delta: float) -> float:
	time += delta
	return 50.0 + 50.0 * sin(time * (2.9 + shots * 0.7))

func shoot() -> int:
	var distance := absf(advance(0.0) - 50.0)
	var points := 3 if distance <= 7.0 else (1 if distance <= 19.0 else 0)
	score += points
	shots += 1
	return points
