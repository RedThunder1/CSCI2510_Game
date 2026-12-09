class Boss extends GameObject {

    constructor(
        speed = 0,
        accel = 0,
        name = 'boss') {
        super();
        this.name = name;
        this.tags.push('enemy')

        this.addComponent(new BoxCollider(100, 100));
        this.addComponent(new BossController(100, 100, speed, accel));
        this.addComponent(new HealthController(300));
        this.addComponent(new Rectangle(), {height: 100, width: 100, color: 'green'});
    }
}