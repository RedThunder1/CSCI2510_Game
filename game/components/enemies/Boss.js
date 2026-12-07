class Boss extends Character {

    bulletDelay = 1;
    shooting = false;

    player;

    ultTimer = 5;
    ultDuration = 1.5;
    ultType

    constructor(
        width = 100,
        height = 100,
        health = 300,
        speed = 0,
        accel = 0,
        name = 'boss') {
        super(width, height, health, speed, accel, name);
        this.tags.push('enemy')

        this.collider.onCollision = function (other) {

        }
    }

    start() {
        super.start();
    }

    update() {
        super.update();

        this.player = SceneManager.currentScene.get('Player')

        if (this.bulletDelay <= 0) {
            this.bulletDelay = 1;
            this.shooting = false;
        } else if (this.shooting) {
            this.bulletDelay -= Time.deltaTime;
        }

        if (this.ultTimer > 0) {
            this.ultTimer -= Time.deltaTime;
        }

        if (this.ultTimer <= 0 && this.ultDuration > 0) {
            this.ultDuration -= Time.deltaTime;
        }

        if (!this.shooting) {
            if (this.ultTimer <= 0 && this.ultDuration > 0) {
                if (!this.ultType) this.ultType = Math.random() < 0.5;

                if (this.ultType) {
                    SceneManager.currentScene.instantiate(new Bullet('enemy', 1, 2, 3), {x: this.position.x + this.width/2, y: this.player ? this.player.position.y + 30: 50});
                    this.shooting = true;
                    return;
                } else {
                    this.bulletDelay = 0.2;
                }
            }

            SceneManager.currentScene.instantiate(new Bullet('enemy', 1), {x: this.position.x + this.width/2, y: this.player ? this.player.position.y + 30: 50});
            this.shooting = true;
        }

        if (this.ultTimer <= 0 && this.ultDuration <= 0) {
            this.ultTimer = 5;
            this.ultDuration = 1.5;
            this.ultType = undefined;
        }
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.lineTo(this.position.x, this.position.y);
        ctx.lineTo(this.position.x, this.height + this.position.y);
        ctx.lineTo(this.width + this.position.x, this.height + this.position.y);
        ctx.lineTo(this.width + this.position.x, this.position.y);

        ctx.fillStyle = "green";
        ctx.fill();
    }

    destroy() {
        SceneManager.currentScene.instantiate(new Goal(20, 100, new Level1()), {x: 20, y: 746});
        super.destroy();
    }
}