class Point {
  constructor(x, y, options) {
    this.pos = createVector(x, y);
    this.r = options.r || 10; //options 값이 있으면 받아주고 아니면 10
    this.colour = options.colour || "#FFF";
    this.distConstraint = options.distConstraint || 50;
    this.heading;
  }

  setPos(pos) {
    this.pos.set(pos);
  }

  setHeading(heading) {
    this.heading = heading;
  }

  constrainedBy(other, isStrong = false) {
    //to me = 상대방과 나의 거리, dist 대신에 to Me를 사용하면 코드 간소화 가능
    //isStrong은 체인 길이를 일정하도록 함(짧아지거나 길어지지 않게, 중심원에 너무 가까이 가면 밀리도록 설정)
    const toMe = p5.Vector.sub(this.pos, other.pos);
    if (isStrong || toMe.mag() > other.distConstraint) {
      const toMe = p5.Vector.sub(this.pos, other.pos);
      //나 - 상대방 = 상대방이 나한테 끌려옴
      // push();
      // translate(other.pos.x, other.pos.y);
      // noFill();
      // stroke(this.colour);
      // line(0, 0, toMe.x, toMe.y);
      // pop();
      toMe.setMag(other.distConstraint);
      // push();
      // translate(other.pos.x, other.pos.y);
      // noFill();
      // stroke(this.colour);
      // strokeWeight(4);
      // line(0, 0, toMe.x, toMe.y);
      // noStroke();
      // fill(this.colour);
      // circle(toMe.x, toMe.y, 10);
      // pop;

      //파란색 이후 원을 나에게 끌려오게 함
      const newPos = p5.Vector.add(toMe, other.pos);
      this.pos.set(newPos);
      //0번 헤드는 1번 헤드의 방향을 따라가게됨
      this.setHeading(toMe.mult(-1).heading());
    }
  } //수동형

  show() {
    push();
    translate(this.pos.x, this.pos.y);
    rotate(this.heading);
    noStroke();
    fill(this.colour);
    beginShape();
    vertex(this.r, 0);
    vertex(0, this.r);
    vertex(-this.r, 0);
    vertex(0, -this.r);
    endShape(CLOSE);
    arc(0, 0, 2 * this.r, 2 * this.r, radians(90), radians(270));
    pop();
  }

  showDistConstraint() {
    push();
    translate(this.pos.x, this.pos.y);
    noFill();
    stroke(this.colour);
    circle(0, 0, 2 * this.distConstraint);
    pop();
  }
}
