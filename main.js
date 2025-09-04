const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: "juego",
    physics: {
        default: "arcade",
        arcade: { gravity: { y: 0 } }
    },
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

const game = new Phaser.Game(config);
let player;

function preload() {
    this.load.image("jugador", "assets/202-2023896_epic-face-tf2-removebg-preview.png");
    this.load.image("triste", "assets/15b4a301373a9011e443168c38336eb2.png");
    this.load.audio("musica", "assets/01. Roblox Soundtrack - The Main Theme.mp3");
}

function create() {
    player = this.physics.add.sprite(400, 500, "jugador").setScale(0.2);
    this.sound.add("musica", { loop: true }).play();
}

function update() {
    const cursors = this.input.keyboard.createCursorKeys();
    if (cursors.left.isDown) player.x -= 5;
    if (cursors.right.isDown) player.x += 5;
    if (cursors.up.isDown) player.y -= 5;
    if (cursors.down.isDown) player.y += 5;
}
