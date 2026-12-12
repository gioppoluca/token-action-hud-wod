import { MODULE } from './constants.js'

export let Utils = null

Hooks.once('tokenActionHudCoreApiReady', async (coreModule) => {
    /**
     * Utility functions
     */
    Utils = class Utils {
        static poolLabel ({ attribute, skill, attribute2 }) {
            const second = skill ? WOD5E.Skills[skill] : WOD5E.Attributes[attribute2]
            return `${WOD5E.Attributes[attribute].label} + ${second.label}`
        }

        static poolSize (actor, { attribute, attribute2, skill }) {
            const { attributes, skills } = actor.system
            return attributes[attribute].value + (skill ? skills[skill].value : attributes[attribute2].value)
        }

        static bestPool (actor, variants) {
            const [first, second] = Object.values(variants)
            return this.poolSize(actor, second) > this.poolSize(actor, first) ? second : first
        }

        static poolDataset (pool) {
            if (!pool.attribute2) return { ...pool, selectDialog: true }

            // WoD5e's selection dialog does not prefill a second attribute.
            const attributes = [pool.attribute, pool.attribute2]
            return {
                selectDialog: false,
                label: this.poolLabel(pool),
                valuePaths: attributes.map(id => `attributes.${id}.value`).join(' '),
                selectors: attributes.flatMap(id => [
                    'attributes', `attributes.${id}`, WOD5E.Attributes[id].type
                ]).join(' ')
            }
        }

        /**
         * Get setting
         * @param {string} key               The key
         * @param {string=null} defaultValue The default value
         * @returns {string}                 The setting value
         */
        static getSetting (key, defaultValue = null) {
            let value = defaultValue ?? null
            try {
                value = game.settings.get(MODULE.ID, key)
            } catch {
                coreModule.api.Logger.debug(`Setting '${key}' not found`)
            }
            return value
        }

        /**
         * Set setting
         * @param {string} key   The key
         * @param {string} value The value
         */
        static async setSetting (key, value) {
            try {
                value = await game.settings.set(MODULE.ID, key, value)
                coreModule.api.Logger.debug(`Setting '${key}' set to '${value}'`)
            } catch {
                coreModule.api.Logger.debug(`Setting '${key}' not found`)
            }
        }
    }
})
