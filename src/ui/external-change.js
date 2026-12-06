export function shouldAutoReloadExternalData({
  module,
  hasUnsavedChanges,
  isSaving,
}) {
  return (
    ['linkedin-content', 'ideas'].includes(module) &&
    !hasUnsavedChanges &&
    !isSaving
  )
}

export function shouldShowExternalContentReloadTask(state) {
  return ['Cambio externo', 'Conflicto externo'].includes(state)
}
