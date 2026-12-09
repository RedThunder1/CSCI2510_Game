class BulletController extends Component {

    direction
    speed = 1000;
    lifeTime = 10;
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
    }

    update() {
        if (!this.collider) { //Start for some reason isnt working in this class
            this.collider = this.gameObject.getComponent(Collider);
            this.collider.onCollision = this.onCollision.bind(this);
        }

        this.lifeTime -= Time.deltaTime;

        this.position.x += this.speed * this.direction * Time.deltaTime;

        if (this.lifeTime < 0) {
            SceneManager.currentScene.destroy(this.gameObject);
        }
        Physics.isBoxColliding(this.gameObject.getComponent(Collider));
    }

    onCollision(other) {
        console.log('collision');
        if (!other.gameObject.tags.includes(this.parentTag) && !other.gameObject.tags.includes('bullet')) {
            if (other.gameObject.getComponent(HealthController)) {
                other.gameObject.getComponent(HealthController).health -= this.damage;
            }
            SceneManager.currentScene.destroy(this.gameObject);
        }
    }
}