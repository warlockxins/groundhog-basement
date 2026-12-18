export const characterEvents = {
    damage: 'damage',
};

export type CharacterDeathCause = "insane" | "damage";

export const sceneEventConstants = {
    stopGameplayScene: 'stopGameplayScene',
    // requestCharacterFollowPath: 'requestCharacterFollowPath',
    arrivedAtObjectPoint: 'arrivedAtObjectPoint',
    arrivedAtEnemyPoint: 'arrivedAtEnemyPoint',
    chase: 'chase',
    characterDeath: 'characterDeath'
};

