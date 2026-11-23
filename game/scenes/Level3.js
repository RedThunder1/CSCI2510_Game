class Level3 extends Scene {
    constructor() {
        super();
    }

    start() {
        this.gameObjects = [this.gameObjects.at(0)]
        this.instantiate(new Terrain(1920, 100, 'black', 'floor'), {x: 0, y: 846});
        this.instantiate(new Terrain(20, 946, 'black', 'left_wall'), {x: 0, y: 0});
        this.instantiate(new Terrain(20, 946, 'black', 'right_wall'), {x: 1900, y: 0});
        this.instantiate(new Terrain(1920, 20, 'black', 'ceiling'), {x: 0, y: 0});
        this.instantiate(new Terrain(200, 20, 'black', 'shelf'), {x: 0, y: 750 - 20});
        this.instantiate(new Terrain(200, 20, 'black', 'shelf 2'), {x: 300, y: 650 - 20});
        this.instantiate(new Spikes(380, 50), {x: 20, y: 796})
        this.instantiate(new Terrain(200, 500, 'black', 'wall'), {x: 400, y: 550});
        this.instantiate(new MovingTerrain(300, 50, 'black', 100, [1400, 600]), {x: 600, y: 550});
        this.instantiate(new Terrain(200, 20, 'black', 'goal platform'), {x: 1700, y: 550});
        this.instantiate(new Goal(20, 100, new Level4()), {x: 1880, y: 450});

        this.instantiate(new Enemy([1849, 600.1]), {x: 700, y: 796});
        this.instantiate(new Player(), {x: 100, y: 650});

        this.instantiate(new UI('UI', ['UI'], 'UI'));

        super.start();
    }
}