const points = [];
const pointsNum = 10;
let mouse;

function setup() {
  createCanvas(800, 600);

  colorMode(HSB, 360, 100, 100);
  for (let n = 0; n < pointsNum; n++) {
    const x = width / 2;
    const y = height / 4 + 50 * n;
    const hue = map(n, 0, pointsNum - 1, 0, 240);
    const colour = color(hue, 100, 100);
    //dist = 거리, constraint = 제약
    const options = { colour: colour, showDistConstraint: 30 };
    const newPoint = new Point(x, y, options);
    points.push(newPoint);
  }

  mouse = createVector(width / 2, height / 4);
}

function draw() {
  background(0);

  if (mouseIsPressed) {
    mouse.set(mouseX, mouseY);
  }

  points[0].setPos(mouse);

  points.forEach((aPoint, idx) => {
    //파란색 이후의 원이 빨간색 원에 근접했을때
    if (idx > 0) {
      aPoint.constrainedBy(points[idx - 1], true); //구속조건
    }
  });
  points[0].setHeading(points[1].heading);

  points.forEach((aPoint) => {
    aPoint.show();
    aPoint.showDistConstraint();
  });
}
