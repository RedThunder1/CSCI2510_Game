class SpikeController extends Component {

    triCount = 4;
    maxWidth = 50;
    triWidth = 50;

    width;
    height;

    constructor(width, height) {
        super();

        this.width = width;
        this.height = height;

        const smallestCount = Math.ceil(this.width / this.maxWidth);
        this.triWidth = this.width / smallestCount;
        this.triCount = smallestCount
    }

    start() {
        this.gameObject.getComponent(Collider).onCollision = this.onCollision.bind(this);
    }

    draw(ctx) {
        for (let i = 0; i < this.triCount; i++) {
            this.drawTri(ctx, (i * this.triWidth) + this.position.x);
        }
    }

    drawTri(ctx, point) {
        ctx.beginPath();
        ctx.lineTo(point, this.position.y + this.height);
        ctx.lineTo(point + (this.triWidth / 2), this.position.y);
        ctx.lineTo(point + this.triWidth, this.position.y + this.height);

        ctx.fillStyle = 'red';
        ctx.fill();
    }

    onCollision(other) {
        if (other.gameObject.tags.includes('player')) {
            other.gameObject.getComponent(HealthController).health = 0;
        }
    }
}