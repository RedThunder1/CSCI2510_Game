class Powerup extends GameObject {

    constructor(effect, name, tags = [], layer = 'default') {
        super(name, tags, layer);
        this.tags.push('powerup')
        this.addComponent(new BoxCollider(50, 50, undefined, true));
        this.addComponent(new PowerupController(effect));
    }
}