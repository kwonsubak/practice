class Cell {
  pos = [0, 0];
  size = [0, 0];
  state = false;
  nextState = false;
  neighbors = [null, null];
  rule = "00010011";

  constructor(x, y, w, h, state = false) {
    this.pos = [x, y];
    this.size = [w, h];
    this.state = state;
  }

  setNeighbors(lfet, right) {
    this.neighbors[0] = lfet;
    this.neighbors[1] = right;
  }

  getCombinedState() {
    const binaryString = `${this.neighbors[0]?.state ? 1 : 0}${
      this.neighbors[1]?.state ? 1 : 0
    }`;
    const decimalNum = parseInt(binaryString, 2);
    return decimalNum;
  }

  getNextState() {
    const combinedState = this.getCombinedState();
    //char = character 문자열을 구성하는 낱개 글자 하나하나, charAt(어디에 있는 걸 가져와라)
    //0일 때 7에서 가져오고, 7일 때 0에서 가져와야 함.
    const nextStateString = this.rule.charAt(7 - combinedState);
    return nextStateString === "1";
  }

  //compute = 계산하다
  computeNextState() {
    this.nextState = this.getNextState();
  }

  updateState() {
    this.state = this.nextState;
  }

  isHovered(mX, mY) {
    return (
      //마우스 X가 셀의 왼쪽 경계보다 오른쪽
      mX >= this.pos[0] &&
      //마우스 X가 셀의 오른쪽 경계보다 왼쪽
      mX <= this.pos[0] + this.size[0] &&
      // 마우스 Y가 셀의 위쪽 경계보다 아래
      mY >= this.pos[1] &&
      //마우스 Y가 셀의 아래쪽 경계보다 위에
      mY <= this.pos[1] + this.size[1]
    );
  }

  //on off 스위치, 불린이랑 엮인 개념
  toggleState() {
    this.state = !this.state;
  }

  render(isHovered = false) {
    strokeWeight(2);
    stroke(isHovered ? "red" : 200);
    if (this.state) {
      fill(0);
    } else {
      noFill();
    }
    rect(this.pos[0], this.pos[1], this.size[0], this.size[1]);
  }
}
