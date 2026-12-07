class Powerup extends GameObject {

    effect;
    width = 50;
    height = 50;

    constructor(effect, name, tags = [], layer = 'default') {
        super(name, tags, layer);

        this.effect = effect;

        const collider = new BoxCollider(this.width, this.height, undefined, true);
        this.tags.push('powerup')
        this.collider = collider;
        this.addComponent(this.collider);

        this.collider.onCollision = this.onCollision.bind(this);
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
            other.gameObject.addEffect?.(this.effect)
            SceneManager.currentScene.destroy(this);
        }
    }
}