import { byText, clickDisplayed, openPlugins, pointerAway, q, setWindowViewport, windowTarget, type Pilot } from '@miorin/dsh-plugin-shots'

const pilot: Pilot = {
  locales: ['zh', 'en'],
  model: { modelName: 'DeepSeek' },
  scenes: [{
    id: 'window',
    explicit: true,
    async capture(page, { locale, pick }) {
      await setWindowViewport(page)
      await openPlugins(page, locale)
      if (!await page.eval(`Boolean(${q('.dsh-universe')})`)) {
        const universeTab = byText(pick('万物', 'Universe'), '[role="tab"]')
        await clickDisplayed(page, universeTab, 'Universe tab')
      }
      const witness = await page.waitFor(`(() => {
        const root = ${q('.dsh-universe')}
        const map = ${q('[data-atlas-map]')}
        const tools = ${q('.uv-tools')}
        const groups = [...document.querySelectorAll('.uv-group')]
        const cards = [...document.querySelectorAll('.uv-card')].filter(el => el.getClientRects().length > 0 && el.innerText.trim().length > 0)
        if (!root || !map || !tools || groups.length < 1 || cards.length < 3) return false
        const running = root.getAnimations({ subtree: true }).some(animation => {
          if (animation.playState !== 'running' || animation.currentTime === null) return false
          const timing = animation.effect?.getTiming()
          return timing !== undefined && timing.iterations !== Infinity && Number.isFinite(Number(timing.duration))
        })
        if (running) return false
        return {
          title: root.querySelector('h1, h2')?.innerText.trim() ?? '',
          groups: groups.length,
          cards: cards.length,
          hasCompare: Boolean(root.querySelector('.uv-compare')),
        }
      })()`, 30_000)
      await pointerAway(page)
      await page.eval('document.activeElement?.blur?.()')
      return windowTarget(witness)
    },
  }],
}

export default pilot
