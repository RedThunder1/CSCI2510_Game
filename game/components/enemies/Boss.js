class Boss extends GameObject {

    width;
    height;

    constructor(
        width = 100,
        height = 100,
        health = 300,
        speed = 0,
        accel = 0,
        name = 'boss') {
        super();
        this.name = name;
        this.width = width;
        this.height = height;
        this.tags.push('enemy')

        this.addComponent(new BoxCollider(width, height));
        this.addComponent(new BossController(width, height, speed, accel));
        this.addComponent(new HealthController(health));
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