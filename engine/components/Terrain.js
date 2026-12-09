class Terrain extends GameObject {

    constructor(width, height, color = 'black', name = 'Terrain') {
        super(name);
        this.name = name;

        this.addComponent(new BoxCollider(width, height, name + ' Collider'));
        this.addComponent(new Rectangle(), {width: width, height: height, color: color});
    }
}