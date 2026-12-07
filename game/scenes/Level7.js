class Level7 extends Scene {
    constructor() {
        super();
    }

    start() {
        this.gameObjects = [this.gameObjects.at(0)]
        this.instantiate(new Terrain(1920, 100, 'black', 'floor'), {x: 0, y: 846});
        this.instantiate(new Terrain(20, 946, 'black', 'left_wall'), {x: 0, y: 0});
        this.instantiate(new Terrain(20, 946, 'black', 'right_wall'), {x: 1900, y: 0});
        this.instantiate(new Terrain(1920, 20, 'black', 'ceiling'), {x: 0, y: 0});

        this.instantiate(new Terrain(1920 - 150, 20, 'black', 'shelf'), {x: 20, y: 646});
        this.instantiate(new BreakableTerrain(110, 110), {x: 1920 - 130, y: 556})
        this.instantiate(new Terrain(1920 - 110, 20, 'black', 'shelf'), {x: 130, y: 446});
        this.instantiate(new BreakableTerrain(110, 110), {x: 20, y: 356})
        this.instantiate(new Terrain(1920 - 150, 20, 'black', 'shelf'), {x: 20, y: 246});
        this.instantiate(new BreakableTerrain(110, 110), {x: 1920 - 130, y: 156})

        this.instantiate(new Player(), {x: 300, y: 150})
        this.instantiate(new Enemy([1850, 50], 2, 4), {x: 20, y: 150})

        this.instantiate(new Goal(20, 100, new Level8()), {x: 20, y: 746})

        this.instantiate(new UI('UI', ['UI'], 'UI'));
    }
}