class Engine {
    static canvas;
    static ctx;

    static layers = ["default", "UI"];

    static collisionLayers = [];

    static lastTimeStep;

    static cameraWidthInWorldSpace;

    static aspectRatio;

    static start(nextScene, settings) {
        Engine.canvas = document.getElementById("canv");
        Engine.ctx = Engine.canvas.getContext("2d");

        addEventListener("keydown", Input.keydown);
        addEventListener("keyup", Input.keyup);
        addEventListener("mousemove", Input.keydown);
        addEventListener("mousedown", Input.mousedown);
        addEventListener("mouseup", Input.mouseup);

        addEventListener("contextmenu", e=>e.preventDefault())

        SceneManager.start();

        if(settings){
            Engine.layers = settings.layers;
            Engine.aspectRatio = settings.aspectRatio;
            Engine.cameraWidthInWorldSpace = settings.cameraWidthInWorldSpace;
            if (settings.collisionLayers) {
                Engine.collisionLayers = settings.collisionLayers;
            }
        }

        requestAnimationFrame(Engine.gameLoop);
    }

    static gameLoop(timestamp) {
        if(!Engine.lastTimeStep){
            Engine.lastTimeStep = timestamp;
        }
        else{
            const diffInMilliseconds = timestamp - Engine.lastTimeStep;
            const diffInSeconds = diffInMilliseconds / 1000;
            Time.deltaTime = Math.min(diffInSeconds, 1/60);
            Engine.lastTimeStep = timestamp;
        }

        SceneManager.update();

        Engine.update();
        Engine.draw();

        Time.update()
        Input.update()

        requestAnimationFrame(Engine.gameLoop);
    }

    static draw() {
        Engine.canvas.width = 1920;
        Engine.canvas.maxWidth = 1920;
        Engine.canvas.height = 946;
        Engine.canvas.maxHeight = 946;
        SceneManager.currentScene.draw(this.ctx);
    }

    static update() {
        SceneManager.currentScene.update();
    }
}