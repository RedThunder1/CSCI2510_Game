class Spikes extends GameObject {

    constructor(width, height, name = 'spikes') {
        super(name);

        this.addComponent(new BoxCollider(width, height, name + ' Collider'));
        this.addComponent(new SpikeController(width, height));
    }
}