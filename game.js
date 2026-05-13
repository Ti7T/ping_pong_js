var color = {
  player1 : "#55abed",
  player2 : "#e84d52",
  ball : "#ffffff",
  background : "#57c260",
  score : "#89fa93"
};

function randomInteger(min, max){
  let rand = min + Math.random() * (max+1-min);
  return Math.floor(rand);
}

var code = {
  idle : 0,
  up : 1,
  down : 2,
  right : 3,
  left : 4
}

var Ball = {
  new: function () {
    return {
      x : this.canvas.width/2,
      y : this.canvas.height/2,
      speed : this.canvas.width / 200,
      radius: 25,
      moveX : randomInteger(3,4),
      moveY : randomInteger(1,2)
    };
  }
};

var Button = {
  new: function (x, y, width, height) {
    return {
      x : x,
      y : y,
      width : width,
      height : height
    };
  }
};

var Sprite = {
  new: function (str){
    let width = 25;
    return {
      x : (str === "left") ? 10 : this.canvas.width - (10+width),
      y : (this.canvas.height / 2) - 100,
      speed : 7,
      width : width,
      height : 200,
      move : code.idle,
      score : 0,
      ai : true,
    };
  }
};

var Game = {
  start: function (){
    this.canvas = document.querySelector("canvas");
    this.context = this.canvas.getContext("2d");

    this.canvas.width = window.innerWidth * 2;
    this.canvas.height = window.innerHeight * 2;

    this.canvas.style.width = (this.canvas.width / 2) + "px";
    this.canvas.style.height = (this.canvas.height / 2) + "px";

    this.ball = Ball.new.call(this);
    this.player1 = Sprite.new.call(this, "left");
    this.player2 = Sprite.new.call(this, "right");
    this.btn1 = Button.new.call(this, this.canvas.width / 2 - 250,this.canvas.height / 2 - 50,500,100);
    this.btn2 = Button.new.call(this, this.btn1.x, this.btn1.y + 130, 500, 100);

    this.play = true;
    this.menu = true;

    this.t0 = 0;
    this.fps = false;

    Game.draw();
    Game.event();
  },
  draw: function (){
    this.context.clearRect(
      0,
      0,
      this.canvas.width,
      this.canvas.height
    );
    this.context.fillStyle = color.background;
    this.context.fillRect(
      0,
      0,
      this.canvas.width,
      this.canvas.height
    );
    this.context.fillStyle = color.score;
    this.context.font = "500px sans-serif";
    this.context.fillText(
      this.player1.score,
      (this.canvas.width/4)-200,
      625,
    );
    this.context.fillText(
      this.player2.score,
      (this.canvas.width/4)+(this.canvas.width/2),
      625
    );
    this.context.fillRect(
      (this.canvas.width / 2)-15,
      0,
      30,
      this.canvas.height,
    );
    this.context.lineWidth = 30;
    this.context.beginPath();
    this.context.arc(
      this.canvas.width / 2,
      this.canvas.height / 2,
      200,
      0,
      Math.PI * 2,
    );
    this.context.fillStyle = color.background;
    this.context.fill();
    this.context.strokeStyle = color.score;
    this.context.stroke();
    this.context.fillStyle = color.score;
    this.context.beginPath();
    this.context.arc(
      this.canvas.width / 2,
      this.canvas.height / 2,
      this.ball.radius - 10,
      0,
      Math.PI * 2,
    );

    this.context.fill();
    this.context.fillStyle = color.ball;
    this.context.beginPath();
    this.context.arc(
      this.ball.x,
      this.ball.y,
      this.ball.radius,
      0,
      2*Math.PI
    );
    this.context.fill();
    this.context.fillStyle = color.player1;
    this.context.fillRect(
      this.player1.x,
      this.player1.y,
      this.player1.width,
      this.player1.height
    );
    this.context.fillStyle = color.player2;
    this.context.fillRect(
      this.player2.x,
      this.player2.y,
      this.player2.width,
      this.player2.height
    );
    if(this.menu == true){
      this.context.fillStyle = "#0000007f"
      this.context.fillRect(
        0,
        0,
        this.canvas.width,
        this.canvas.height
      );
      this.context.fillStyle = color.player1;
      this.context.fillRect(
        this.btn1.x,
        this.btn1.y,
        this.btn1.width,
        this.btn1.height
      );
      this.context.fillStyle = "#ffffff";
      this.context.font = "50px sans-serif";
      this.context.fillText(
        "Один игрок",
        this.btn1.x + 120,
        this.btn1.y + 60
      );
      this.context.fillStyle = color.player1;
      this.context.fillRect(
        this.btn2.x,
        this.btn2.y,
        this.btn2.width / 2,
        this.btn2.height
      );
      this.context.fillStyle = color.player2;
      this.context.fillRect(
        this.btn2.x + this.btn2.width / 2,
        this.btn2.y,
        this.btn2.width / 2,
        this.btn2.height
      );
      this.context.fillStyle = "#ffffff";
      this.context.font = "50px sans-serif";
      this.context.fillText(
        "Два игрока",
        this.canvas.width / 2 - 130,
        this.canvas.height / 2 + 140
      );
    }
    if(this.frames != undefined){
      if(this.frames > 45) this.context.fillStyle = "lime";
      else if(this.frames <= 45 && this.frames > 20) this.context.fillStyle = "orange";
      else this.context.fillStyle = "red";
      this.context.font = "30px sans-serif";
      this.context.fillText(
        this.frames,
        20,
        40,
      );
    }
  },
  event: function (){
    document.addEventListener("keydown", (e) => {
      if(e.keyCode == 80) this.fps = true;
      if(this.play === false && this.menu == false){
        this.play = true;
      }else{
        if(e.keyCode == 87) this.player1.move = code.up;
        if(e.keyCode == 83) this.player1.move = code.down;

        if(e.keyCode == 38) this.player2.move = code.up;
        if(e.keyCode == 40) this.player2.move = code.down;
      }
    });
    document.addEventListener("click", (e) => {
      if(this.menu == true){
        if(e.offsetX * 2 >= this.btn1.x && e.offsetX * 2 <= this.btn1.x+this.btn1.width && e.offsetY * 2 >= this.btn1.y && e.offsetY * 2 <= this.btn1.y+this.btn1.height){
          this.menu = false;
          this.player1.ai = false;
          this.play = false;
          Game.reset(this.player1, this.player2, this.ball);
        }
        if(e.offsetX * 2 >= this.btn2.x && e.offsetX * 2 <= this.btn2.x+this.btn2.width && e.offsetY * 2 >= this.btn2.y && e.offsetY * 2 <= this.btn2.y+this.btn2.height){
          this.menu = false;
          this.player1.ai = false;
          this.player2.ai = false;
          this.play = false;
          Game.reset(this.player1, this.player2, this.ball);
        }
      }
    });
    document.addEventListener("keyup", (e) => {
      if(e.keyCode == 87 || e.keyCode == 83) this.player1.move = code.idle;
      if(e.keyCode == 38 || e.keyCode == 40) this.player2.move = code.idle;
    });
    requestAnimationFrame(Game.loop);
  },

  loop: function (){
    Game.logic();
    Game.draw();
    window.requestAnimationFrame(Game.loop);
  },

  reset: function(pl1, pl2, bal){
    pl1.y = (this.canvas.height / 2) - 50;
    pl2.y = (this.canvas.height / 2) - 50;
    bal.x = this.canvas.width/2;
    bal.y = this.canvas.height/2;
    // this.play = false;
  },

  logic: function(){
    if(this.fps == true){
      this.t1 = new Date().getTime();
      this.dt = this.t1 - this.t0;
      this.t0 = this.t1;
      this.frames = Math.floor(1000 / this.dt);
    }
    if(this.ball.x <= this.ball.radius){
      Game.reset(this.player1, this.player2, this.ball);
      this.player2.score++;
    }
    if(this.ball.x >= (this.canvas.width - this.ball.radius)){
      Game.reset(this.player1, this.player2, this.ball);
      this.player1.score++;
    }
    if(this.ball.y >= (this.canvas.height - this.ball.radius)) this.ball.moveY = code.up;
    if(this.ball.y <= this.ball.radius) this.ball.moveY = code.down;

    if(this.player2.ai == true && this.play == true){
      if(this.canvas.width - this.ball.x >= 900){
        if(this.ball.moveY == code.up) this.player2.y += this.player2.speed;
        else this.player2.y -= this.player2.speed;
      }else if(this.canvas.width - this.ball.x >= 300){
        if(this.ball.moveY == code.up){
          this.player2.y -= this.player2.speed;
        }else{
          this.player2.y += this.player2.speed;
        }
      }else{
        if(this.ball.moveY == code.up){
          if(this.player2.y + this.player2.height > this.ball.y) this.player2.y -= this.player2.speed;
          else this.player2.y += this.player2.speed;
        }else{
          if(this.player2.y < this.ball.y) this.player2.y += this.player2.speed;
          else this.player2.y -= this.player2.speed;
        }
      }
    }else{
      if(this.player2.move === code.up) this.player2.y -= this.player2.speed;
      if(this.player2.move === code.down) this.player2.y += this.player2.speed;
    }
    if(this.player1.ai == true && this.play == true){
      if(this.ball.x >= 900){
        if(this.ball.moveY == code.up) this.player1.y += this.player1.speed;
        else this.player1.y -= this.player1.speed;
      }else if(this.ball.x >= 300){
        if(this.ball.moveY == code.up){
          this.player1.y -= this.player1.speed;
        }else{
          this.player1.y += this.player1.speed;
        }
      }else{
        if(this.ball.moveY == code.up){
          if(this.player1.y + this.player1.height > this.ball.y) this.player1.y -= this.player1.speed;
          else this.player1.y += this.player1.speed
        }else{
          if(this.player1.y < this.ball.y) this.player1.y += this.player1.speed;
          else this.player1.y -= this.player1.speed;
        }
      }
    }else{
      if(this.player1.move === code.up) this.player1.y -= this.player1.speed;
      if(this.player1.move === code.down) this.player1.y += this.player1.speed;
    }

    if(this.player2.y < 0) this.player2.y += this.player2.speed;
    else if(this.player2.y + this.player2.height > this.canvas.height) this.player2.y -= this.player2.speed;
    if(this.player1.y < 0) this.player1.y += this.player1.speed;
    else if(this.player1.y + this.player1.height > this.canvas.height) this.player1.y -= this.player1.speed;

    if(this.play == true){
      if(this.ball.moveX == code.right) this.ball.x += (this.ball.speed / 1.5);
      if(this.ball.moveX == code.left) this.ball.x -= (this.ball.speed / 1.5);
      if(this.ball.moveY == code.down) this.ball.y += this.ball.speed;
      if(this.ball.moveY == code.up) this.ball.y -= this.ball.speed;
    }

    if(this.ball.x - this.ball.radius <= this.player1.x + this.player1.width)
      if(this.ball.y <= this.player1.y + this.player1.height && this.ball.y >= this.player1.y) this.ball.moveX = code.right;
    if(this.ball.x + this.ball.radius >= this.player2.x)
      if(this.ball.y <= this.player2.y + this.player2.height && this.ball.y >= this.player2.y) this.ball.moveX = code.left;
   }
};
Game.start();
