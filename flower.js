let plants = [];

let growth = 0;

function setup() {

  let container = document.getElementById("flower-container");

  let canvas = createCanvas(

    container.clientWidth,

    container.clientHeight

  );

  canvas.parent("flower-container");

  angleMode(DEGREES);

  generateGarden();

}

function generateGarden() {

  plants = [];

  randomSeed(25);

  // Plants gradually become taller toward the right

  for (let i = 0; i < 18; i++) {

  let x = map(i, 0, 17, width * 0.23, width - 50);

  let heightScale = map(i, 0, 17, 0.25, 1);

    plants.push({

     x: x + random(-35, 35),
      y: height - random(10, 35),

      height: random(90, 180) * heightScale,

      branches: [],

      phase: random(360)

    });

  }

  for (let plant of plants) {

    createBranch(

      plant.branches,

      0,

      0,

      -90,

      plant.height * 0.35,

      0

    );

  }

}

function createBranch(branches, x, y, angle, length, depth) {

  if (depth > 4 || length < 4) return;

  let x2 = x + cos(angle) * length;

  let y2 = y + sin(angle) * length;

  branches.push({

    x1: x,

    y1: y,

    x2: x2,

    y2: y2,

    depth: depth

  });

  if (depth === 4) return;

  let nextLength = length * random(0.65, 0.8);

  createBranch(

    branches,

    x2,

    y2,

    angle - random(18, 35),

    nextLength,

    depth + 1

  );

  createBranch(

    branches,

    x2,

    y2,

    angle + random(18, 35),

    nextLength,

    depth + 1

  );

}

function draw() {

  clear();

  growth = min(growth + 0.005, 1);

  for (let plant of plants) {

    push();

    translate(plant.x, plant.y);

    let sway = sin(frameCount * 0.5 + plant.phase) * 2;

    rotate(sway);

    let visible = floor(plant.branches.length * growth);

    for (let i = 0; i < visible; i++) {

      let branch = plant.branches[i];

      stroke(35, 100, 65, 180);

      strokeWeight(max(0.5, 2 - branch.depth * 0.3));

      line(

        branch.x1,

        branch.y1,

        branch.x2,

        branch.y2

      );

      // Small leaves at branch tips

      if (branch.depth >= 3) {

        noFill();

        stroke(255, 255, 235, 160);

        strokeWeight(0.7);

        push();

        translate(branch.x2, branch.y2);

        rotate(25);

        ellipse(0, 0, 5, 11);

        pop();

      }

    }

    pop();

  }

}

function windowResized() {

  let container = document.getElementById("flower-container");

  resizeCanvas(

    container.clientWidth,

    container.clientHeight

  );

  generateGarden();

}

// ========================================
// BOTANICAL GRASS
// ========================================

new p5(function (p) {

  let grasses = [];
  let growth = 0;
  let container;

  p.setup = function () {

 container = document.getElementById("grass-container");

if (!container) {
  container = document.createElement("div");
  container.id = "grass-container";
  document.body.appendChild(container);
}

   let canvas = p.createCanvas(
  container.clientWidth || p.windowWidth,
  container.clientHeight || 120
);

canvas.parent("grass-container");

    generateGrass();
  };

  function generateGrass() {

    grasses = [];

    for (let x = 10; x < p.width; x += p.random(18, 50)) {

      grasses.push({
        x: x,
     h: p.map(x, 0, p.width, 100, 25) + p.random(-10, 10),
        bend: p.random(-18, 18),
        phase: p.random(p.TWO_PI),
        leaves: p.floor(p.random(3, 6)),
        seed: p.random() > 0.45
      });

    }
  }

  p.draw = function () {

    p.clear();

    growth = p.min(growth + 0.005, 1);

    for (let grass of grasses) {

      let h = grass.h * growth;

      let bend = grass.bend * growth +
        p.sin(p.frameCount * 0.015 + grass.x * 0.013)
        * 6 * growth;

      let x = grass.x;
      let y = p.height - 5;

      // Stem

      p.noFill();
      p.stroke("#4c8158");
      p.strokeWeight(1.2);

      p.bezier(
        x, y,
        x, y - h * 0.33,
        x + bend / 3, y - h * 0.66,
        x + bend, y - h
      );

      // Delicate leaves

      for (let i = 0; i < grass.leaves; i++) {

        let t = 0.15 + i * 0.13;
        let lx = x + bend * t * t;
        let ly = y - h * t;

        let side = i % 2 === 0 ? -1 : 1;
        let length = h * (0.31 - i * 0.025);

        let tx = lx + side * length * 0.65;
        let ty = ly - length * 0.76;

        p.stroke(222, 245, 208, 210);
        p.strokeWeight(0.8);

        p.beginShape();

        p.vertex(lx, ly);

        p.quadraticVertex(
          lx + side * length * 0.2,
          ly - length * 0.8,
          tx, ty
        );

        p.quadraticVertex(
          lx + side * length * 0.5,
          ly - length * 0.25,
          lx, ly
        );

        p.endShape(p.CLOSE);
      }

      // Small seed heads

      if (grass.seed) {

        p.stroke(244, 251, 224, 210);
        p.strokeWeight(0.7);

        for (let i = 0; i < 8; i++) {

          p.push();

          p.translate(
            x + bend - i * 0.35 * growth
              + (i % 2 === 0 ? -3 : 3) * growth,
            y - h + i * 3.1 * growth
          );

          p.rotate(i % 2 === 0 ? -0.55 : 0.55);

          p.ellipse(
            0, 0,
            4 * growth,
            10 * growth
          );

          p.pop();
        }
      }
    }
  };

  p.windowResized = function () {

    p.resizeCanvas(
      container.clientWidth,
      container.clientHeight
    );

    generateGrass();
  };

});