export const wordings = {
    butcher: {
        controls: {
            spotted: "I see you",
        },
        anger: {
            rage: "That's it, BITCH!",
            targetDefeated: "Wuss!",
        },
        attack: {
            kill: "kill",
            hit: "BITCH!",
        },
    },
    sebastian: {
        light: "So dark!\nWhere's the light?!",
    },
    hud: {
        pauseMenu: "PAUSE MENU",
        sanity: "Sanity",
        note: "Note",
        gameOver: {
            insane: "You went\nMad",
            damage: "You are\nDead",
        },
    },
    levels: {
        levelOneBasement: {
            aboutNightmare: "About this nightmare",
            keepLightOn: "Keep the light on",
            toggleLight: "Toggle the Light",
            doorLocked: "It's locked",
            isThatBlood: "Is that\nBlood?",
            bodiesEverywhere: "Bodies everywhere!",
            nowToDoor: "Now to that door!",
            butWhere: "But ...\n where?!",
            bookHowToEscape: "The book:\nHow to escape",
            bookLookWithin: "The book:\nLook within",
            nowWhat: "Now what",
            notes: {
                tutorial: {
                    title: "Remember",
                    text: "Stay in the light. Preserve your sanity. \n\nEscape!",
                },
                firstBook: {
                    title: "The Book",
                    text: "One book points...\nthe other reveals.\nSomething dark stands in the way.",
                },
                secondBook: {
                    title: "The Book",
                    text: "Inspect yourself - the way out is within.\nThough you lie there upon the table.",
                },
                within: {
                    title: "The Within",
                    text: "Faces are blurred here.\nI reach between the ribs and touch my own shadow.\nThe memory returns. The mental block is gone.",
                },
            },
        },
    },
} as const;
