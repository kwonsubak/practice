let pallete = ["#DC143C", "#F75270", "#F7CAC9", "#FDEBD0"];

let balls = [];

function setup() {
  createCanvas(600, 400);
  balls.push(new Ball(0.5 * width, 0.5 * height, 100, 7, pallete[0]));
  balls.push(new Ball(0.5 * width, 0.5 * height, 50, 10, pallete[1]));
  balls.push(new Ball(0.5 * width, 0.5 * height, 200, 3, pallete[2]));
  balls.push(new Ball(0.5 * width, 0.5 * height, 150, 2, pallete[3]));
}

function draw() {
  background(127);

  for (let idx = 0; idx < balls.length; idx++) {
    balls[idx].update();
    balls[idx].resolveWallCollision();
    balls[idx].show();
  }

  balls.forEach((ball) => {
    ball.update();
    ball.resolveWallCollision();
    ball.show();
  });

  fill("black");
  noStroke();
  circle(mouseX, mouseY, 50);
}

function mousePressed() {
  createBall();
}

function createBall() {
  let dist = [mouseX, width - mouseX, mouseY, height - mouseY];
  let minDist = min(dist);
  let randomDiameter = random(2 * minDist);
  if (randomDiameter > 100) randomDiameter = 100;
  let randomSpeed = random(3, 10);
  balls.push(
    new Ball(
      mouseX,
      mouseY,
      randomDiameter,
      randomSpeed,
      pallete[balls.length % pallete.length]
    )
  );
}
