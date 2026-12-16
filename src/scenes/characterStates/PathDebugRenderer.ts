import { PathPoint } from "~/levelComponents/PathPlanner";

export class PathDebugRenderer {
    private graphics: Phaser.GameObjects.Graphics | null = null;

    constructor(private readonly scene: Phaser.Scene) { }

    init() {
        if (this.graphics || !this.scene.matter.world.drawDebug) {
            return;
        }

        this.graphics = this.scene.add.graphics({
            lineStyle: { color: 0x00ff00 },
        });
    }

    update(points: PathPoint[]) {
        if (!this.scene.matter.world.drawDebug) {
            return;
        }

        if (!this.graphics) {
            return;
        }

        this.graphics.clear();

        let lastPoint: PathPoint | null = null;
        let maxDepth = 0;

        for (const point of points) {
            if (lastPoint) {
                const line = new Phaser.Geom.Line(
                    lastPoint.x,
                    lastPoint.y,
                    point.x,
                    point.y,
                );
                this.graphics.strokeLineShape(line);
            }

            lastPoint = point;
            maxDepth = Math.max(maxDepth, point.y);
        }

        this.graphics.setDepth(maxDepth * 10);
    }

    destroy() {
        this.graphics?.destroy();
        this.graphics = null;
    }
}
