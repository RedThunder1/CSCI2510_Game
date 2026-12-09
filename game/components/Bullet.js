class Bullet extends GameObject{

    constructor(parentTag, direction, damageModifier = 1, sizeModifier = 1) {
        super();
        this.tags.push('bullet')
        this.addComponent(new BoxCollider(20, 10, undefined, true));
        this.addComponent(new BulletController(parentTag, direction, damageModifier, sizeModifier));
        this.addComponent(new Rectangle(), {width: 20, height: 10, color: 'blue'});
    }
}