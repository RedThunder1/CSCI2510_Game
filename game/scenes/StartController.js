class StartController extends Component {

    scene;

    constructor(scene = new Level1()) {
        super();
        this.scene = scene;
    }


    update() {
        if (Input.keysDown.includes('Space')) {
            SceneManager.nextScene = this.scene;
        }
    }

}