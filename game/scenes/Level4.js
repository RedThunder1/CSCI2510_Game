class Level4 extends Scene {

    start() {
        this.instantiate(new Terrain(1920, 100, 'black', 'floor'), {x: 0, y: 846});
        this.instantiate(new Terrain(20, 946, 'black', 'left_wall'), {x: 0, y: 0});
        this.instantiate(new Terrain(20, 946, 'black', 'right_wall'), {x: 1900, y: 0});
        this.instantiate(new Terrain(1920, 20, 'black', 'ceiling'), {x: 0, y: 0});

        this.instantiate(new Terrain(1920 - 150, 20, 'black', 'shelf'), {x: 20, y: 646});
        this.instantiate(new Terrain(100, 20, 'black', 'shelf'), {x: 1800, y: 746});
        this.instantiate(new Terrain(1920 - 150, 20, 'black', 'shelf'), {x: 180, y: 446});
        this.instantiate(new Terrain(100, 20, 'black', 'shelf'), {x: 20, y: 546});
        this.instantiate(new Terrain(1920 - 150, 20, 'black', 'shelf'), {x: 20, y: 246});
        this.instantiate(new Terrain(100, 20, 'black', 'shelf'), {x: 1800, y: 346});

        this.instantiate(new Goal(20, 100, new Level5()), {x: 20, y: 146})

        this.instantiate(new BreakableTerrain(50, 50, ), {x: 100, y: 796});

        this.instantiate(new Player(), {x: 20, y: 786});

        this.instantiate(new Enemy([300, 1500]), {x: 1500, y: 786});
        this.instantiate(new Enemy([1500, 300]), {x: 300, y: 586});
        this.instantiate(new Enemy([300, 1500]), {x: 1500, y: 346});
        this.instantiate(new Enemy([1500, 300]), {x: 300, y: 146});

        this.instantiate(new GameObject('UI', ['UI'], 'UI'), {x: 0, y: 0}, 0,[new UI()])

        super.start();
    }

}