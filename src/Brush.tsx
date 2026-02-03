class Brush {
    private size: number;
    private color: string;
    private shape: string;
    private opacity: number;
    private startOpacity: number;
    private endOpacity: number;

    constructor (size: number, shape: string, opacity: number) {
        this.size = size;
        this.color = '#ffffff';
        this.shape = shape;
        this.opacity = opacity;
        this.startOpacity = 100;
        this.endOpacity = 100;
    }

}