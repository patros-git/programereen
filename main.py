def clamp(v: number):
    if v < 0:
        return 0
    if v > 4:
        return 4
    return v

def on_button_pressed_a():
    global mode
    mode = (mode + 1) % 2
    clear()
input.on_button_pressed(Button.A, on_button_pressed_a)

def draw(px: number, py: number):
    led.plot_brightness(px, py, 9)
def clear():
    for ix in range(5):
        for iy in range(5):
            led.plot_brightness(ix, iy, 0)

def on_gesture_shake():
    global x, y, vx, vy
    x = 2
    y = 2
    vx = 0
    vy = 0
input.on_gesture(Gesture.SHAKE, on_gesture_shake)

vy = 0
vx = 0
mode = 0
y = 0
x = 0
x = 2
y = 2

def on_forever():
    global vx, vy, x, y
    clear()
    if mode == 0:
        ax = input.acceleration(Dimension.X)
        ay = input.acceleration(Dimension.Y)
        vx = vx + Math.idiv(ax, 400)
        vy = vy + Math.idiv(ay, 400)
        x = clamp(x + vx)
        y = clamp(y + vy)
        draw(x, y)
    else:
        for i in range(5):
            led.plot_brightness(i, (i + x) % 5, 9)
    basic.pause(80)
basic.forever(on_forever)
