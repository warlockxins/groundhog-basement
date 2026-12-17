import { CharacterState } from "../CharacterState";
import { Animations } from "phaser";
import { GameSceneTop } from "../../GameSceneTop";
import { PLAYER } from "../../../constants/labels";
import { ButcherDebug } from "./ButcherDebug";
import { characterEvents } from "../../sceneEvents";
import { wordings } from "../../../constants/wordings";

export class ButcherAttackState extends CharacterState {
  attackVelocity: Phaser.Math.Vector2 = new Phaser.Math.Vector2();

  collisionDone = false;
  readonly butcherDebug: ButcherDebug;
  readonly scene: GameSceneTop;

  constructor(character: CharacterState["character"]) {
    super(character);
    this.scene = character.sprite.scene as GameSceneTop;
    this.butcherDebug = new ButcherDebug(character);
  }

  start() {
    // console.log("look at me, I am attacking");
    this.collisionDone = false;
    this.butcherDebug.init();

    this.scene.sounds.knifeSlice.play();
    this.attackVelocity = this.getVectorToPlayer();
    // preserve speed and set frame direction based on speed
    this.character.lastDirection = this.attackVelocity;
    this.character.updateAnimationDirectionFromSpeed();

    this.character.bark(wordings.butcher.attack.kill);
    this.character.playAnimationFrameOnLastDirection("slice", 0);
    this.character.sprite.once(Animations.Events.ANIMATION_COMPLETE, () => {
      // console.log('time to walk again');
      this.character.setAutoPathFollowSchedule([]);

      this.butcherDebug.destroy();
    });
  }

  doPlayerCollision() {
    if (this.collisionDone) {
      return;
    }
    this.collisionDone = true;
    const { x, y } = this.character.sprite;
    const normalizedDirection = new Phaser.Math.Vector2(
      this.attackVelocity,
    ).normalize();

    const hitBoxOffset = normalizedDirection.scale(30);

    const diameter = 33;
    const rX = x + hitBoxOffset.x - diameter;
    const rY = y + hitBoxOffset.y - diameter;

    const bodies = this.scene.matter
      .intersectRect(rX, rY, diameter * 2, diameter * 2)
      .filter((b) => {
        // @ts-ignore
        return !b.isStatic && b.label === PLAYER;
      });

    if (bodies.length > 0) {
      const playerBody = bodies[0];

      // @ts-ignore
      playerBody.gameObject.emit(characterEvents.damage, 100);
      this.character.followPathState.setEnemyFollowId(-1);

      this.character.bark(wordings.butcher.attack.hit);
    }

    this.butcherDebug.drawHitBox(rX, rY, diameter);
  }

  getVectorToPlayer(): Phaser.Math.Vector2 {
    const { x, y } = this.character.sprite;

    const { x: playerX, y: playerY } =
      this.scene.pawnHandler.characters[
        this.scene.levelLogic.getPlayerIndex()
      ].sprite;

    const direction = new Phaser.Math.Vector2({
      x: playerX,
      y: playerY,
    }).subtract(new Phaser.Math.Vector2({ x, y }));

    return direction.normalize().scale(0.8);
  }

  destroy() {
    this.butcherDebug.destroy();
  }

  update() {
    if (this.character.sprite.anims.getProgress() > 0.5) {
      this.doPlayerCollision();
    }

    if (this.character.sprite.anims.getProgress() < 0.4) {
      this.character.sprite.setVelocity(
        this.attackVelocity.x,
        this.attackVelocity.y,
      );
    }
  }
}
