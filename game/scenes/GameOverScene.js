class GameOverScene extends Scene {

    constructor(restartScene) {
        super();
        this.gameObjects[0].components[0].backgroundColor = 'red';
        this.instantiate(new GameObject('startController'), undefined, 0, [new StartController(restartScene)]);

        const text = new GameObject("GameOver", ["GameOver"]);
        text.addComponent(new TextLabel("GAME OVER", 'black', 100, true))
        this.instantiate(text, {x: 660, y: 423});
        const resetText = new GameObject("GameOver", ["GameOver"]);
        resetText.addComponent(new TextLabel("Press Space to Restart", 'black', 40, false))
        this.instantiate(resetText, {x: 760, y: 573});
    }
}