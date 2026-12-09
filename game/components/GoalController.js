class GoalController extends Component {

    nextScene;

    constructor(nextScene) {
        super();
        this.nextScene = nextScene;
    }

    start() {
        this.gameObject.getComponent(Collider).onCollision = this.onCollision.bind(this);
    }

    onCollision(other) {
        if (!other.gameObject.tags.includes('player')) return;
        SceneManager.nextScene = this.nextScene;
    }
}