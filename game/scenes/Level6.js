class Level6 extends Scene {
    constructor() {
        super();
    }

    start() {
        this.gameObjects = [this.gameObjects.at(0)]
        this.instantiate(new Terrain(1920, 100, 'black', 'floor'), {x: 0, y: 846});
        this.instantiate(new Terrain(20, 946, 'black', 'left_wall'), {x: 0, y: 0});
        this.instantiate(new Terrain(20, 946, 'black', 'right_wall'), {x: 1900, y: 0});
        this.instantiate(new Terrain(1920, 20, 'black', 'ceiling'), {x: 0, y: 0});

        this.instantiate(new Terrain(100, 20, 'black'), {x: 20, y: 500})
        this.instantiate(new Terrain(100, 20, 'black'), {x: 20, y: 580})

        this.instantiate(new BreakableTerrain(50, 50), {x: 150, y: 520})
        this.instantiate(new BreakableTerrain(50, 50), {x: 350, y: 520})
        this.instantiate(new BreakableTerrain(50, 50), {x: 550, y: 520})
        this.instantiate(new BreakableTerrain(50, 50), {x: 750, y: 520})
        this.instantiate(new BreakableTerrain(50, 50), {x: 950, y: 520})
        this.instantiate(new BreakableTerrain(50, 50), {x: 1150, y: 520})
        this.instantiate(new BreakableTerrain(50, 50), {x: 1350, y: 520})
        this.instantiate(new BreakableTerrain(50, 50), {x: 1550, y: 520})
        this.instantiate(new BreakableTerrain(50, 50), {x: 1750, y: 520})

        this.instantiate(new Terrain(100, 20, 'black'), {x: 1820, y: 500})
        this.instantiate(new Goal(20, 100, new Level7()), {x: 1880, y: 400})

        this.instantiate(new Enemy([], 3), {x: 20, y: 500})

        this.instantiate(new Spikes(1920 - 40, 50), {x: 20, y: 796})

        this.instantiate(new Player(), {x: 20, y: 449})

        this.instantiate(new UI('UI', ['UI'], 'UI'));
    }
}