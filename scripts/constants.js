/**
 * Module-based constants
 */
export const MODULE = {
    ID: 'token-action-hud-wod'
}

/**
 * Core module
 */
export const CORE_MODULE = {
    ID: 'token-action-hud-core'
}

/**
 * Core module version required by the system module
 */
export const REQUIRED_CORE_MODULE_VERSION = '1.5'

/**
 * Action types
 */
export const ACTION_TYPE = {
    item: 'tokenActionHud.wod.item',
    utility: 'tokenActionHud.utility'
}

/**
 * Groups
 */
export const GROUP = {
    attribute: { id: 'attribute', name: 'tokenActionHud.wod.attribute', type: 'system' },
    disciplines: { id: 'disciplines', name: 'tokenActionHud.wod.disciplines', type: 'system' },
    skills: { id: 'skills', name: 'tokenActionHud.wod.skills', type: 'system' },
    predefined: { id: 'predefined', name: 'tokenActionHud.wod.predefined', type: 'system' },
    closeCombat: { id: 'closeCombat', name: 'tokenActionHud.wod.groups.closeCombat', type: 'system' },
    rangedCombat: { id: 'rangedCombat', name: 'tokenActionHud.wod.groups.rangedCombat', type: 'system' },
    defence: { id: 'defence', name: 'tokenActionHud.wod.groups.defence', type: 'system' },
    interrogation: { id: 'interrogation', name: 'tokenActionHud.wod.groups.interrogation', type: 'system' },
    influence: { id: 'influence', name: 'tokenActionHud.wod.groups.influence', type: 'system' },
    movement: { id: 'movement', name: 'tokenActionHud.wod.groups.movement', type: 'system' },
    stealthActions: { id: 'stealthActions', name: 'tokenActionHud.wod.groups.stealthActions', type: 'system' },
    perception: { id: 'perception', name: 'tokenActionHud.wod.groups.perception', type: 'system' },
    investigationActions: { id: 'investigationActions', name: 'tokenActionHud.wod.groups.investigationActions', type: 'system' },
    grappling: { id: 'grappling', name: 'tokenActionHud.wod.groups.grappling', type: 'system' },
    specialCombat: { id: 'specialCombat', name: 'tokenActionHud.wod.groups.specialCombat', type: 'system' },
    deception: { id: 'deception', name: 'tokenActionHud.wod.groups.deception', type: 'system' },
    intimidationActions: { id: 'intimidationActions', name: 'tokenActionHud.wod.groups.intimidationActions', type: 'system' },
    socialDefence: { id: 'socialDefence', name: 'tokenActionHud.wod.groups.socialDefence', type: 'system' },
    rivalry: { id: 'rivalry', name: 'tokenActionHud.wod.groups.rivalry', type: 'system' },
    duels: { id: 'duels', name: 'tokenActionHud.wod.groups.duels', type: 'system' },
    pursuit: { id: 'pursuit', name: 'tokenActionHud.wod.groups.pursuit', type: 'system' },
    larcenyActions: { id: 'larcenyActions', name: 'tokenActionHud.wod.groups.larcenyActions', type: 'system' },
    vampireActions: { id: 'vampireActions', name: 'tokenActionHud.wod.groups.vampireActions', type: 'system' },
    armor: { id: 'armor', name: 'tokenActionHud.wod.armor', type: 'system' },
    equipment: { id: 'equipment', name: 'tokenActionHud.wod.equipment', type: 'system' },
    consumables: { id: 'consumables', name: 'tokenActionHud.wod.consumables', type: 'system' },
    containers: { id: 'containers', name: 'tokenActionHud.wod.containers', type: 'system' },
    treasure: { id: 'treasure', name: 'tokenActionHud.wod.treasure', type: 'system' },
    weapons: { id: 'weapons', name: 'tokenActionHud.wod.weapons', type: 'system' },
    combat: { id: 'combat', name: 'tokenActionHud.combat', type: 'system' },
    token: { id: 'token', name: 'tokenActionHud.token', type: 'system' },
    utility: { id: 'utility', name: 'tokenActionHud.utility', type: 'system' }
}

/**
 * Item types
 */
export const ITEM_TYPE = {
    armor: { groupId: 'armor' },
    backpack: { groupId: 'containers' },
    consumable: { groupId: 'consumables' },
    equipment: { groupId: 'equipment' },
    treasure: { groupId: 'treasure' },
    weapon: { groupId: 'weapons' }
}

// Placement when a saved layout predates the new groups.
export const GROUP_FALLBACK = {
    grappling: 'closeCombat',
    specialCombat: 'closeCombat',
    deception: 'influence',
    intimidationActions: 'influence',
    socialDefence: 'interrogation',
    rivalry: 'influence',
    duels: 'influence',
    pursuit: 'movement',
    larcenyActions: 'stealthActions',
    vampireActions: 'closeCombat'
}

export const PREDEFINED_ACTIONS = {
    unarmed: { group: 'closeCombat', opposition: 'close', pool: { attribute: 'strength', skill: 'brawl' }, page: 'p. 301', note: 'close' },
    grapple: { group: 'grappling', opposition: 'close', pool: { attribute: 'strength', skill: 'brawl' }, page: 'p. 301', note: 'grapple' },
    oneHanded: { group: 'closeCombat', opposition: 'close', pool: { attribute: 'dexterity', skill: 'melee' }, page: 'p. 301', note: 'close' },
    twoHanded: { group: 'closeCombat', opposition: 'close', pool: { attribute: 'strength', skill: 'melee' }, page: 'p. 301', note: 'close' },
    ranged: { group: 'rangedCombat', opposition: 'rangedDefence', pool: { attribute: 'composure', skill: 'firearms' }, page: 'pp. 301–302', note: 'ranged' },
    sniper: { group: 'rangedCombat', opposition: 'rangedDefence', pool: { attribute: 'resolve', skill: 'firearms' }, page: 'pp. 301–302', note: 'ranged' },
    throwing: { group: 'rangedCombat', opposition: 'rangedDefence', pool: { attribute: 'dexterity', skill: 'athletics' }, page: 'pp. 301–302', note: 'ranged' },
    dodge: { group: 'defence', pool: { attribute: 'dexterity', skill: 'athletics' }, page: 'pp. 125, 301', note: 'dodge' },

    peacefulInterrogation: { group: 'interrogation', opposition: 'resistQuestioning', pool: { attribute: 'manipulation', skill: 'insight' }, page: 'p. 415', note: 'peaceful' },
    violentInterrogation: { group: 'interrogation', opposition: 'resistPressure', pool: { attribute: 'manipulation', skill: 'intimidation' }, page: 'p. 415', note: 'violent' },
    convincing: { group: 'influence', opposition: 'authority', pool: { attribute: 'manipulation', skill: 'persuasion' }, page: 'pp. 129, 304–305', note: 'convincing' },

    climb: { group: 'movement', pool: { attribute: 'dexterity', skill: 'athletics' }, page: 'p. 411' },
    sneakUp: { group: 'stealthActions', opposition: 'observe', pool: { attribute: 'dexterity', skill: 'stealth' }, page: 'pp. 123, 413', note: 'stealth' },
    hide: { group: 'stealthActions', opposition: 'observe', pool: { attribute: 'dexterity', skill: 'stealth' }, page: 'p. 413', note: 'stealth' },

    observe: { group: 'perception', opposition: 'hide', pool: { attribute: 'wits', skill: 'awareness' }, page: 'pp. 410, 413', note: 'observe' },
    crimeScene: { group: 'investigationActions', pool: { attribute: 'intelligence', skill: 'investigation' }, page: 'p. 410' },
    followTracks: { group: 'investigationActions', opposition: 'tracking', pool: { attribute: 'wits', skill: 'survival' }, page: 'p. 411', note: 'tracking' },
    alarm: { group: 'investigationActions', pool: { attribute: 'intelligence', skill: 'larceny' }, page: 'p. 412' },

    grappleDamage: { group: 'grappling', opposition: 'unarmed', pool: { attribute: 'strength', skill: 'brawl' }, page: 'p. 301', note: 'grappleNext' },
    grappleHold: { group: 'grappling', opposition: 'unarmed', pool: { attribute: 'strength', skill: 'brawl' }, page: 'p. 301', note: 'grappleNext' },
    escapeGrapple: { group: 'grappling', opposition: 'unarmed', pool: { attribute: 'strength', skill: 'brawl' }, page: 'p. 301', note: 'grappleNext' },

    bite: { group: 'vampireActions', opposition: 'close', pool: { attribute: 'strength', skill: 'brawl' }, page: 'pp. 213, 301', note: 'bite', vampireOnly: true, flatMod: -2 },
    grappleBite: { group: 'vampireActions', opposition: 'unarmed', pool: { attribute: 'strength', skill: 'brawl' }, page: 'pp. 213, 301', note: 'grappleBite', vampireOnly: true },
    feed: { group: 'vampireActions', opposition: 'unarmed', pool: { attribute: 'strength', skill: 'brawl' }, page: 'p. 213', note: 'feed', vampireOnly: true },

    showdown: { group: 'rangedCombat', opposition: 'rangedDefence', pool: { attribute: 'dexterity', skill: 'firearms' }, page: 'p. 301', note: 'ranged' },
    reactiveFire: { group: 'rangedCombat', opposition: 'rangedDefence', pool: { attribute: 'wits', skill: 'firearms' }, page: 'p. 301', note: 'ranged' },
    meleeFirearms: { group: 'rangedCombat', opposition: 'close', pool: { attribute: 'strength', skill: 'firearms' }, page: 'p. 302', note: 'meleeFirearms' },

    surprise: { group: 'specialCombat', opposition: 'observe', pool: { attribute: 'dexterity', skill: 'stealth' }, page: 'p. 300', note: 'surprise' },
    calledShot: {
        group: 'specialCombat', opposition: 'bySkill', page: 'pp. 302–303', note: 'calledShot',
        variants: {
            oneHanded: { attribute: 'dexterity', skill: 'melee' },
            twoHanded: { attribute: 'strength', skill: 'melee' },
            ranged: { attribute: 'composure', skill: 'firearms' },
            sniper: { attribute: 'resolve', skill: 'firearms' },
            throwing: { attribute: 'dexterity', skill: 'athletics' }
        }
    },
    stake: { group: 'specialCombat', opposition: 'close', pool: { attribute: 'strength', skill: 'melee' }, page: 'pp. 221, 302–304', note: 'stake' },
    decapitate: {
        group: 'specialCombat', opposition: 'close', page: 'pp. 221, 302–303', note: 'decapitate',
        variants: {
            oneHanded: { attribute: 'dexterity', skill: 'melee' },
            twoHanded: { attribute: 'strength', skill: 'melee' }
        }
    },

    fightBack: {
        group: 'defence', page: 'pp. 125, 301', note: 'close',
        variants: {
            unarmed: { attribute: 'strength', skill: 'brawl' },
            oneHanded: { attribute: 'dexterity', skill: 'melee' },
            twoHanded: { attribute: 'strength', skill: 'melee' }
        }
    },
    returnFire: { group: 'defence', pool: { attribute: 'composure', skill: 'firearms' }, page: 'pp. 125, 301', note: 'ranged' },

    con: { group: 'deception', opposition: 'detectCon', pool: { attribute: 'manipulation', skill: 'subterfuge' }, page: 'p. 414', note: 'con' },
    fastTalk: { group: 'deception', opposition: 'resistFastTalk', pool: { attribute: 'charisma', skill: 'subterfuge' }, page: 'p. 415', note: 'fastTalk' },

    subtleThreat: { group: 'intimidationActions', opposition: 'resistPressure', pool: { attribute: 'manipulation', skill: 'intimidation' }, page: 'p. 416', note: 'violent' },
    overtThreat: { group: 'intimidationActions', opposition: 'resistThreat', pool: { attribute: 'strength', skill: 'intimidation' }, page: 'p. 416', note: 'overtThreat' },

    resistQuestioning: { group: 'socialDefence', pool: { attribute: 'wits', attribute2: 'composure' }, page: 'p. 415', note: 'resistQuestioning' },
    resistPressure: { group: 'socialDefence', pool: { attribute: 'composure', attribute2: 'resolve' }, page: 'pp. 415–416', note: 'resistPressure' },
    resistThreat: {
        group: 'socialDefence', page: 'p. 416', note: 'best', best: true,
        variants: {
            composure: { attribute: 'composure', attribute2: 'resolve' },
            strength: { attribute: 'strength', skill: 'intimidation' }
        }
    },
    detectCon: { group: 'socialDefence', pool: { attribute: 'wits', skill: 'insight' }, page: 'p. 414' },
    resistFastTalk: { group: 'socialDefence', pool: { attribute: 'composure', skill: 'insight' }, page: 'p. 415' },

    carouse: { group: 'influence', pool: { attribute: 'charisma', skill: 'insight' }, page: 'p. 414' },
    perform: { group: 'influence', pool: { attribute: 'charisma', skill: 'performance' }, page: 'p. 414' },
    prepareOration: { group: 'influence', pool: { attribute: 'intelligence', skill: 'insight' }, page: 'p. 416' },
    oration: { group: 'influence', pool: { attribute: 'charisma', skill: 'performance' }, page: 'p. 416' },
    seduce: {
        group: 'influence', opposition: 'seduction', page: 'p. 416',
        variants: {
            generic: { attribute: 'charisma', skill: 'subterfuge' },
            formal: { attribute: 'composure', skill: 'etiquette' },
            bar: { attribute: 'charisma', skill: 'insight' },
            athletic: { attribute: 'manipulation', skill: 'athletics' },
            casual: { attribute: 'wits', skill: 'subterfuge' }
        }
    },

    stareDown: {
        group: 'rivalry', opposition: 'same', page: 'pp. 304–305', note: 'conflict',
        variants: {
            resolve: { attribute: 'resolve', skill: 'intimidation' },
            strength: { attribute: 'strength', skill: 'intimidation' }
        }
    },
    authority: {
        group: 'rivalry', opposition: 'same', page: 'pp. 304–305', note: 'conflict',
        variants: {
            persuade: { attribute: 'manipulation', skill: 'persuasion' },
            evidence: { attribute: 'intelligence', skill: 'persuasion' }
        }
    },
    socialPosition: {
        group: 'rivalry', opposition: 'same', page: 'pp. 304–305', note: 'conflict',
        variants: {
            etiquette: { attribute: 'composure', skill: 'etiquette' },
            gossip: { attribute: 'manipulation', skill: 'etiquette' }
        }
    },
    civicContest: {
        group: 'rivalry', opposition: 'same', page: 'pp. 304–305', note: 'conflict',
        variants: {
            design: { attribute: 'intelligence', skill: 'craft' },
            politics: { attribute: 'manipulation', skill: 'politics' }
        }
    },

    artisticDuel: {
        group: 'duels', opposition: 'same', page: 'pp. 304–305', note: 'conflict',
        variants: {
            wit: { attribute: 'wits', skill: 'performance' },
            stage: { attribute: 'charisma', skill: 'performance' }
        }
    },
    seductionDuel: {
        group: 'duels', opposition: 'same', page: 'pp. 304–305', note: 'conflict',
        variants: {
            charm: { attribute: 'charisma', skill: 'subterfuge' },
            insight: { attribute: 'charisma', skill: 'insight' },
            indirect: { attribute: 'manipulation', skill: 'insight' }
        }
    },
    intellectualDuel: {
        group: 'duels', opposition: 'same', page: 'p. 305', note: 'conflict',
        variants: {
            knowledge: { attribute: 'intelligence', skill: 'academics' },
            persuade: { attribute: 'manipulation', skill: 'academics' }
        }
    },

    shadow: { group: 'stealthActions', opposition: 'noticeTail', pool: { attribute: 'wits', skill: 'awareness' }, page: 'pp. 412–413', note: 'shadow' },
    loseTail: {
        group: 'stealthActions', opposition: 'observe', page: 'p. 413', note: 'stealth',
        variants: {
            stealth: { attribute: 'wits', skill: 'stealth' },
            streetwise: { attribute: 'wits', skill: 'streetwise' }
        }
    },

    vehicleChase: { group: 'pursuit', opposition: 'same', pool: { attribute: 'wits', skill: 'drive' }, page: 'p. 412', note: 'chase' },
    footChase: {
        group: 'pursuit', opposition: 'same', page: 'p. 412', note: 'chase',
        variants: {
            sprint: { attribute: 'strength', skill: 'athletics' },
            endurance: { attribute: 'stamina', skill: 'athletics' },
            parkour: { attribute: 'dexterity', skill: 'athletics' }
        }
    },

    sleight: { group: 'larcenyActions', opposition: 'spotSleight', pool: { attribute: 'dexterity', skill: 'larceny' }, page: 'p. 413', note: 'sleight' },
    spotSleight: {
        group: 'larcenyActions', page: 'p. 413', note: 'best', best: true,
        variants: {
            awareness: { attribute: 'wits', skill: 'awareness' },
            larceny: { attribute: 'wits', skill: 'larceny' }
        }
    },

    noticeTail: { group: 'perception', pool: { attribute: 'resolve', skill: 'streetwise' }, page: 'pp. 412–413' },
    detectHidden: { group: 'perception', opposition: 'hide', pool: { attribute: 'wits', skill: 'awareness' }, page: 'p. 413', note: 'observe' },
    recognize: { group: 'perception', pool: { attribute: 'intelligence', skill: 'awareness' }, page: 'p. 410' },
    focus: { group: 'perception', pool: { attribute: 'resolve', skill: 'awareness' }, page: 'p. 410' }
}
