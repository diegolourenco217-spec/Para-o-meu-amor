let creatures = [];
let targetX, targetY;

function setup() {
  createCanvas(windowWidth, windowHeight);
  targetX = width / 2;
  targetY = height / 2;

  for (let i = 0; i < 12; i++) {
    creatures.push(new Creature(random(width), random(height)));
  }
}

function draw() {
  background(0, 40);

  for (let c of creatures) {
    c.update();
    c.display();
  }
}

function touchMoved() {
  targetX = mouseX;
  targetY = mouseY;
  return false;
}

function mouseMoved() {
  targetX = mouseX;
  targetY = mouseY;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

class Creature {
  constructor(x, y) {
    this.pos = createVector(x, y);
    this.vel = p5.Vector.random2D();
    this.size = random(40, 90);
    this.offset = random(1000);
  }

  update() {
    let angle = noise(this.pos.x * 0.002, this.pos.y * 0.002, this.offset) * TWO_PI * 2;
    let dir = createVector(cos(angle), sin(angle));

    let target = createVector(targetX, targetY);
    let attraction = p5.Vector.sub(target, this.pos).setMag(0.3);

    this.vel.add(dir.mult(0.5));
    this.vel.add(attraction);
    this.vel.limit(2);

    this.pos.add(this.vel);
    this.offset += 0.01;
  }

  display() {
    noStroke();
    fill(100, 150, 255, 180);
    ellipse(this.pos.x, this.pos.y, this.size);
  }
}
