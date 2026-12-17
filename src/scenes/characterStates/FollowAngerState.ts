import { Character } from "../Character";
import { CalmFollowState } from "./followAngerStates/CalmFollowState";
import { RageFollowState } from "./followAngerStates/RageFollowState";
import type { IFollowAngerPhase } from "./followAngerStates/FollowAngerPhase";
import { wordings } from "../../constants/wordings";

export class FollowAngerState {
    followingCharacter = -1;
    elapsed = 0;

    readonly character: Character;
    readonly calmState: CalmFollowState;
    readonly rageState: RageFollowState;
    private currentState: IFollowAngerPhase;

    constructor(character: Character) {
        this.character = character;
        this.calmState = new CalmFollowState(this);
        this.rageState = new RageFollowState(this);
        this.currentState = this.calmState;
        this.currentState.onStart();
    }

    setPhase(nextState: IFollowAngerPhase) {
        this.currentState = nextState;
        this.currentState.onStart();
    }

    setTarget(id: number = -1) {
        this.followingCharacter = id;
        this.elapsed = 0;
        this.setPhase(this.calmState);
    }

    update(delta: number) {
        if (this.followingCharacter === -1) {
            this.character.running = false;
            return;
        }

        this.currentState.update(delta);

        const target = this.character.scene.pawnHandler.characters[
            this.followingCharacter
        ];
        if (target?.isDead) {
            this.setTarget();
            this.character.bark(wordings.butcher.anger.targetDefeated);
            this.character.scene.sounds.maniacLaugh.play({ loop: false });
        }
    }
}