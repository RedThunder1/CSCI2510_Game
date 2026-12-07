class PlayerController extends Character {

    sprintMultiplier = 1.5; //Sprint multiplier when this holds shift
    jumpPower = 2500; //Power of this jump
    jumping = false; //Is this currently jumping
    jumpingAccel = 0.5;

    bulletDelay = 0.5;
    shooting = false;
    right = true; //Is the player facing right, used for shooting direction

    //Effects
    speedEffect = 1;
    speedEffectTimer = 0;
    damageEffect = 1;
    damageEffectTimer = 0;
    fireRateEffect = 1;
    fireRateEffectTimer = 0;

    constructor() {
        super();
    }

    update() {
        this.move();
        this.jump();

        if (this.speedEffectTimer > 0) {
            this.speedEffectTimer -= Time.deltaTime;
        } else {
            this.speedEffect = 1;
        }

        if (this.damageEffectTimer > 0) {
            this.damageEffectTimer -= Time.deltaTime;
        } else {
            this.damageEffect = 1;
        }

        if (this.fireRateEffectTimer > 0) {
            this.fireRateEffectTimer -= Time.deltaTime;
        } else {
            this.fireRateEffect = 1;
        }

        if (this.bulletDelay <= 0) {
            this.bulletDelay = 0.5;
            this.shooting = false;
        } else if (this.shooting) {
            this.bulletDelay -= Time.deltaTime * this.fireRateEffect;
        }

        if (Input.keysDown.includes('KeyF') && !this.shooting) {
            SceneManager.currentScene.instantiate(new Bullet('player', this.right ? 1 : -1, this.damageEffect), {x: this.right ? this.position.x + this.width/2 : this.position.x, y: this.position.y + 25});
            this.shooting = true;
        }

        if (this.health <= 0) {
            SceneManager.nextScene = new GameOverScene(SceneManager.currentScene);
        }

        super.update();
    }

    move() {
        const sprint = Input.keysDown.includes("ShiftLeft") ? this.sprintMultiplier : 1;

        if (Input.keysDown.includes('KeyA')) {
            if (this.accel < 1) this.accel += 5 * Time.deltaTime;
            this.position.x -= (this.speed * this.accel * sprint * this.speedEffect * Time.deltaTime);
            this.right = false;
        }
        else if (Input.keysDown.includes('KeyD')) {
            if (this.accel < 1) this.accel += 5 * Time.deltaTime;
            this.position.x += (this.speed * this.accel * sprint * this.speedEffect * Time.deltaTime);
            this.right = true;
        }
        else {
            if (this.accel > 0.1) {
                this.accel -= 5 * Time.deltaTime;
            } else if (this.accel < 0.1) {
                this.accel = 0.1
            }
        }
    }

    jump() {
        if ((this.jumping || (Input.keysDown.includes('Space') && !this.jumping && this.grounded))) {
            this.jumping = true;

            if (this.jumpingAccel > 0) {
                this.position.y -= this.jumpPower * this.jumpingAccel * Time.deltaTime;
                this.jumpingAccel -= Time.deltaTime;
            }

            if (this.grounded && this.jumpingAccel <= 0) {
                this.jumpingAccel = 0.5;
                this.jumping = false;
            }
        }
    }

    addEffect(effect) {
        switch (effect) {
            case 'fireRate':
                this.fireRateEffect = 2;
                this.fireRateEffectTimer = 5;
            case 'speed':
                this.speedEffect = 1.4;
                this.speedEffectTimer = 5;
            case 'health':
                this.health = 100;
            case 'damage':
                this.damageEffect = 1.5;
                this.damageEffectTimer = 5;
        }
    }
}