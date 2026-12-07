class GameObject {
    components = [];
    transform = new Transform();
    tags = [];
    name = "";
    collider;
    layer;

    constructor(name, tags = [], layer = 'default'){
        this.name = name
        this.tags = tags
        this.layer = layer

        this.transform.gameObject = this;
    }

    addComponent(component, parameters) {
        Object.assign(component, parameters)
        this.components.push(component)
        component.gameObject = this
    }

    broadcastMessage(message, args = []) {
        for (const component of this.components) {
            component[message]?.(...args)
        }
    }

    start(){
        for(const component of this.components.filter(c=>!c.didStart)){
            component.start?.()
            component.didStart = true
        }

    }

    update(){
        for(const component of this.components) {
            component.update?.();
        }

    }

    draw(ctx){
        for(const component of this.components) {
            component.draw?.(ctx);
        }
    }

    getComponent(type) {
        return this.components.find(c => c instanceof type)
    }

    get position() {
        return this.transform.position;
    }

    destroy() {
        if (this.getComponent(Collider)) {
            const index = Physics.colliders.indexOf(this.getComponent(Collider));
            Physics.colliders.splice(index, 1);
        }
        for (const component of this.components) {
            component.destroy?.();
        }
    }

    static find(name) {
        return SceneManager.currentScene.gameObjects.find(go => go.name === name);
    }

    static findGameObjectsWithTag(tag) {
        return SceneManager.currentScene.gameObjects.filter(go => go.tags.includes(tag));
    }

    static findGameObjectsByType(type) {
        return SceneManager.currentScene.gameObjects.filter(go=>go.components.find(c=>c instanceof type));
    }
}