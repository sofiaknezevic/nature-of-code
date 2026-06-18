let walker;
let colors = ['red', 'blue', 'green', 'yellow', 'indigo', 'orange', 'violet'];

function setup() {
  createCanvas(640, 240);
  walker = new Walker();
  background(255);
}

function draw() {
  walker.step();
  walker.show();
}

class Walker {
  constructor() {
    this.x = width / 2;
    this.y = height / 2;
  }

  step() {
    this.x += random(-5, 5);
    this.y += random(-5, 5);
  }

  show() {
    stroke(random(colors));
    strokeWeight(1);
    point(this.x, this.y);
  }
}
