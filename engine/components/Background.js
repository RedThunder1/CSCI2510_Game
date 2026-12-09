class Background extends GameObject {

    constructor(width, height, color, name = 'Terrain') {
        super(name);

        this.addComponent(new Rectangle(), {width: width, height: height, color: color});
    }
}