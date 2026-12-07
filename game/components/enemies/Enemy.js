class Enemy extends GameObject {

    width;
    height;

    constructor(
        patrolPoints = [],
        width = 50,
        height = 50,
        health = 50,
        speed = 80,
        accel = 0.1) {
        super();
        this.height = height;
        this.width = width;
        this.name = "enemy"
        this.tags.push('enemy');

        this.addComponent(new BoxCollider(width, height));
        this.addComponent(new EnemyController(patrolPoints, width, height, health, speed, accel));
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
}