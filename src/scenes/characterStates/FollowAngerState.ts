import { Character } from "../Character";

const phases = {
    calm: 0,
    rage: 1,
} as const;
type FollowPhase = typeof phases[keyof typeof phases];

export class FollowAngerState {
    followingCharacter = -1;
    private elapsed = 0;
    private phase: FollowPhase = phases.calm;

    constructor(private readonly character: Character) { }

    setTarget(id: number = -1) {
        this.followingCharacter = id;
        this.elapsed = 0;
        this.phase = phases.calm;
    }

    update(delta: number) {
        if (this.followingCharacter === -1) {
            this.character.running = false;
            return;
        }

        if (this.phase === phases.rage) {
            this.elapsed -= delta;
            this.character.running = true;

            if (this.elapsed < 0) {
                this.phase = phases.calm;
                this.elapsed = 0;
            }
        } else {
            this.elapsed += delta;
            this.character.running = false;

            if (this.elapsed > 5000) {
                this.phase = phases.rage;
                this.character.bark("That's it, BITCH!");
                this.character.scene.sounds.maniacLaugh.play({ loop: false });
            }
        }

        const target = this.character.scene.pawnHandler.characters[
            this.followingCharacter
        ];
        if (target?.isDead) {
            this.setTarget();
            this.character.bark("Wuss!");
            this.character.scene.sounds.maniacLaugh.play({ loop: false });
        }
    }
}