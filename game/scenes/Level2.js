class Level2 extends Scene {
    constructor() {
        super();
    }

    start() {
        this.gameObjects = [this.gameObjects.at(0)]
        this.instantiate(new Terrain(1920, 100, 'black', 'floor'), {x: 0, y: 846});
        this.instantiate(new Terrain(20, 946, 'black', 'left_wall'), {x: 0, y: 0});
        this.instantiate(new Terrain(20, 946, 'black', 'right_wall'), {x: 1900, y: 0});
        this.instantiate(new Terrain(1920, 20, 'black', 'ceiling'), {x: 0, y: 0});
        this.instantiate(new Spikes(1920 - 40, 50), {x: 20, y: 796})
        this.instantiate(new Terrain(200, 20, 'black', 'platform'), {x: 20, y: 550});
        this.instantiate(new Terrain(200, 20, 'black', 'platform'), {x: 350, y: 550});
        this.instantiate(new Terrain(200, 20, 'black', 'platform'), {x: 700, y: 550});
        this.instantiate(new Terrain(200, 20, 'black', 'platform'), {x: 1050, y: 550});
        this.instantiate(new Terrain(200, 20, 'black', 'platform'), {x: 1400, y: 550});
        this.instantiate(new Terrain(200, 20, 'black', 'platform'), {x: 1750, y: 550});
        this.instantiate(new Goal(20, 100, new Level3()), {x: 1880, y: 450});

        this.instantiate(new BreakableTerrain(50, 100), {x: 775, y: 450})
        this.instantiate(new Terrain(50, 450, 'black', 'platform'), {x: 775, y: 0})

        this.instantiate(new Player(), {x: 21, y: 500});

        this.instantiate(new Background(50, 50,  'grey'), {x: 600, y: 300});
        const helpText = new GameObject('helpText');
        helpText.addComponent(new TextLabel('F to shoot'));
        this.instantiate(helpText, {x: 580, y: 380});

        this.instantiate(new UI('UI', ['UI'], 'UI'))

        super.start();
    }
}