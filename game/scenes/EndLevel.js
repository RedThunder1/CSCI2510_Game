class EndLevel extends Scene {

    constructor() {
        super();
    }

    start() {
        this.gameObjects[0].components[0].backgroundColor = 'cyan';

        this.instantiate(new GameObject('title'), {x: 325, y: 300}, 0, [new TextLabel('CONGRATS YOU ESCAPED', 'black', 100, true)]);
        this.instantiate(new GameObject('play text'), {x: 725, y: 600}, 0, [new TextLabel('Press space to restart', 'black', 50, true)]);

        super.start();
    }

    update() {
        if (Input.keysDown.includes('Space')) {
            SceneManager.nextScene =  new Level1();
        }
    }
}