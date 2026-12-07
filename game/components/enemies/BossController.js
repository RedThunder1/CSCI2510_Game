class BossController extends Character {

    bulletDelay = 1;
    shooting = false;

    player;

    burstTimer = 5;
    burstDuration = 1.5;

    constructor(
        width = 100,
        height = 100,
        speed = 0,
        accel = 0) {
        super(width, height, speed, accel);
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

        if (this.burstTimer > 0) {
            this.burstTimer -= Time.deltaTime;
        }

        if (this.burstTimer <= 0 && this.burstDuration > 0) {
            this.burstDuration -= Time.deltaTime;
        }

        if (!this.shooting) {
            if (this.burstTimer <= 0 && this.burstDuration > 0) {
                this.bulletDelay = 0.2;
            }

            let modifier = 1;

            if (Math.random() <= 0.1) {
                modifier = 3;
            }

            SceneManager.currentScene.instantiate(new Bullet('enemy', 1, modifier, modifier), {x: this.position.x + this.width/2, y: this.player ? this.player.position.y + 30: 50});
            this.shooting = true;
        }

        if (this.burstTimer <= 0 && this.burstDuration <= 0) {
            this.burstTimer = 5;
            this.burstDuration = 1.5;
        }
    }


    destroy() {
        SceneManager.currentScene.instantiate(new Goal(20, 100, new Level6()), {x: 20, y: 746});
    }
}