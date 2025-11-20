let pallete = ["#EF7722", "#FAA533", "#EBEBEB", "#0BA6DF"];

let emitters = [];
let gravity;

function setup() {
  createCanvas(600, 400);

  emitters.push(new Emitter(0.5 * width, 0.5 * height)); //Emiiter.js에서 기본값 설정했으므로 컬러와 속도는 생략 가능

  gravity = createVector(0, 0.1);
}

function draw() {
  background(0);

  if (mouseIsPressed && frameCount % 5 === 0) {
    emitters.push(new Emitter(mouseX, mouseY));
  }

  emitters.forEach((anEmitter) => {
    anEmitter.emit();
    anEmitter.loop(gravity);
    anEmitter.show();
  });

  fill("white");
  noStroke();
  push();
  fill("white");
  noStroke();
  translate(mouseX, mouseY);
  rotate(radians(45));
  rect(0 - 10, 0 - 20, 20, 40); //컴퓨터 기본 좌표 설정 때문에 중심점은 뺄셈을 해줘야함
  pop();
}

function mousePressed() {
  console.log(emitters.length);
}
