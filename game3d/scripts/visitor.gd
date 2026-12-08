extends CharacterBody3D

const WALK_SPEED := 3.8
const TROT_SPEED := 6.4
const GALLOP_SPEED := 10.0
const JUMP_SPEED := 5.2

var mounted := false
var stamina := 100.0
var blocked := false
var can_gallop := true

func _physics_process(delta: float) -> void:
	var input := Vector2.ZERO
	if not blocked:
		input = Input.get_vector("move_left", "move_right", "move_forward", "move_back")
	var wants_gallop := mounted and input.length_squared() > 0.01 and Input.is_action_pressed("gallop")
	var galloping := wants_gallop and can_gallop
	stamina = clampf(stamina + (-30.0 if galloping else 20.0) * delta, 0.0, 100.0)
	if stamina <= 0.0:
		can_gallop = false
	elif stamina >= 24.0:
		can_gallop = true
	var speed := (GALLOP_SPEED if galloping else TROT_SPEED) if mounted else WALK_SPEED
	velocity.x = move_toward(velocity.x, input.x * speed, delta * 32.0)
	velocity.z = move_toward(velocity.z, input.y * speed, delta * 32.0)
	if not is_on_floor():
		velocity.y -= 18.0 * delta
	elif not blocked and not mounted and Input.is_action_just_pressed("jump"):
		velocity.y = JUMP_SPEED
	move_and_slide()
	if global_position.y < -5.0:
		velocity = Vector3.ZERO
		global_position = Vector3(-6.0, 2.0, 5.0)
