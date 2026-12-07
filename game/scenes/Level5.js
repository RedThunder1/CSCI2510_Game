class Level5 extends Scene {

    constructor() {
        super();
    }

    start() {
        this.gameObjects = [this.gameObjects.at(0)]
        this.instantiate(new Terrain(1920, 100, 'black', 'floor'), {x: 0, y: 846});
        this.instantiate(new Terrain(20, 946, 'black', 'left_wall'), {x: 0, y: 0});
        this.instantiate(new Terrain(20, 946, 'black', 'right_wall'), {x: 1900, y: 0});
        this.instantiate(new Terrain(1920, 20, 'black', 'ceiling'), {x: 0, y: 0});

        this.instantiate(new Powerup('fireRate', 'fireRate PowerUp'), {x: 600, y: 700})

        this.instantiate(new Player(), {x: 1820, y: 786});

        this.instantiate(new Boss(), {x: 20, y: 746});

        this.instantiate(new UI('UI', ['UI'], 'UI'));
        this.instantiate(new BossUI('UI', ['UI'], 'UI'));
    }

}