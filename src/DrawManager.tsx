import { TextInput } from '@mantine/core';
import * as pixi from 'pixi.js';

class DrawManager {
    private app: pixi.Application;
    private undoStack: pixi.Graphics[];
    private redoStack: pixi.Graphics[];
    private maxUndoSteps: number;

    private baseLayer: pixi.Texture;
    private baseSprite: pixi.Sprite;
    private drawingContainer: pixi.Container;

    private currentStroke: pixi.Graphics | null = null;
    private isDrawing = false;

    constructor(pixiApp: pixi.Application, maxUndoSteps: number = 10) {
        this.app = pixiApp;
        this.undoStack = [];
        this.redoStack = [];
        this.maxUndoSteps = maxUndoSteps;

        this.baseLayer = pixi.RenderTexture.create({
            width: this.app.screen.width,
            height: this.app.screen.height
        });
        this.baseSprite = new pixi.Sprite(this.baseLayer);

        this.drawingContainer = new pixi.Container();
        
        this.app.stage.addChild(this.drawingContainer);
        this.initMouseEvents();
    }

    // UNDO/REDO HANDLING
    private addOperation(graphics: pixi.Graphics) {
        this.redoStack = [];
        this.undoStack.push(graphics);

        if (this.undoStack.length > this.maxUndoSteps) {
            this.flattenOldestUndo();
        }

    }

    private flattenOldestUndo() {
        const oldest = this.undoStack.shift();
        if (!oldest) return;

        const tempContainer = new pixi.Container();
        tempContainer.addChild(this.baseSprite);
        tempContainer.addChild(oldest);

        const newBaseLayer = pixi.RenderTexture.create({
            width: this.app.screen.width,
            height: this.app.screen.height
        });

        this.app.renderer.render({
            container: tempContainer,
            target: newBaseLayer
        });

        tempContainer.removeChildren();
        this.app.stage.addChild(this.baseSprite);

        this.baseLayer.destroy();
        this.baseLayer = newBaseLayer;
        this.baseSprite.texture = newBaseLayer;

        this.drawingContainer.removeChild(oldest);
        oldest.destroy();
    }
    
    public undo() {
        if (this.undoStack.length === 0) return;

        const stroke = this.undoStack.pop()!;
        this.redoStack.push(stroke);
        this.drawingContainer.removeChild(stroke);
    }

    public redo() {
        if (this.redoStack.length === 0) return;

        const stroke = this.redoStack.pop()!;
        this.undoStack.push(stroke);
        this.drawingContainer.addChild(stroke);
    }

    // POINTER EVENTS
    private initMouseEvents() {
        this.app.stage.eventMode = 'static';
        this.app.stage.hitArea = this.app.screen;

        this.app.stage.on('pointerdown', (event) => this.onMouseDown(event));
        this.app.stage.on('pointermove', (event) => this.onMouseMove(event));
        this.app.stage.on('pointerup', () => this.onMouseUp());
    }

    private onMouseDown(event: pixi.FederatedPointerEvent) {
        this.isDrawing = true;

        this.currentStroke = new pixi.Graphics();
        this.currentStroke.moveTo(event.global.x, event.global.y);
        this.drawingContainer.addChild(this.currentStroke);
    }

    // this is what actually "draws" the brush stroke atm, prob make a brush class to handle width, opacity, shape, etc
    private async onMouseMove(event: pixi.FederatedPointerEvent) {
        if (this.isDrawing == false || this.currentStroke == null) return;

        const brushTexture = await pixi.Assets.load('src/assets/flowerTexture.png');
        const brushSprite = new pixi.Sprite(brushTexture);
        
        this.currentStroke.setStrokeStyle({
            width: 20,
            texture: brushTexture,
            color: '#e27474',
            alpha: 1,
            join: 'round',
            cap: 'round',
            matrix: new pixi.Matrix()
        });

        this.currentStroke.lineTo(event.global.x, event.global.y).stroke();

        // const brushParticle = new pixi.Particle({
        //     texture: brushTexture,
        //     tint: '#be4c4c'

        // });
        // brushSprite.anchor.set(0.5);
        // brushSprite.tint = '#be4c4c';
        // brushSprite.setSize(30);
        
        // this.currentStroke.lineTo(event.global.x, event.global.y).addChild(brushSprite);
        // brushSprite.position.set(event.global.x, event.global.y);
        //.stroke({width: 20, cap: 'square', join: 'round'});

    }

    private onMouseUp() {
        if (this.isDrawing == false || this.currentStroke == null) return;

        this.isDrawing = false;
        this.addOperation(this.currentStroke);
        this.currentStroke = null;
    }
}

export default DrawManager;