var quadrato;
var ostacoli = [];

function startGame() {
    myGameArea.start();
}

var myGameArea = {
    canvas: document.createElement("canvas"),
    start: function() {
        this.canvas.width = 790;
        this.canvas.height = 370;
        this.context = this.canvas.getContext("2d");
        document.body.insertBefore(this.canvas, document.body.childNodes[0]);
        this.interval = setInterval(updateGameArea, 20); 
    },
    clear: function() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    },
    drawGameObject: function(gameObject) {
        this.context.fillStyle = gameObject.color;
        this.context.fillRect(
            gameObject.x, 
            gameObject.y, 
            gameObject.width, 
            gameObject.height
        );
    },
    stop: function() {
        clearInterval(this.interval);
    }
};

var quadrato = {
    x: 10,
    y: 120,
    width: 30,
    height: 30,
    speedX: 0,
    speedY: 0,
    color: "red",
    newPos: function() {
        this.x = this.x + this.speedX;
        this.y = this.y + this.speedY;
    },
    update: function() {
    },
    crashWith: function(otherobj) {
        let myleft = this.x;
        let myright = this.x + (this.width);
        let mytop = this.y;
        let mybottom = this.y + (this.height);
        let otherleft = otherobj.x;
        let otherright = otherobj.x + (otherobj.width);
        let othertop = otherobj.y;
        let otherbottom = otherobj.y + (otherobj.height);
        
        let crash = true;
        if ((mybottom < othertop) || (mytop > otherbottom) || (myright < otherleft) || (myleft > otherright)) {
            crash = false;
        }
        return crash;
    }
};

function obstacleComponent(width, height, x, y) {
    this.width = width;
    this.height = height;
    this.x = x;
    this.y = y;
}

function disegnaOstacolo(tubo) {
    let ctx = myGameArea.context;
    ctx.fillStyle = "green";
    ctx.fillRect(tubo.x, tubo.y, tubo.width, tubo.height);
}

function updateGameArea() {
    for (let i = 0; i < ostacoli.length; i++) {
        if (quadrato.crashWith(ostacoli[i])) {
            myGameArea.stop();
            return;
        }
    }

    myGameArea.clear();
    myGameArea.frameNo = (myGameArea.frameNo || 0) + 1;

    if (myGameArea.frameNo == 1 || everyinterval(150)) {
        let x = myGameArea.canvas.width;
        let hMin = 20;
        let hMax = 200;
        let h = Math.floor(Math.random() * (hMax - hMin + 1) + hMin);
        let gMin = 100;
        let gMax = 150;
        let g = Math.floor(Math.random() * (gMax - gMin + 1) + gMin);
        
        ostacoli.push(new obstacleComponent(20, h, x, 0));
        ostacoli.push(new obstacleComponent(20, myGameArea.canvas.height - h - g, x, h + g));
    }

    for (let i = 0; i < ostacoli.length; i++) {
        ostacoli[i].x = ostacoli[i].x - 2;
        disegnaOstacolo(ostacoli[i]);
    }

    let ctx = myGameArea.context;
    ctx.font = "30px Consolas";
    ctx.fillStyle = "black";
    ctx.fillText("SCORE: " + myGameArea.frameNo, 280, 40);

    quadrato.newPos();
    quadrato.update();
    myGameArea.drawGameObject(quadrato);
}

function everyinterval(n) {
    if ((myGameArea.frameNo / n) % 1 == 0) { 
        return true; 
    }
    return false;
}

function moveup() { 
    quadrato.speedY = -3; 
}

function movedown() { 
    quadrato.speedY = 3; 
}

function moveleft() { 
    quadrato.speedX = -3; 
}

function moveright() { 
    quadrato.speedX = 3; 
}

function clearmove() { 
    quadrato.speedX = 0; 
    quadrato.speedY = 0; 
}