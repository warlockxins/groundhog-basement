import type { FollowAngerState } from "../FollowAngerState";
import type { IFollowAngerPhase } from "./FollowAngerPhase";
import { wordings } from "../../../constants/wordings";

export class RageFollowState implements IFollowAngerPhase {
    constructor(private readonly state: FollowAngerState) { }

    onStart() {
        this.state.character.running = true;
        this.state.character.bark(wordings.butcher.anger.rage);
        this.state.character.scene.sounds.maniacLaugh.play({ loop: false });
    }

    update(delta: number) {
        this.state.elapsed -= delta;

        if (this.state.elapsed < 0) {
            this.state.elapsed = 0;
            this.state.setPhase(this.state.calmState);
        }
    }
}
