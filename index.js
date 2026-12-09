/**
 * Host-side face of dsh-model-list-layered.
 *
 * Everything this plugin does happens in the browser: the client facet
 * (`./client`) takes over the composer model seat so the model list can be
 * browsed provider-first. The host entry only exists so the loader has a
 * valid plugin to mount.
 */
export const name = 'model-list-layered'

export function apply() {}
