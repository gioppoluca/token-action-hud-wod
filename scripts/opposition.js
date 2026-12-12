import { MODULE, PREDEFINED_ACTIONS } from './constants.js'
import { Utils } from './utils.js'

const text = (key, data = {}) => game.i18n.format(`tokenActionHud.wod.opposition.${key}`, data)
const actionName = id => game.i18n.localize(`tokenActionHud.wod.actions.${id}`)
const option = (label, value) => new Option(label, value).outerHTML
const pending = new Map()

// Token and item names are user data, including in enriched chat content.
function escapeName(name) {
    return String(name).replace(/[&<>"'@\[\]{}]/g, c => `&#${c.charCodeAt(0)};`)
}

function recipient(actor) {
    const owners = game.users.filter(user => user.active && !user.isGM && actor.testUserPermission(user, 'OWNER'))
    return owners.find(user => user.character?.id === actor.id) ?? owners[0] ??
        (game.user.isGM ? game.user : game.users.activeGM)
}

function choose(title, options, hint, label) {
    return foundry.applications.api.DialogV2.prompt({
        window: { title },
        content: `<select name="choice">${options}</select><p class="hint">${hint}</p>`,
        ok: { label, callback: (event, button) => button.form.elements.choice.value },
        rejectClose: false
    })
}

export async function rollWithTarget({ actor, token, dataset, actionId, name }) {
    const opposition = actionId === 'weapon' ? 'bySkill' : PREDEFINED_ACTIONS[actionId].opposition
    const source = token?.document ?? token ?? actor
    const targets = opposition ? Array.from(game.user.targets ?? []).filter(t =>
        t.actor && t.actor.type !== 'group' && t.document.uuid !== source.uuid && (token || t.actor !== actor)
    ) : []
    if (!targets.length) return WOD5E.api.RollFromDataset({ actor, dataset })

    const title = name ?? actionName(actionId)
    const options = targets.map((t, i) => option(text('ask', { name: t.name }), i)).join('')
    const index = await choose(title, options + option(text('solo'), 'solo'), text('privacy'), text('continue'))
    if (index == null || index === false) return
    if (index === 'solo') return WOD5E.api.RollFromDataset({ actor, dataset })

    const target = targets[index].document
    if (!target.actor) return ui.notifications.warn(text('unavailable'))
    if (!recipient(target.actor)) {
        ui.notifications.warn(text('noOwner'))
        return WOD5E.api.RollFromDataset({ actor, dataset })
    }

    const ref = foundry.utils.randomID(10)
    const request = { ref, source: source.uuid, target: target.uuid, actionId, skill: dataset.skill }
    return linkedRoll(actor, dataset, ref, async roll => {
        const defender = fromUuidSync(request.target)
        const user = defender?.actor && recipient(defender.actor)
        if (!user || !fromUuidSync(request.source)) return ui.notifications.warn(text('unavailable'))
        request.recipient = user.id
        request.rollId = roll.id
        const caption = [source.name, defender.name].map(escapeName).join(' → ')
        await ChatMessage.create({
            whisper: [...new Set([game.user.id, user.id])],
            content: `<strong>${escapeName(title)}</strong> · #${ref}<br>${caption}`,
            flags: { [MODULE.ID]: { request } }
        })
    })
}

// RollFromDataset opens dialogs and can return before the user decides to roll.
// Match only the exact WoD5e roll, even when several dialogs are open.
async function linkedRoll(actor, dataset, ref, onRoll) {
    const flavor = `${text('reference')} · #${ref}`
    clearTimeout(pending.get(flavor)?.timer)
    const timer = setTimeout(() => pending.delete(flavor), 15 * 60 * 1000)
    pending.set(flavor, { onRoll, timer })
    try {
        return await WOD5E.api.RollFromDataset({ actor, dataset: { ...dataset, flavor } })
    } catch (error) {
        clearTimeout(timer)
        pending.delete(flavor)
        throw error
    }
}

Hooks.on('createChatMessage', (message, options, userId) => {
    if (userId !== game.user.id || !message.rolls?.length) return
    // vtm5e 5.0 stores the flavor on the message, newer systems on the roll.
    const flavor = message.rolls[0].options?.flavor || message.flags.flavor
    const entry = pending.get(flavor)
    if (!entry) return
    pending.delete(flavor)
    clearTimeout(entry.timer)
    entry.onRoll(message).catch(error => {
        console.error(MODULE.ID, error)
        ui.notifications.error(text('failed'))
    })
})

function defenceActions(request) {
    const { actionId, skill } = request
    let response = actionId === 'weapon' ? 'bySkill' : PREDEFINED_ACTIONS[actionId]?.opposition
    if (response === 'bySkill') response = ['firearms', 'athletics'].includes(skill) ? 'rangedDefence' : 'close'
    if (response === 'same') response = actionId
    if (response === 'tracking') return []
    // V5 p. 416 leaves resistance to the Storyteller. Mutual seduction uses pp. 304–305.
    if (response === 'seduction') return ['resistFastTalk', 'detectCon', 'resistPressure', 'seductionDuel']
    if (response === 'close') return ['dodge', 'unarmed', 'oneHanded', 'twoHanded']
    if (response === 'rangedDefence') return ['dodge', 'returnFire']
    return [response]
}

function choices(actor, request) {
    const result = []
    const canTakeHalf = game.user.isGM && !actor.hasPlayerOwner
    const add = (label, dataset, count) => {
        result.push({ label: `${text('roll')} · ${label} (${count})`, dataset })
        if (canTakeHalf) {
            const half = Math.floor(count / 2)
            result.push({ label: `${text('half', { count: half })} · ${label}`, half })
        }
    }

    if (actor.type === 'spc') {
        if (actor.system.settings?.generalDifficultyEnabled) {
            const { normal, strongest } = actor.system.generaldifficulty
            for (const value of new Set([normal, strongest])) {
                if (value > 0) result.push({ label: `${text('fixed')} · ${value}`, value })
            }
        }
        const disableAdvancedDice = ['ghoul', 'spirit'].includes(actor.system.spcType)
        for (const key of ['physical', 'social', 'mental']) {
            const label = text(key)
            const path = `standarddicepools.${key}`
            add(label, { label, valuePaths: `${path}.value`, selectors: key, disableAdvancedDice, selectDialog: false },
                actor.system.standarddicepools[key].value)
        }
    } else {
        if (request.actionId === 'followTracks') {
            const value = Math.max(1, actor.system.skills.survival.value)
            result.push({ label: `${text('tracking')} · ${value}`, value })
        }
        for (const id of defenceActions(request)) {
            const action = PREDEFINED_ACTIONS[id]
            const label = request.actionId === 'seduce' && action.group === 'socialDefence'
                ? text('suggestedResistance') : actionName(id)
            const pools = action.best ? [Utils.bestPool(actor, action.variants)] :
                action.variants ? Object.values(action.variants) : [action.pool]
            for (const pool of pools) {
                add(`${label} — ${Utils.poolLabel(pool)}`, Utils.poolDataset(pool), Utils.poolSize(actor, pool))
            }
        }
        result.push({ label: text('custom'), dataset: { selectDialog: true } })
    }
    if (game.user.isGM) result.push({ label: `${text('fixed')}…`, manual: true })
    return result
}

function answered(message) {
    const recipientId = message.flags[MODULE.ID].request.recipient
    return game.messages.some(m => m.author?.id === recipientId && m.flags[MODULE.ID]?.replyTo === message.id)
}

function validTarget(message, request) {
    if (!/^[a-zA-Z0-9]{10}$/.test(request.ref)) return
    const source = fromUuidSync(request.source)
    const attacker = source?.actor ?? source
    const target = fromUuidSync(request.target)
    if (target?.documentName !== 'Token' || !target.actor?.isOwner || !message.author) return
    if (attacker?.documentName !== 'Actor' || !attacker.testUserPermission(message.author, 'OWNER')) return
    if (request.recipient !== game.user.id || !message.whisper.includes(game.user.id)) return
    if (request.actionId !== 'weapon' && !PREDEFINED_ACTIONS[request.actionId]?.opposition) return
    return target
}

async function respond(message, request, button) {
    const target = validTarget(message, request)
    if (!target) return ui.notifications.warn(text('invalid'))
    if (answered(message)) return
    const list = choices(target.actor, request)
    const options = list.map((item, index) => option(item.label, index)).join('')
    const title = `${target.name} · ${text('title')} #${request.ref}`
    const index = await choose(title, options, text('responseNote'), text('reply'))
    if (index == null || index === false) return
    const choice = list[index]
    if (choice.manual) {
        choice.value = await foundry.applications.api.DialogV2.prompt({
            window: { title: text('fixed') },
            content: '<input name="difficulty" type="number" min="1" step="1" value="1" required>',
            ok: { label: text('reply'), callback: (event, button) => button.form.elements.difficulty.valueAsNumber },
            rejectClose: false
        })
        if (!Number.isInteger(choice.value) || choice.value < 1) return
    }

    const reply = async roll => {
        if (answered(message) || !validTarget(message, request)) return
        let result = text('rolled')
        if (choice.half != null) result = text('half', { count: choice.half })
        if (choice.value != null) result = `${text('fixed')} · ${choice.value}`
        await ChatMessage.create({
            whisper: [...new Set([message.author.id, game.user.id])],
            content: `<strong>${escapeName(target.name)}</strong> · #${escapeName(request.ref)}<br>${result}`,
            flags: { [MODULE.ID]: { replyTo: message.id, rollId: roll?.id, half: choice.half, difficulty: choice.value } }
        })
        button.disabled = true
        button.textContent = text('answered')
    }
    if (!validTarget(message, request) || answered(message)) return
    if (choice.dataset) return linkedRoll(target.actor, choice.dataset, request.ref, reply)
    return reply()
}

function renderRequest(message, html) {
    const request = message.flags[MODULE.ID]?.request
    if (!request || request.recipient !== game.user.id || !message.isContentVisible) return
    const content = (html[0] ?? html).querySelector('.message-content')
    if (!content || content.querySelector('.tah-wod-response')) return
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'tah-wod-response'
    button.disabled = answered(message)
    button.textContent = text(button.disabled ? 'answered' : 'respond')
    button.addEventListener('click', async event => {
        event.stopPropagation()
        button.disabled = true
        try {
            await respond(message, request, button)
        } catch (error) {
            console.error(MODULE.ID, error)
            ui.notifications.error(text('failed'))
        } finally {
            button.disabled = answered(message)
        }
    })
    content.append(button)
}

Hooks.once('init', () => {
    Hooks.on(game.release.generation >= 13 ? 'renderChatMessageHTML' : 'renderChatMessage', renderRequest)
})
