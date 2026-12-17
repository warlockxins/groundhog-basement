import type { FollowAngerState } from "../FollowAngerState";
import type { IFollowAngerPhase } from "./FollowAngerPhase";
import { MaxAngerTime } from "./FollowAngerPhase";

export class CalmFollowState implements IFollowAngerPhase {
    constructor(private readonly state: FollowAngerState) { }

    onStart() {
        this.state.character.running = false;
    }

    update(delta: number) {
        this.state.elapsed += delta;

        if (this.state.elapsed > MaxAngerTime) {
            this.state.elapsed = MaxAngerTime;
            this.state.setPhase(this.state.rageState);
        }
    }
}
