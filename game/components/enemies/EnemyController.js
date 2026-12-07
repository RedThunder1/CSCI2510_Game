class EnemyController extends Character {
    patrolPoints;
    currentPoint;
    currentIndex = 0;

    bulletDelay = 2;
    fireRateModifier;
    shooting = false;
    right = true;

    constructor(
        patrolPoints = [],
        fireRateModifier = 1,
        speedModifier = 1,
        right = true,
        width = 50,
        height = 50,
        health = 50,
        speed = 80,
        accel = 0.1) {
        super(width, height, speed, accel, "enemy");
        this.fireRateModifier = fireRateModifier;
        this.patrolPoints = patrolPoints;
        this.currentPoint = patrolPoints[0];
        this.speed *= speedModifier;

        this.right = right;
    }

    update() {
        super.update();
        if (this.patrolPoints.length > 0) this.move();

        if (this.bulletDelay <= 0) {
            this.bulletDelay = 2;
            this.shooting = false;
        } else if (this.shooting) {
            console.log(this.fireRateModifier);
            this.bulletDelay -= Time.deltaTime * this.fireRateModifier;
        }

        if (!this.shooting) {
            SceneManager.currentScene.instantiate(new Bullet('enemy', this.right ? 1 : -1), {x: this.right ? this.position.x + this.width/2 : this.position.x, y: this.position.y + 25});
            this.shooting = true;
        }
    }

    move() {
        const direction = this.position.x < this.currentPoint ? 1 : -1;
        this.right = direction > 0;

        if (direction > 0 && this.position.x < this.currentPoint) {
            if (this.accel < 1) this.accel += 5 * Time.deltaTime;
            this.position.x += (this.speed * this.accel * Time.deltaTime);
        } else if (direction < 0 && this.position.x > this.currentPoint) {
            if (this.accel < 1) this.accel += 5 * Time.deltaTime;
            this.position.x -= (this.speed * this.accel * Time.deltaTime);
        }

        if (direction > 0 && this.position.x > this.currentPoint || direction < 0 && this.position.x < this.currentPoint) {
            if (this.patrolPoints.length > this.currentIndex + 1) {
                this.currentIndex++;
                this.currentPoint = this.patrolPoints[this.currentIndex];
            } else {
                this.currentIndex = 0;
                this.currentPoint = this.patrolPoints[this.currentIndex];
            }
        }
    }
}