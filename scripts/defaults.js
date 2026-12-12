import { GROUP } from './constants.js'

/**
 * Default layout and groups
 */
export let DEFAULTS = null

Hooks.once('tokenActionHudCoreApiReady', async (coreModule) => {
    const groups = GROUP
    Object.values(groups).forEach(group => {
        group.name = coreModule.api.Utils.i18n(group.name)
        group.listName = `Group: ${coreModule.api.Utils.i18n(group.listName ?? group.name)}`
    })
    const groupsArray = Object.values(groups)
    DEFAULTS = {
        layout: [
            {
                nestId: 'inventory',
                id: 'inventory',
                name: coreModule.api.Utils.i18n('tokenActionHud.wod.inventory'),
                groups: [
                    { ...groups.weapons, nestId: 'inventory_weapons' },
                    { ...groups.armor, nestId: 'inventory_armor' },
                    { ...groups.equipment, nestId: 'inventory_equipment' },
                    { ...groups.consumables, nestId: 'inventory_consumables' },
                    { ...groups.containers, nestId: 'inventory_containers' },
                    { ...groups.treasure, nestId: 'inventory_treasure' }
                ]
            },
            {
                nestId: 'attribute',
                id: 'attribute',
                name: coreModule.api.Utils.i18n('tokenActionHud.wod.attribute'),
                groups: [
                    { ...groups.attribute, nestId: 'attribute_attribute' }
                ]
            },
            {
                nestId: 'disciplines',
                id: 'disciplines',
                name: coreModule.api.Utils.i18n('tokenActionHud.wod.disciplines'),
                groups: [
                    { ...groups.disciplines, nestId: 'disciplines_disciplines' }
                ]
            },
            {
                nestId: 'skills',
                id: 'skills',
                name: coreModule.api.Utils.i18n('tokenActionHud.wod.skills'),
                groups: [
                    { ...groups.skills, nestId: 'skills_skills' }
                ]
            },
            {
                nestId: 'wodCombat',
                id: 'wodCombat',
                name: coreModule.api.Utils.i18n('tokenActionHud.wod.groups.wodCombat'),
                groups: [
                    { ...groups.closeCombat, nestId: 'wodCombat_closeCombat' },
                    { ...groups.grappling, nestId: 'wodCombat_grappling' },
                    { ...groups.rangedCombat, nestId: 'wodCombat_rangedCombat' },
                    { ...groups.specialCombat, nestId: 'wodCombat_specialCombat' },
                    { ...groups.defence, nestId: 'wodCombat_defence' }
                ]
            },
            {
                nestId: 'wodSocial',
                id: 'wodSocial',
                name: coreModule.api.Utils.i18n('tokenActionHud.wod.groups.wodSocial'),
                groups: [
                    { ...groups.interrogation, nestId: 'wodSocial_interrogation' },
                    { ...groups.influence, nestId: 'wodSocial_influence' },
                    { ...groups.deception, nestId: 'wodSocial_deception' },
                    { ...groups.intimidationActions, nestId: 'wodSocial_intimidationActions' },
                    { ...groups.socialDefence, nestId: 'wodSocial_socialDefence' }
                ]
            },
            {
                nestId: 'wodConflict',
                id: 'wodConflict',
                name: coreModule.api.Utils.i18n('tokenActionHud.wod.groups.wodConflict'),
                groups: [
                    { ...groups.rivalry, nestId: 'wodConflict_rivalry' },
                    { ...groups.duels, nestId: 'wodConflict_duels' }
                ]
            },
            {
                nestId: 'wodPhysical',
                id: 'wodPhysical',
                name: coreModule.api.Utils.i18n('tokenActionHud.wod.groups.wodPhysical'),
                groups: [
                    { ...groups.movement, nestId: 'wodPhysical_movement' },
                    { ...groups.stealthActions, nestId: 'wodPhysical_stealthActions' },
                    { ...groups.pursuit, nestId: 'wodPhysical_pursuit' },
                    { ...groups.larcenyActions, nestId: 'wodPhysical_larcenyActions' }
                ]
            },
            {
                nestId: 'wodMental',
                id: 'wodMental',
                name: coreModule.api.Utils.i18n('tokenActionHud.wod.groups.wodMental'),
                groups: [
                    { ...groups.perception, nestId: 'wodMental_perception' },
                    { ...groups.investigationActions, nestId: 'wodMental_investigationActions' }
                ]
            },
            {
                nestId: 'wodVampire',
                id: 'wodVampire',
                name: coreModule.api.Utils.i18n('tokenActionHud.wod.groups.wodVampire'),
                groups: [
                    { ...groups.vampireActions, nestId: 'wodVampire_vampireActions' }
                ]
            },
            {
                nestId: 'utility',
                id: 'utility',
                name: coreModule.api.Utils.i18n('tokenActionHud.utility'),
                groups: [
                    { ...groups.combat, nestId: 'utility_combat' },
                    { ...groups.rests, nestId: 'utility_rests' },
                    { ...groups.utility, nestId: 'utility_utility' }
                ]
            }
        ],
        groups: groupsArray
    }
})
