class BreakableTerrainController extends Component {

    colorIndex = 0
    colorStages = ['rgb(206 173 104)', 'rgb(171 145 88)', 'rgb(108 92 59)']

    update() {
        const health = this.gameObject.getComponent(HealthController);
        if (health === 20) { this.colorIndex = 1; }
        else if (health === 10) { this.colorIndex = 2; }
        else if (health <= 0) { SceneManager.currentScene.destroy(this); }
        else { this.colorIndex = 0; }


        this.gameObject.getComponent(Rectangle).color = this.colorStages[this.colorIndex];
    }

}