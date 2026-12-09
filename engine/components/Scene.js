class Scene {
    gameObjects = [];

    constructor() {
        let cameraGameObject = new GameObject("MainCamera", ["MainCamera"])
        cameraGameObject.addComponent(new Camera())
        this.instantiate(cameraGameObject)
    }

    instantiate(gameObject, position = new Vector2(0, 0), rotation = 0, components = []) {
        this.gameObjects.push(gameObject)
        gameObject.transform.position = position
        gameObject.transform.rotation = rotation

        if (components) {
            components.forEach(component => {
                gameObject.addComponent(component);
            });
        }

        gameObject.start();

        return gameObject
    }

    // Game objects don't run start when they are instantiated after the scene starts so its moved to when they are instantiated
    start() {

    }

    update() {
        for (const gameObject of this.gameObjects) {
            gameObject.update();
        }
    }

    draw(ctx) {
        ctx.fillStyle = Camera.main.components[0].backgroundColor;
        ctx.fillRect(0, 0, Engine.canvas.width, Engine.canvas.height)

        //Start Camera code
        ctx.save()
        ctx.translate(0,0)

        if (Engine.cameraWidthInWorldSpace) {
            const scalar = Engine.cameraWidthInWorldSpace / (Engine.canvas.width)
            ctx.scale(1 / scalar, 1 / scalar)
        }


        ctx.setTransform(ctx.getTransform().multiply(Camera.main.transform.getWorldMatrix().inverse()))

        for (const layer of Engine.layers.filter(l=>l !== "UI")) {
            for (const gameObject of this.gameObjects.filter(go => go.layer === layer)) {
                gameObject.draw(ctx)
            }
        }


        ctx.restore()
        //Stop camera code

        //UI Layer
        for (const gameObject of this.gameObjects.filter(go => go.layer === "UI")) {
            gameObject.draw(ctx)
        }
    }

    destroy(gameObject) {
        gameObject.destroy();
        this.gameObjects.splice(this.gameObjects.indexOf(gameObject), 1);
    }

    get(name) {
        for (const obj of this.gameObjects) {
            if (obj.name === name) return obj;
        }
        return null;
    }

}