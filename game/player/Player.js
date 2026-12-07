class Player extends GameObject {

    width = 50;
    height = 50;

    constructor() {
        super();
        this.name = 'Player'
        this.tags.push('player')

        this.addComponent(new BoxCollider(50, 50));
        this.addComponent(new PlayerController());
        this.addComponent(new HealthController(100));
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.lineTo(this.position.x, this.position.y);
        ctx.lineTo(this.position.x, this.height + this.position.y);
        ctx.lineTo(this.width + this.position.x, this.height + this.position.y);
        ctx.lineTo(this.width + this.position.x, this.position.y);

        ctx.fillStyle = "red";
        ctx.fill();
    }
}