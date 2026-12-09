class PowerupController extends Component {

    effect;
    width = 50;
    height = 50;

    constructor(effect) {
        super();
        this.effect = effect;
    }

    start() {
        this.gameObject.getComponent(Collider).onCollision = this.onCollision.bind(this);
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.lineTo(this.position.x + (this.width / 2), this.position.y);
        ctx.lineTo(this.position.x + this.width, this.position.y + (this.height / 2));
        ctx.lineTo(this.position.x + (this.width / 2), this.position.y + this.height);
        ctx.lineTo(this.position.x, this.position.y + (this.height / 2));

        ctx.fillStyle = "yellow";
        ctx.fill();
    }

    onCollision(other) {
        if (other.gameObject.tags.includes('player')) {
            other.gameObject.getComponent(PlayerController).addEffect?.(this.effect)
            SceneManager.currentScene.destroy(this.gameObject);
        }
    }
}