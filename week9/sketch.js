function setup() {
  let canvas = createCanvas(800, 600);
  canvas.parent("sketch");

  background(242, 238, 225);
  noStroke();
}

function draw() {
  if (mouseIsPressed) {
    let speed = dist(mouseX, mouseY, pmouseX, pmouseY);
    let size = map(speed, 0, 50, 45, 5, true);
    let ink = map(speed, 0, 50, 30, 5, true);

    for (let i = 0; i < 50; i++) {
      let x = mouseX + randomGaussian(0, size / 3);
      let y = mouseY + randomGaussian(0, size / 3);

      fill(0, ink);
      circle(x, y, random(1, size / 2));
    }
  }
}