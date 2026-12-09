class BreakableTerrain extends Terrain {

    constructor(width, height, name = 'Terrain') {
        super(width, height, 'rgb(206 173 104)', name);

        this.addComponent(new HealthController(30));
        this.addComponent(new BreakableTerrainController());
    }
}