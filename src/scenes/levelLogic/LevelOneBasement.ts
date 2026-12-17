import { GameDialogue } from "../GameDialogue";
import { GameSceneTopPossibilities } from "../GameSceneTopInterface";
import { Level } from "./Level";
import { wordings } from "../../constants/wordings";

type DialogMap = {
  [key: string]: () => {
    onEnter: GameDialogue;
  };
};

export class LevelOne extends Level {
  scene: Phaser.Scene & GameSceneTopPossibilities;

  blackboard = {
    haveKey: false,
    readBook: false,
    lookWithin: false,
  };

  constructor(scene: Phaser.Scene & GameSceneTopPossibilities) {
    super();
    this.scene = scene;
  }

  dialogues: DialogMap = {
    // tutorial book
    "78": () => {
      const dialogue: GameDialogue = {
        character: {
          getCharacterIndex: this.getPlayerIndex.bind(this),
          actions: [
            { bark: wordings.levels.levelOneBasement.aboutNightmare },
            {
              actionByApproval: {
                noteRead: {
                  title: wordings.levels.levelOneBasement.notes.tutorial.title,
                  text: wordings.levels.levelOneBasement.notes.tutorial.text,
                },
              },
            },
          ],
        },
      };

      return {
        onEnter: dialogue,
      };
    },
    // first light switch
    "56": () => {
      const dialogue: GameDialogue = {
        character: {
          getCharacterIndex: this.getPlayerIndex.bind(this),
          actions: [
            { bark: wordings.levels.levelOneBasement.keepLightOn },
            {
              actionByApproval: {
                toggleLight: ["27"],
              },
            },
          ],
        },
      };

      return {
        onEnter: dialogue,
      };
    },
    // second light switch
    "45": () => {
      const dialogue: GameDialogue = {
        character: {
          getCharacterIndex: this.getPlayerIndex.bind(this),
          actions: [
            { bark: wordings.levels.levelOneBasement.toggleLight },
            {
              actionByApproval: {
                toggleLight: ["41"],
              },
            },
          ],
        },
      };

      return {
        onEnter: dialogue,
      };
    },
    // corner hall light switch
    "44": () => {
      const dialogue: GameDialogue = {
        character: {
          getCharacterIndex: this.getPlayerIndex.bind(this),
          actions: [
            {
              actionByApproval: {
                toggleLight: ["46"],
              },
            },
          ],
        },
      };

      return {
        onEnter: dialogue,
      };
    },
    // Column  light switch
    "47": () => {
      const dialogue: GameDialogue = {
        character: {
          getCharacterIndex: this.getPlayerIndex.bind(this),
          actions: [
            {
              actionByApproval: {
                toggleLight: ["36", "42"],
              },
            },
          ],
        },
      };
      return {
        onEnter: dialogue,
      };
    },
    // Column  light switch
    "50": () => {
      const dialogue: GameDialogue = {
        character: {
          getCharacterIndex: this.getPlayerIndex.bind(this),
          actions: [
            {
              actionByApproval: {
                toggleLight: ["3"],
              },
            },
          ],
        },
      };

      return {
        onEnter: dialogue,
      };
    },
    // behind door  light switch
    "51": () => {
      const dialogue: GameDialogue = {
        character: {
          getCharacterIndex: this.getPlayerIndex.bind(this),
          actions: [
            {
              actionByApproval: {
                toggleLight: ["6"],
              },
            },
          ],
        },
      };
      return {
        onEnter: dialogue,
      };
    },
    // locked door
    "11": () => {
      const dialogue: GameDialogue = {
        changeTileGameObjectToId: "17",
        rulePre: () => {
          return this.blackboard.haveKey === true;
        },
        rulePreFail: {
          sound: "tryDoor",
          character: {
            getCharacterIndex: this.getPlayerIndex.bind(this),
            actions: [{ bark: wordings.levels.levelOneBasement.doorLocked }],
          },
        },
      };

      return {
        onEnter: dialogue,
      };
    },
    // hallway - is that blood text
    "61": () => {
      const dialogue: GameDialogue = {
        removeTrigger: true,
        character: {
          getCharacterIndex: this.getPlayerIndex.bind(this),
          actions: [{ bark: wordings.levels.levelOneBasement.isThatBlood }],
        },
      };

      return {
        onEnter: dialogue,
      };
    },
    // bodies everywhere text
    "62": () => {
      const dialogue: GameDialogue = {
        removeTrigger: true,
        character: {
          getCharacterIndex: this.getPlayerIndex.bind(this),
          actions: [{ bark: wordings.levels.levelOneBasement.bodiesEverywhere }],
        },
      };

      return {
        onEnter: dialogue,
      };
    },
    // Door key
    "10": () => {
      const dialogue: GameDialogue = {
        removeTrigger: true,
        rulePost: () => {
          this.blackboard.haveKey = true;
        },
        sound: "itemPut",
        moveTo: [
          {
            tileId: "63",
            x: 1024,
            y: 2304,
          },
          {
            tileId: "64",
            x: 1152,
            y: 2304,
          },
        ],
        character: {
          getCharacterIndex: this.getPlayerIndex.bind(this),
          actions: [{ bark: wordings.levels.levelOneBasement.nowToDoor }],
        },
      };
      return {
        onEnter: dialogue,
      };
    },
    // unexpected fence
    "66": () => {
      const dialogue: GameDialogue = {
        rulePre: () =>
          this.blackboard.haveKey === true && !this.blackboard.lookWithin,
        removeTrigger: true,
        character: {
          getCharacterIndex: this.getPlayerIndex.bind(this),
          actions: [{ bark: wordings.levels.levelOneBasement.butWhere }],
        },
      };

      return {
        onEnter: dialogue,
      };
    },
    // book 1 - guide to book 2
    "65": () => {
      const dialogue: GameDialogue = {
        rulePre: () => this.blackboard.haveKey === true,
        character: {
          getCharacterIndex: this.getPlayerIndex.bind(this),
          actions: [
            { bark: wordings.levels.levelOneBasement.bookHowToEscape },
            {
              actionByApproval: {
                noteRead: {
                  title: wordings.levels.levelOneBasement.notes.firstBook.title,
                  text: wordings.levels.levelOneBasement.notes.firstBook.text,
                },
                rulePost: () => {
                  this.blackboard.readBook = true;
                },
              },
            },
          ],
        },
      };

      return {
        onEnter: dialogue,
      };
    },
    // book 2 - guide to table corpse
    "70": () => {
      const dialogue: GameDialogue = {
        rulePre: () => this.blackboard.readBook === true,
        character: {
          getCharacterIndex: this.getPlayerIndex.bind(this),
          actions: [
            { bark: wordings.levels.levelOneBasement.bookLookWithin },
            {
              actionByApproval: {
                noteRead: {
                  title: wordings.levels.levelOneBasement.notes.secondBook.title,
                  text: wordings.levels.levelOneBasement.notes.secondBook.text,
                },
                toggleLight: ["71"],
                rulePost: () => {
                  this.blackboard.lookWithin = true;
                },
              },
            },
          ],
        },
      };
      return {
        onEnter: dialogue,
      };
    },
    // table corpse
    "79": () => {
      const dialogue: GameDialogue = {
        rulePre: () => this.blackboard.lookWithin === true,
        character: {
          getCharacterIndex: this.getPlayerIndex.bind(this),
          actions: [
            {
              actionByApproval: {
                noteRead: {
                  title: wordings.levels.levelOneBasement.notes.within.title,
                  text: wordings.levels.levelOneBasement.notes.within.text,
                },
                moveTo: [
                  {
                    tileId: "63",
                    x: -1024,
                    y: 2304,
                  },
                  {
                    tileId: "64",
                    x: -1152,
                    y: 2304,
                  },
                ],
              },
            },
          ],
        },
      };
      return {
        onEnter: dialogue,
      };
    },
    // question before saw room
    "57": () => {
      const dialogue: GameDialogue = {
        removeTrigger: true,
        character: {
          getCharacterIndex: this.getPlayerIndex.bind(this),
          actions: [{ bark: wordings.levels.levelOneBasement.nowWhat }],
        },
      };

      return {
        onEnter: dialogue,
      };
    },
    // activate saws
    "32": () => {
      const dialogue: GameDialogue = {
        removeTrigger: true,
        tween: {
          ids: ["20", "21", "22", "24", "25"],
          x: 600,
          duration: 3000,
          yoyo: true,
          ease: "Linear",
          repeat: -1,
        },
      };

      return {
        onEnter: dialogue,
      };
    },
    // exit door
    "26": () => {
      const dialogue: GameDialogue = {
        goScene: "bloodPool",
      };

      return {
        onEnter: dialogue,
      };
    },
  };
}
