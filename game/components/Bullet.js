class Bullet extends GameObject{
    direction
    speed = 1000;
    lifeTime = 10;
    width = 20;
    height = 10;
    collider;
    damage = 10;
    parentTag

    constructor(parentTag, direction, damageModifier = 1, sizeModifier = 1) {
        super();
        this.parentTag = parentTag;
        this.direction = direction;
        this.damage *= damageModifier;
        this.width *= sizeModifier;
        this.height *= sizeModifier;

        const collider = new BoxCollider(this.width, this.height, undefined, true);
        this.tags.push('bullet')
        this.collider = collider;
        this.addComponent(this.collider);

        this.collider.onCollision = this.onCollision.bind(this);
    }

    update() {
        this.lifeTime -= Time.deltaTime;

        this.position.x += this.speed * this.direction * Time.deltaTime;

        if (this.lifeTime < 0) {
            SceneManager.currentScene.destroy(this);
        }
        const collisionData = Physics.isBoxColliding(this.collider);
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.lineTo(this.position.x, this.position.y);
        ctx.lineTo(this.position.x, -this.height + this.position.y);
        ctx.lineTo(this.width + this.position.x, -this.height + this.position.y);
        ctx.lineTo(this.width + this.position.x, this.position.y);

        ctx.fillStyle = "blue";
        ctx.fill();
    }

    onCollision(other) {
        if (!other.gameObject.tags.includes(this.parentTag) && !other.gameObject.tags.includes('bullet')) {
            if (other.gameObject.getComponent(HealthController)) {
                other.gameObject.getComponent(HealthController).health -= this.damage;
            }
            SceneManager.currentScene.destroy(this);
        }
    }
}