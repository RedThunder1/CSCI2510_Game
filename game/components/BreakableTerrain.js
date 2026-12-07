class BreakableTerrain extends Terrain {

    colorIndex = 0
    colorStages = ['rgb(206 173 104)', 'rgb(171 145 88)', 'rgb(108 92 59)']

    constructor(width, height, name = 'Terrain') {
        super(width, height, 'rgb(206 173 104)', name);

        this.addComponent(new HealthController(30));
        this.addComponent(new BreakableTerrainController());
    }

    draw(ctx) {
        this.color = this.colorStages[this.colorIndex];
        super.draw(ctx);
    }
}