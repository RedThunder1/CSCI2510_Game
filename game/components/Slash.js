class Slash extends GameObject {

    direction
    speed = 1000;
    lifeTime = 0.1;
    width = 15;
    height = 10;
    collider;
    damage = 20;
    parentTag

    constructor(parentTag, direction) {
        super();
        this.parentTag = parentTag;
        this.direction = direction;

        const collider = new BoxCollider(this.width, this.height, undefined, true);
        this.tags.push('slash')
        this.collider = collider;
        this.addComponent(this.collider);

        this.collider.onCollision = this.onCollision.bind(this);
    }

    update() {
        this.lifeTime -= Time.deltaTime;

        this.width += this.speed * Time.deltaTime;

        if (this.lifeTime < 0) {
            SceneManager.currentScene.destroy(this);
        }
        const collisionData = Physics.isBoxColliding(this.collider);
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.lineTo((this.position.x + (this.direction === 1 ? 25 : 0)), this.position.y);
        ctx.lineTo((this.position.x + (this.direction === 1 ? 25 : 0)), this.height + this.position.y);
        ctx.lineTo((this.position.x + (this.direction === 1? 25 : 0)) + (this.direction === 1? this.width : -this.width), this.height + this.position.y);
        ctx.lineTo((this.position.x + (this.direction === 1? 25 : 0)) + (this.direction === 1? this.width : -this.width), this.position.y);

        ctx.fillStyle = "blue";
        ctx.fill();
    }

    onCollision(other) {
        if (!other.gameObject.tags.includes(this.parentTag) && !other.gameObject.tags.includes('bullet')) {
            if (other.gameObject.health !== undefined) {
                other.gameObject.health -= this.damage;
            }
            SceneManager.currentScene.destroy(this);
        }
    }
}