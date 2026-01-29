class Brush {
    private size: number;
    private color: string;
    private shape: string;
    private opacity: number;
    private startOpacity: number;
    private endOpacity: number;

    constructor () {
        this.size = 10;
        this.color = '#ffffff';
        this.shape = 'round';
        this.opacity = 100;
        this.startOpacity = 100;
        this.endOpacity = 100;
    }

}