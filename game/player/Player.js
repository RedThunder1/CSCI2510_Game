class Player extends GameObject {

    constructor() {
        super();
        this.name = 'Player'
        this.tags.push('player')

        this.addComponent(new BoxCollider(50, 50));
        this.addComponent(new PlayerController());
        this.addComponent(new HealthController(100));
        this.addComponent(new Rectangle(), {height: 50, width: 50, color: 'red'})
    }
}