import type { Character } from "../../Character";

export class ButcherDebug {
    private graphics: Phaser.GameObjects.Graphics | null = null;

    constructor(private readonly character: Character) { }

    init() {
        if (this.graphics || !this.character.sprite.scene.matter.world.drawDebug) {
            return;
        }

        this.graphics = this.character.sprite.scene.add.graphics({
            lineStyle: { color: 0x00ff00 },
        });
    }

    drawHitBox(x: number, y: number, diameter: number) {
        if (!this.graphics) {
            return;
        }

        this.graphics.strokeRect(x, y, diameter * 2, diameter * 2);
        this.graphics.setDepth(y + 100);
    }

    destroy() {
        this.graphics?.destroy();
        this.graphics = null;
    }
}
