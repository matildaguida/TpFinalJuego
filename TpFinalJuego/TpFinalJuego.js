// ---- VARIABLES GLOBALES ----
let player;
let projectiles = [];
let enemies = [];
let bgImg, playerImg, enemyImg, shootSound;
//
// ---- CLASE JUGADOR ----
class Player {
  constructor() {
    this.x = width/2;
    this.y = height - 80;
    this.speed = 6;
    this.img = playerImg;
  }

  move(dir) {
    this.x += dir * this.speed;
    this.x = constrain(this.x, 40, width - 40);
  }

  show() {
    image(this.img, this.x - 40, this.y - 40, 80, 80);
  }

  shoot() {
    projectiles.push(new Projectile(this.x, this.y - 40));
    shootSound.play();
  }
}

// ---- CLASE PROYECTIL ----
class Projectile {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.speed = 8;
  }

  update() {
    this.y -= this.speed;
  }

  show() {
    fill(0,255,0);
    ellipse(this.x, this.y, 10);
  }
}

// ---- CLASE ENEMIGO ----
class Enemy {
  constructor() {
    this.x = random(40, width - 40);
    this.y = -50;
    this.speed = random(2, 4);
    this.img = enemyImg;
  }

  update() {
    this.y += this.speed;
  }

  show() {
    image(this.img, this.x - 35, this.y - 35, 70, 70);
  }
}

// ---- PRELOAD ASSETS ----
/*function preload() {
  bgImg = loadImage("assets/space_bg.png");    
  playerImg = loadImage("assets/scientist.png"); 
  enemyImg = loadImage("assets/federation_bot.png");
  shootSound = loadSound("assets/laser.wav");
}
*/
// ---- SETUP ----
function setup() {
  createCanvas(600, 400);
  player = new Player();
}

// ---- DRAW ----
function draw() {
  background(bgImg);
  
  // Enemigos aleatorios
  if (random(1) < 0.02) {
    enemies.push(new Enemy());
  }

  // Mostrar jugador
  player.show();

  // Actualizar proyectiles
  for (let p of projectiles) {
    p.update();
    p.show();
  }

  // Actualizar enemigos
  for (let e of enemies) {
    e.update();
    e.show();
  }

  // Colisiones proyectil vs enemigo
  for (let i = enemies.length - 1; i >= 0; i--) {
    for (let j = projectiles.length - 1; j >= 0; j--) {
      let d = dist(enemies[i].x, enemies[i].y, projectiles[j].x, projectiles[j].y);
      if (d < 30) {
        enemies.splice(i, 1);
        projectiles.splice(j, 1);
        break;
      }
    }
  }
}

// ---- CONTROLES ----
function keyPressed() {
  if (key === ' ') player.shoot();
}

function keyIsDown() {
  if (keyIsDown(LEFT_ARROW)) player.move(-1);
  if (keyIsDown(RIGHT_ARROW)) player.move(1);
}
