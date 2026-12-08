extends RefCounted

const CHECKPOINTS := [Vector3(9, 0, 6), Vector3(3, 0, 13), Vector3(-7, 0, 10), Vector3(-10, 0, 0), Vector3(-4, 0, 2)]
const RADIUS := 1.7
const LIMIT := 45.0

var running := false
var checkpoint := 0
var elapsed := 0.0

func start() -> void:
	running = true
	checkpoint = 0
	elapsed = 0.0

# -1 means the race is ongoing; a nonnegative value is the final score.
func advance(at: Vector3, delta: float) -> int:
	elapsed += delta
	if elapsed >= LIMIT:
		running = false
		return 0
	var here := Vector2(at.x, at.z)
	var goal: Vector3 = CHECKPOINTS[checkpoint]
	if here.distance_to(Vector2(goal.x, goal.z)) <= RADIUS:
		checkpoint += 1
		if checkpoint == CHECKPOINTS.size():
			running = false
			return maxi(1, roundi((LIMIT - elapsed) * 10.0))
	return -1
