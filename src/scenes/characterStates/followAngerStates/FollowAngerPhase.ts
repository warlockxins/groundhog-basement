export interface IFollowAngerPhase {
    onStart(): void;
    update(delta: number): void;
}

export const MaxAngerTime = 5000;
