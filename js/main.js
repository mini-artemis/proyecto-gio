var juego = new Phaser.Game(1280, 720, Phaser.CANVAS, "canvas"); //X Y
var fondo,
  music,
  music2,
  text,
  text2,
  text3,
  text4,
  text5,
  text6,
  text7,
  text8,
  text9,
  personaje,
  personaje2,
  boton,
  fondo2,
  arriba,
  vidas = 3,
  fondo3,
  monedas = 0,
  kills = 0,
  velocidad = 2,
  jugadorActivo = 1;

var PrimerEdo = {
  preload: function () {
    juego.load.image("fondo", "./img/fondo.png");
    juego.load.image("pasto1", "./img/pasto.png");
    juego.load.image("pasto2", "./img/pastolargo.png");
    juego.load.audio("roluki", "./audio/audio.mp3");
    juego.load.audio("audiomata", "./audio/matar.mp3");
    juego.load.audio("audioestrella", "./audio/estrella.mp3");
    juego.load.audio("click", "./audio/click.mp3");
    juego.load.audio("audicomer", "./audio/comer.mp3");
    juego.load.spritesheet("monito", "img/personaje-uno.png", 74, 148);
    juego.load.spritesheet("monito", "img/personaje-uno.png", 74, 148);
    juego.load.spritesheet("monito2", "img/personaje-dos.png", 98, 128);
    juego.load.spritesheet("monito2", "img/personaje-dos.png", 98, 128);
    juego.load.spritesheet("boton", "img/botones-inicio-juego.png", 193, 71);
    juego.load.spritesheet("pausa", "img/pausa.png", 80, 80);
    juego.load.spritesheet("restart", "img/restart.png", 80, 80);
    juego.load.spritesheet("salir", "img/salir.png", 80, 80);
    juego.load.image("pelota", "./img/pelota.png");
    juego.load.image("hoja", "./img/hoja.png");
    juego.load.image("palmera", "./img/palmera.png");
    juego.load.spritesheet("monstruo", "img/cangrejo.png", 595, 608);
    juego.load.image("coco", "./img/coco.png");
    juego.load.image("estrella", "./img/estrella.png");
    juego.load.image("bala", "./img/piedra.png");
  },
  create: function () {
    // Resetear estado del jugador activo al iniciar el nivel
    jugadorActivo = 1;

    fondo = juego.add.tileSprite(0, 0, 2500, 720, "fondo");
    pasto1 = juego.add.tileSprite(0, 520, 400, 200, "pasto1");
    pasto4 = juego.add.tileSprite(500, 320, 400, 200, "pasto1");
    pasto7 = juego.add.tileSprite(1000, 520, 400, 200, "pasto1");
    pasto10 = juego.add.tileSprite(1500, 520, 400, 200, "pasto1");
    pasto13 = juego.add.tileSprite(2000, 520, 400, 200, "pasto1");
    music = juego.add.audio("roluki");
    comer = juego.add.audio("audicomer");
    matar = juego.add.audio("audiomata");
    estrella = juego.add.audio("audioestrella");
    click = juego.add.audio("click");
    music.addMarker("Intro", 0, 3.7, 1, true);
    music.play("Intro");

    text2 = juego.add.text(70, 0, "Angel Garcia", {
      font: "bold 32px Arial",
      fill: "#82aa81ff",
      boundsAlignH: "center",
      boundsAlignV: "middle",
    });
    text2.setTextBounds(0, 0, 100, 100);

    text3 = juego.add.text(590, 20, `Vidas: ${vidas}`, {
      font: "bold 32px Arial",
      fill: "#09f",
      boundsAlignH: "center",
      boundsAlignV: "middle",
    });
    text3.setTextBounds(0, 0, 100, 100);

    text4 = juego.add.text(590, 70, `Monedas: ${monedas}`, {
      font: "bold 32px Arial",
      fill: "#d7d88dff",
      boundsAlignH: "center",
      boundsAlignV: "middle",
    });
    text4.setTextBounds(0, 0, 100, 100);

    text5 = juego.add.text(590, 120, `Kills: ${kills}`, {
      font: "bold 32px Arial",
      fill: "rgb(231, 35, 35)",
      boundsAlignH: "center",
      boundsAlignV: "middle",
    });
    text5.setTextBounds(0, 0, 100, 100);

    text6 = juego.add.text(590, 170, "Jugador: 1", {
      font: "bold 32px Arial",
      fill: "#00ccffff",
      boundsAlignH: "center",
      boundsAlignV: "middle",
    });
    text6.setTextBounds(0, 0, 100, 100);

    text7 = juego.add.text(70, 620, "Angel Garcia", {
      font: "bold 32px Arial",
      fill: "#bdeb51ff",
      boundsAlignH: "center",
      boundsAlignV: "middle",
    });
    text7.setTextBounds(0, 0, 100, 100);

    text8 = juego.add.text(590, 620, "Mafer Vela", {
      font: "bold 32px Arial",
      fill: "#cc1515ff",
      boundsAlignH: "center",
      boundsAlignV: "middle",
    });
    text8.setTextBounds(0, 0, 100, 100);

    text9 = juego.add.text(1100, 620, "Mafer Vela", {
      font: "bold 32px Arial",
      fill: "#cf275fff",
      boundsAlignH: "center",
      boundsAlignV: "middle",
    });
    text9.setTextBounds(0, 0, 100, 100);

    personaje = juego.add.sprite(0, 0, "monito");
    personaje.animations.add("arriba", [6, 7], 10, true);
    personaje.animations.add("izquierda", [0, 1], 10, true);
    personaje.animations.add("abajo", [4, 5], 10, true);
    personaje.animations.add("derecha", [2, 3], 10, true);

    personaje2 = juego.add.sprite(0, 0, "monito2");
    personaje2.animations.add("arriba", [3, 4, 5], 10, true);
    personaje2.animations.add("izquierda", [3, 4, 5], 10, true);
    personaje2.animations.add("abajo", [0, 1, 2], 10, true);
    personaje2.animations.add("derecha", [0, 1, 2], 10, true);
    personaje2.visible = false;

    btnsalir = juego.add.button(545, 330, "boton", Myfuncion, this, 0, 1, 2);

    function Myfuncion() {
      juego.state.add("edodos", SegundoEdo);
      juego.state.start("edodos");
      click.play();
    }

    btnpausa = juego.add.button(5, 8, "pausa", Myfuncionpausa, this, 0, 1, 2);

    function Myfuncionpausa() {
      click.play();
      if (juego.paused == true) {
        juego.paused = false;
        btnsalir.visible = true;
        btnrestart.visible = true;
        text.setText("");
      } else {
        juego.paused = true;
        btnsalir.visible = false;
        btnrestart.visible = false;
        text = juego.add.text(590, 310, "PAUSE", {
          font: "bold 80px Arial",
          fill: "rgb(255, 255, 255)",
          boundsAlignH: "center",
          boundsAlignV: "middle",
        });
        text.setTextBounds(0, 0, 100, 100);
      }
    }

    btnrestart = juego.add.button(
      100,
      8,
      "restart",
      Myfuncionrestart,
      this,
      0,
      1,
      2,
    );
    btnpausa.fixedToCamera = true;
    btnrestart.fixedToCamera = true;
    btnsalir.fixedToCamera = true;
    text2.fixedToCamera = true;
    text3.fixedToCamera = true;
    text4.fixedToCamera = true;
    text5.fixedToCamera = true;
    text6.fixedToCamera = true;
    text7.fixedToCamera = true;
    text8.fixedToCamera = true;
    text9.fixedToCamera = true;

    personaje.inputEnabled = true;
    personaje.input.enableDrag();

    function Myfuncionrestart() {
      vidas = 3;
      var sprite = jugadorActivo === 1 ? personaje : personaje2;
      sprite.position.y = -80;
      sprite.position.x = 0;
      click.play();
      velocidad = 2;
    }

    juego.add.button(1190, 8, "salir", Myfuncionsalir, this, 0, 1, 2);

    function Myfuncionsalir() {
      click.play();
      vidas = 3;
      juego.state.add("SegundoEdo", SegundoEdo);
      juego.state.start("SegundoEdo");
    }

    emitter = juego.add.emitter(540, -100, 50);
    emitter.makeParticles("pelota");
    emitter.area.width = 1080;
    emitter.minParticleSpeed.setTo(0, 0);
    emitter.maxParticleSpeed.setTo(100, 100);
    emitter.minRotation = 0;
    emitter.maxRotation = 15;
    emitter.minParticleScale = 0.02;
    emitter.maxParticleScale = 0.04;
    emitter.gravity = 250;
    emitter.flow(2500, 800, 10, -1);

    emitter = juego.add.emitter(1800, 100, 50);
    emitter.makeParticles("hoja");
    emitter.area.width = 1080;
    emitter.minParticleSpeed.setTo(-800, 100);
    emitter.maxParticleSpeed.setTo(-200, 100);
    emitter.minRotation = 0;
    emitter.maxRotation = -50;
    emitter.minParticleScale = 0.02;
    emitter.maxParticleScale = 0.04;
    emitter.gravity = 20;
    emitter.flow(5500, 1000, 2, -1);

    monstruo = juego.add.sprite(1, 150, "monstruo");
    monstruo.scale.setTo(0.2, 0.2);
    monstruo.animations.add("monstruo", [0, 1], 15, true);
    monstruo.animations.play("monstruo");

    monstruo2 = juego.add.sprite(1280, 70, "monstruo");
    monstruo2.scale.setTo(-0.2, 0.2);
    monstruo2.animations.add("monstruo", [0, 1], 10, true);
    monstruo2.animations.play("monstruo");

    monstruo3 = juego.add.sprite(1800, 450, "monstruo");
    monstruo3.animations.add("monstruo", [0, 1], 15, true);
    monstruo3.scale.setTo(-0.2, 0.2);
    monstruo3.animations.play("monstruo");
    juego.physics.enable(monstruo3);

    palmera = juego.add.tileSprite(900, 0, 1280, 600, "palmera");
    coco = juego.add.sprite(1200, 200, "coco");
    coco.scale.setTo(-0.15, 0.15);
    juego.physics.enable(coco);
    manzana2 = juego.add.sprite(1200, 500, "coco");
    manzana2.scale.setTo(-0.15, 0.15);
    juego.physics.enable(manzana2);

    moneda1 = juego.add.sprite(600, 300, "estrella");
    moneda1.scale.setTo(0.2, 0.2);
    juego.physics.enable(moneda1);
    moneda2 = juego.add.sprite(750, 300, "estrella");
    moneda2.scale.setTo(0.2, 0.2);
    juego.physics.enable(moneda2);
    moneda3 = juego.add.sprite(900, 300, "estrella");
    moneda3.scale.setTo(0.2, 0.2);
    juego.physics.enable(moneda3);

    pasto2 = juego.add.tileSprite(0, 620, 400, 200, "pasto2");
    pasto3 = juego.add.tileSprite(0, 520, 400, 200, "pasto2");
    pasto5 = juego.add.tileSprite(500, 420, 400, 100, "pasto2");
    pasto6 = juego.add.tileSprite(500, 320, 400, 200, "pasto2");
    pasto8 = juego.add.tileSprite(1000, 620, 400, 200, "pasto2");
    pasto9 = juego.add.tileSprite(1000, 520, 400, 200, "pasto2");
    pasto11 = juego.add.tileSprite(1500, 620, 400, 200, "pasto2");
    pasto12 = juego.add.tileSprite(1500, 520, 400, 200, "pasto2");
    pasto14 = juego.add.tileSprite(2000, 620, 400, 200, "pasto2");
    pasto15 = juego.add.tileSprite(2000, 520, 400, 200, "pasto2");

    arriba = juego.input.keyboard.addKey(Phaser.Keyboard.W);
    abajo = juego.input.keyboard.addKey(Phaser.Keyboard.S);
    izquierda = juego.input.keyboard.addKey(Phaser.Keyboard.A);
    derecha = juego.input.keyboard.addKey(Phaser.Keyboard.D);
    saltar = juego.input.keyboard.addKey(Phaser.Keyboard.SPACEBAR);

    juego.physics.enable(personaje);
    personaje.body.gravity.y = 600;

    juego.physics.enable(personaje2);
    personaje2.body.gravity.y = 600;
    personaje2.body.enable = false;

    juego.physics.enable(pasto2);
    juego.physics.enable(pasto3);
    juego.physics.enable(pasto5);
    juego.physics.enable(pasto6);
    juego.physics.enable(pasto8);
    juego.physics.enable(pasto9);
    juego.physics.enable(pasto11);
    juego.physics.enable(pasto12);
    juego.physics.enable(pasto14);
    juego.physics.enable(pasto15);
    juego.physics.enable(monstruo3);
    pasto2.body.immovable = true;
    pasto3.body.immovable = true;
    pasto5.body.immovable = true;
    pasto6.body.immovable = true;
    pasto8.body.immovable = true;
    pasto9.body.immovable = true;
    pasto11.body.immovable = true;
    pasto12.body.immovable = true;
    pasto14.body.immovable = true;
    pasto15.body.immovable = true;

    juego.world.setBounds(0, 0, 2500, 720);
    juego.camera.follow(personaje);

    arma = juego.add.weapon(30, "bala");
    arma.bulletKillType = Phaser.Weapon.KILL_WORLD_BOUNDS;
    arma.bulletSpeed = 900;
    arma.fireRate = 50;
    arma.trackSprite(personaje, 49, 70, false);
    arma.bullets.setAll("scale.x", 0.03);
    arma.bullets.setAll("scale.y", 0.03);

    disparar = juego.input.keyboard.addKey(Phaser.Keyboard.L);

    this.matarMounstruo = function (bala, monstruo3) {
      bala.kill();
      monstruo3.destroy();
      kills += 1;
    };

    this.cambiarPersonaje = function () {
      personaje.visible = false;
      personaje.body.enable = false;
      personaje.position.x = -200;

      jugadorActivo = 2;
      personaje2.visible = true;
      personaje2.body.enable = true;
      personaje2.position.x = 0;
      personaje2.position.y = 0;

      vidas = 3;
      velocidad = 2;

      juego.camera.follow(personaje2);
      arma.trackSprite(personaje2, 49, 64, false);

      juego.camera.flash(0xff4444, 500);
    };
  },
  update: function () {
    var spriteActivo = jugadorActivo === 1 ? personaje : personaje2;

    monstruo.position.x += 2;
    if (monstruo.position.x > 1280) {
      monstruo.position.x = -250;
    }

    monstruo2.position.x -= 3;
    if (monstruo2.position.x < -100) {
      monstruo2.position.x = 1400;
    }

    fondo.tilePosition.x -= 1;

    if (spriteActivo.position.y > 720) {
      spriteActivo.position.y = -80;
      vidas -= 1;
    }

    text3.setText("Vidas:" + vidas);
    text4.setText("Monedas:" + monedas);
    text5.setText("Kills:" + kills);
    text6.setText("Jugador: " + jugadorActivo);

    if (vidas < 0) {
      if (jugadorActivo === 1) {
        this.cambiarPersonaje();
      } else {
        juego.state.add("GameOver", GameOverEdo);
        juego.state.start("GameOver");
      }
    }

    if (arriba.isDown) {
      spriteActivo.position.y -= velocidad;
      spriteActivo.animations.play("arriba");
      arma.fireAngle = 270;
    }
    if (abajo.isDown) {
      spriteActivo.position.y += velocidad;
      spriteActivo.animations.play("abajo");
      arma.fireAngle = 90;
    }
    if (izquierda.isDown) {
      spriteActivo.position.x -= velocidad;
      spriteActivo.animations.play("izquierda");
      arma.fireAngle = 180;
    }
    if (derecha.isDown) {
      spriteActivo.position.x += velocidad;
      spriteActivo.animations.play("derecha");
      arma.fireAngle = 0;
    }
    if (saltar.isDown) {
      spriteActivo.position.y -= 20;
    }

    juego.physics.arcade.collide(spriteActivo, pasto2);
    juego.physics.arcade.collide(spriteActivo, pasto5);
    juego.physics.arcade.collide(spriteActivo, pasto8);
    juego.physics.arcade.collide(spriteActivo, pasto11);
    juego.physics.arcade.collide(spriteActivo, pasto14);

    if (juego.physics.arcade.overlap(spriteActivo, coco)) {
      comer.play();
      coco.destroy();
      vidas += 1;
    }
    if (juego.physics.arcade.overlap(spriteActivo, manzana2)) {
      comer.play();
      manzana2.destroy();
      vidas += 1;
    }

    if (juego.physics.arcade.overlap(spriteActivo, moneda1)) {
      estrella.play();
      moneda1.destroy();
      monedas += 1;
      velocidad += 3;
    }
    if (juego.physics.arcade.overlap(spriteActivo, moneda2)) {
      estrella.play();
      moneda2.destroy();
      monedas += 1;
      velocidad += 3;
    }
    if (juego.physics.arcade.overlap(spriteActivo, moneda3)) {
      estrella.play();
      moneda3.destroy();
      monedas += 1;
      velocidad += 3;
    }

    if (juego.physics.arcade.overlap(spriteActivo, monstruo3)) {
      monstruo3.destroy();
      matar.play();
      juego.camera.shake(0.05, 500);
      vidas -= 1;
      juego.camera.flash(0xffffff, 250);
      juego.time.events.repeat(
        300,
        6,
        function () {
          if (spriteActivo.tint === 0xffffff) {
            spriteActivo.tint = 0xffffff;
          } else {
            spriteActivo.tint = 0xffffff;
          }
        },
        this,
      );
    }

    if (disparar.isDown) {
      arma.fire();
    }

    if (monstruo3 && monstruo3.body) {
      juego.physics.arcade.overlap(
        arma.bullets,
        monstruo3,
        this.matarMounstruo,
        null,
        this,
      );
    }
  },
};

var SegundoEdo = {
  preload: function () {
    juego.load.image("fondo2", "./img/fondo.png");
    juego.load.audio("roluki2", "./audio/zelda.mp3");
    juego.load.image("boton2", "img/botones-inicio-juego.png");
    juego.load.image("burbuja", "./img/pelota.png");
    juego.load.image("burbuja2", "./img/burbuja2.png");
  },
  create: function () {
    fondo2 = juego.add.tileSprite(0, 0, 1280, 720, "fondo2");
    music2 = juego.add.audio("roluki2");
    music.stop();
    music2.play();
    juego.add.button(350, 100, "boton2", Myfuncion2, this, 0);
    function Myfuncion2() {
      juego.state.add("edouno", PrimerEdo);
      juego.state.start("edouno");
    }

    emitter = juego.add.emitter(540, 750, 50);
    emitter.makeParticles("burbuja");
    emitter.area.width = 1080;
    emitter.minParticleSpeed.setTo(0, 0);
    emitter.maxParticleSpeed.setTo(100, 100);
    emitter.minRotation = 0;
    emitter.maxRotation = 360;
    emitter.minParticleScale = 0.05;
    emitter.maxParticleScale = 0.2;
    emitter.gravity = -350;
    emitter.flow(2000, 800, 10, -1);

    emitter = juego.add.emitter(540, 750, 50);
    emitter.makeParticles("burbuja2");
    emitter.area.width = 1080;
    emitter.minParticleSpeed.setTo(0, 0);
    emitter.maxParticleSpeed.setTo(100, 100);
    emitter.minRotation = 0;
    emitter.maxRotation = 360;
    emitter.minParticleScale = 0.05;
    emitter.maxParticleScale = 0.2;
    emitter.gravity = -350;
    emitter.flow(2000, 1000, 10, -1);
  },
  update: function () {
    fondo2.tilePosition.x -= 1;
  },
};

var GameOverEdo = {
  preload: function () {
    juego.load.image("fondo3", "./img/GameOver.webp");
  },
  create: function () {
    fondo2 = juego.add.tileSprite(0, 0, 1280, 720, "fondo3");
    volver = juego.input.keyboard.addKey(Phaser.Keyboard.ENTER);
  },
  update: function () {
    if (volver.isDown) {
      vidas = 3;
      juego.state.add("SegundoEdo", SegundoEdo);
      juego.state.start("SegundoEdo");
    }
  },
};
juego.state.add("edouno", PrimerEdo);
juego.state.start("edouno");
