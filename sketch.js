let clouds = [];

function setup() {
  const canvas = createCanvas(1120, 680);
  canvas.parent("sketch-holder");
  noStroke();

  clouds = [
    new Cloud(-220, 120, 300, 0.9, color(238, 238, 236, 230)),
    new Cloud(120, 210, 380, 0.5, color(174, 178, 178, 215)),
    new Cloud(500, 120, 340, 0.7, color(92, 96, 96, 220)),
    new Cloud(830, 230, 420, 0.45, color(224, 224, 222, 220)),
    new Cloud(-120, 470, 360, 0.62, color(96, 100, 100, 210)),
    new Cloud(270, 535, 420, 0.82, color(230, 230, 228, 225)),
    new Cloud(710, 480, 470, 0.52, color(108, 112, 112, 205)),
    new Cloud(1010, 575, 360, 0.75, color(236, 236, 234, 225)),
  ];
}

function draw() {
  background(158, 210, 223);

  for (let cloud of clouds) {
    cloud.move();
    cloud.show();
  }
}

class Cloud {
  constructor(x, y, size, speed, cloudColor) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.speed = speed;
    this.cloudColor = cloudColor;
    this.bobOffset = random(TWO_PI);
    this.parts = [
      { x: -0.36, y: 0.03, w: 0.58, h: 0.38 },
      { x: -0.12, y: -0.1, w: 0.62, h: 0.46 },
      { x: 0.16, y: -0.02, w: 0.72, h: 0.43 },
      { x: 0.42, y: 0.06, w: 0.48, h: 0.34 },
      { x: 0.0, y: 0.15, w: 0.86, h: 0.34 },
    ];
  }

  move() {
    this.x += this.speed;

    if (this.x - this.size > width + 80) {
      this.x = -this.size;
      this.y = random(75, height - 85);
    }
  }

  show() {
    const bob = sin(frameCount * 0.018 + this.bobOffset) * 8;

    for (let i = 0; i < this.parts.length; i++) {
      const part = this.parts[i];
      const shade = i % 2 === 0 ? 12 : -8;
      const lobeShift = sin(frameCount * 0.012 + this.bobOffset + i) * 5;

      fill(
        constrain(red(this.cloudColor) + shade, 0, 255),
        constrain(green(this.cloudColor) + shade, 0, 255),
        constrain(blue(this.cloudColor) + shade, 0, 255),
        alpha(this.cloudColor)
      );

      ellipse(
        this.x + part.x * this.size + lobeShift,
        this.y + part.y * this.size + bob,
        part.w * this.size,
        part.h * this.size
      );
    }
  }
}
