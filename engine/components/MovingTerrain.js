class MovingTerrain extends Terrain {

    constructor(width, height, color, speed, points, name = 'Terrain') {
        super(width, height, color, name);
        this.addComponent(new MovingTerrainController(speed, points));
    }

}