function clamp (v: number) {
    if (v < 0) {
        return 0
    }
    if (v > 4) {
        return 4
    }
    return v
}
input.onButtonPressed(Button.A, function () {
    mode = (mode + 1) % 2
    clear()
})
function draw (px: number, py: number) {
    led.plotBrightness(px, py, 9)
}
function clear () {
    for (let ix = 0; ix <= 4; ix++) {
        for (let iy = 0; iy <= 4; iy++) {
            led.plotBrightness(ix, iy, 0)
        }
    }
}
input.onGesture(Gesture.Shake, function () {
    x = 2
    y = 2
    vx = 0
    vy = 0
})
let vy = 0
let vx = 0
let mode = 0
let y = 0
let x = 0
x = 2
y = 2
basic.forever(function () {
    let ax: number;
let ay: number;
clear()
    if (mode == 0) {
        ax = input.acceleration(Dimension.X)
        ay = input.acceleration(Dimension.Y)
        vx = vx + Math.idiv(ax, 400)
        vy = vy + Math.idiv(ay, 400)
        x = clamp(x + vx)
        y = clamp(y + vy)
        draw(x, y)
    } else {
        for (let i = 0; i <= 4; i++) {
            led.plotBrightness(i, (i + x) % 5, 9)
        }
    }
    basic.pause(80)
})
