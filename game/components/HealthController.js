class HealthController extends Component {

    health;

    constructor(health) {
        super();
        this.health = health;
    }

    update() {
        if (this.health <= 0) {
            SceneManager.currentScene.destroy(this.gameObject);
        }
    }
}