/**
 * dsh-apple-whale-ui — host half.
 * Registers a settings namespace for the Apple-style welcome overlay.
 * The actual UI is rendered by the browser/client half.
 */
export const name = 'apple-whale-ui'

/** Settings namespace owned by this plugin. */
export const SETTINGS_NAMESPACE = 'apple-whale-ui'

function buildSchema(z) {
  return z.object({
    enabled: z.boolean().default(true).describe('Показывать приветственный экран'),
    greeting: z.string().default('Добро пожаловать в DeepSeek').describe('Главный приветственный текст'),
    subtitle: z.string().default('Спокойный рабочий стол. Фокус на главном.').describe('Подзаголовок'),
    hint: z.string().default('Нажмите в любом месте, чтобы продолжить').describe('Подсказка внизу'),
    badge: z.string().default('DeepSeek Harness').describe('Маленький текст-бейдж сверху'),
    showOncePerSession: z.boolean().default(true).describe('Показывать только один раз за сессию вкладки'),
    backgroundBlur: z.boolean().default(true).describe('Размытие фона в стиле glass'),
    reducedMotion: z.boolean().default(false).describe('Уменьшить анимации'),
    accent: z.union(['blue', 'graphite', 'mint']).default('blue').describe('Акцентный цвет'),
  })
}

export function apply(ctx) {
  // Settings are optional: the overlay still works with defaults when the
  // settings service/namespace registration is unavailable.
  ctx.inject(['settings'], (settingsCtx) => {
    void (async () => {
      try {
        const [{ settingsNamespace }, z] = await Promise.all([
          import('@deepseek-ai/dsh-settings'),
          import('@deepseek-ai/schemastery'),
        ])
        settingsCtx.settings.register(settingsNamespace(SETTINGS_NAMESPACE), buildSchema(z.default))
      } catch (error) {
        console.warn('[apple-whale-ui] settings namespace registration skipped:', error?.message || error)
      }
    })()
  })
}
