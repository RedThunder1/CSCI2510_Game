class Goal extends Terrain {

    constructor(width, height, nextScene, name = 'Goal') {
        super(width, height, 'lime', name);

        this.addComponent(new BoxCollider(this.width, this.height, undefined, true));
        this.addComponent(new GoalController(nextScene));
    }


}