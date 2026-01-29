import * as pixi from 'pixi.js';
import { useEffect, useRef } from 'react';
import DrawManager from './DrawManager';

interface PixiCanvasProps {
    drawerRef: React.RefObject<DrawManager | null>;
}

function PixiCanvas({ drawerRef }: PixiCanvasProps) {
    const pixiContainer = useRef<HTMLDivElement>(null);
    const appRef = useRef<pixi.Application | null>(null);

    useEffect(() => {
        if (!pixiContainer.current || appRef.current) return;

        const width = pixiContainer.current!.clientWidth;
        const height = pixiContainer.current!.clientHeight;

        console.log('Container size:', width, height);

            const initPixi = async () => {
                const app = new pixi.Application();
                appRef.current = app;

                await app.init({
                    width: width,
                    height: height,
                    background: '#7e7e7e',
                    resizeTo: pixiContainer.current!
                });

                pixiContainer.current!.appendChild(app.canvas);
                drawerRef.current = new DrawManager(app);
                drawerRef.current.init();
            };

            initPixi();
    }, [drawerRef]);

    return <div ref={pixiContainer} style={{width: '100%', height: '100%'}} />;
}

export default PixiCanvas;