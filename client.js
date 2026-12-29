/* dsh-model-list-layered — built by build.mjs; edit src/client instead. */
(() => {
  const STYLE_ID = 'dsh-model-list-layered/style'
  if (typeof document !== 'undefined') {
    // Idempotent on purpose: a hot re-load of this factory finds the <style> an
    // earlier run inserted and rewrites its text, instead of leaving the stale
    // sheet in place (which is how a rebuilt bundle used to render unstyled).
    let style = document.getElementById(STYLE_ID)
    if (style === null) {
      style = document.createElement('style')
      style.id = STYLE_ID
      document.head.appendChild(style)
    }
    style.textContent = "/* src/client/ModelSelect.module.css */\n.ModelSelect_root {\n  position: relative;\n  min-width: 0;\n}\n.ModelSelect_trigger {\n  anchor-name: var(--dsh-model-anchor);\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  min-width: 0;\n  max-width: 360px;\n  height: 28px;\n  padding: 0 4px 0 8px;\n  border: none;\n  border-radius: var(--dsw-radius-sm);\n  outline: none;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 13px;\n  line-height: 20px;\n  font-weight: 400;\n  cursor: pointer;\n}\n@media (hover: hover) {\n  .ModelSelect_trigger:hover:not(:disabled) {\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n}\n.ModelSelect_trigger:focus-visible:not([data-selection-focus]) {\n  box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n}\n.ModelSelect_trigger:disabled {\n  color: var(--dsw-alias-label-dimmed);\n  cursor: default;\n}\n.ModelSelect_triggerLabel {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ModelSelect_triggerEffort {\n  flex-shrink: 1000;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: var(--dsw-alias-label-caption);\n}\n.ModelSelect_triggerIcon {\n  display: var(--dsh-composer-model-icon-display, none);\n  flex: 0 0 auto;\n}\n.ModelSelect_triggerLabel,\n.ModelSelect_triggerEffort {\n  display: var(--dsh-composer-model-text-display, block);\n}\n.ModelSelect_chevron {\n  flex: 0 0 auto;\n  color: var(--dsw-alias-label-caption);\n  transition: transform 120ms ease;\n}\n.ModelSelect_chevronOpen {\n  transform: rotate(180deg);\n}\n.ModelSelect_menu {\n  box-sizing: border-box;\n  position: fixed;\n  position-anchor: var(--dsh-model-anchor);\n  top: max(12px, var(--dsh-frame-overlay-top, 12px));\n  left: 12px;\n  right: anchor(right);\n  bottom: calc(anchor(top) + 8px);\n  align-self: safe end;\n  justify-self: safe end;\n  margin: 0;\n  z-index: 1100;\n  display: flex;\n  flex-direction: column;\n  width: fit-content;\n  height: fit-content;\n  min-width: min(240px, calc(100vw - 24px));\n  max-width: min(420px, calc(100vw - 24px));\n  max-height: min(360px, calc(100dvh - 96px));\n  overflow: hidden;\n  padding: 4px;\n  border: 0;\n  --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);\n  box-shadow: var(--dsw-elevation-prominent);\n  color: var(--dsw-alias-label-primary);\n  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);\n  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);\n}\n.ModelSelect_status,\n.ModelSelect_empty {\n  padding: 8px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  line-height: 18px;\n}\n.ModelSelect_error,\n.ModelSelect_warning {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 6px;\n  margin-bottom: 3px;\n  padding: 6px 7px;\n  border-radius: var(--dsw-radius-md);\n  background: var(--dsw-alias-interactive-bg-hover-danger);\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 11px;\n  line-height: 16px;\n}\n.ModelSelect_warning {\n  background: var(--dsw-alias-bg-module-platform);\n  color: var(--dsw-alias-state-warn-label);\n}\n.ModelSelect_retry {\n  flex: 0 0 auto;\n  padding: 0;\n  border: none;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  font-weight: 600;\n  cursor: pointer;\n}\n.ModelSelect_searchRow {\n  position: relative;\n  flex-shrink: 0;\n  margin: 2px 0 3px;\n}\n.ModelSelect_searchRow .ModelSelect_search {\n  display: flex;\n  height: auto;\n  padding: 5px 7px;\n  border: 0 solid transparent;\n  border-radius: var(--dsw-radius-md);\n  background: transparent;\n}\n.ModelSelect_searchRow .ModelSelect_searchWithQuery {\n  padding-right: 34px;\n}\n.ModelSelect_searchClear {\n  position: absolute;\n  top: 50%;\n  right: 4px;\n  transform: translateY(-50%);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  border: none;\n  border-radius: 50%;\n  corner-shape: round;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n}\n.ModelSelect_searchClear:focus-visible {\n  outline: none;\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n@media (hover: hover) {\n  .ModelSelect_searchClear:hover {\n    outline: none;\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n}\n.ModelSelect_searchRow .ModelSelect_search:focus-within {\n  border-color: transparent;\n}\n.ModelSelect_searchRow .ModelSelect_search input {\n  padding: 0;\n  font-size: 12px;\n  line-height: normal;\n}\n@media (pointer: coarse) {\n  .ModelSelect_searchRow .ModelSelect_search input {\n    font-size: 16px;\n  }\n}\n.ModelSelect_searchRow .ModelSelect_search input::placeholder {\n  color: var(--dsw-alias-label-caption);\n}\n.ModelSelect_groups:not([hidden]) {\n  min-height: 0;\n  overflow-x: hidden;\n  overflow-y: auto;\n}\n.ModelSelect_option {\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  width: auto;\n  min-width: 100%;\n  min-height: 34px;\n  padding: 5px 7px;\n  border: none;\n  border-radius: var(--dsw-radius-md);\n  outline: none;\n  background: transparent;\n  color: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.ModelSelect_option:focus-visible,\n.ModelSelect_optionActive:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.ModelSelect_modelOption {\n  max-width: 100%;\n}\n@media (hover: hover) {\n  .ModelSelect_option:not(.ModelSelect_modelOption):not(.ModelSelect_providerOption.ModelSelect_selected):hover:not(:disabled) {\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n}\n.ModelSelect_option.ModelSelect_modelOption.ModelSelect_selected,\n.ModelSelect_option.ModelSelect_providerOption.ModelSelect_selected {\n  background: var(--dsw-alias-button-contrast-fill);\n  color: var(--dsw-alias-label-primary-inverted);\n}\n.ModelSelect_option:disabled {\n  color: var(--dsw-alias-label-dimmed);\n  cursor: default;\n}\n.ModelSelect_optionCopy {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  min-width: 0;\n}\n.ModelSelect_modelName {\n  overflow: hidden;\n  color: inherit;\n  font-size: 13px;\n  line-height: 18px;\n  font-weight: 400;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ModelSelect_badgedName {\n  display: inline-flex;\n  align-items: center;\n  max-width: 100%;\n  gap: 4px;\n  vertical-align: baseline;\n  white-space: nowrap;\n}\n.ModelSelect_badgedNameText {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.ModelSelect_badge {\n  flex: none;\n}\n.ModelSelect_check {\n  display: grid;\n  place-items: center;\n  flex: 0 0 14px;\n  color: var(--dsw-alias-label-primary);\n}\n.ModelSelect_option.ModelSelect_modelOption.ModelSelect_selected .ModelSelect_check,\n.ModelSelect_option.ModelSelect_providerOption.ModelSelect_selected .ModelSelect_providerMeta,\n.ModelSelect_option.ModelSelect_providerOption.ModelSelect_selected .ModelSelect_providerCount,\n.ModelSelect_option.ModelSelect_providerOption.ModelSelect_selected .ModelSelect_cellChevron {\n  color: inherit;\n}\n.ModelSelect_check svg {\n  width: 14px;\n  height: 14px;\n}\n.ModelSelect_cell {\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  width: auto;\n  min-width: 100%;\n  height: 34px;\n  padding: 0 8px;\n  border: none;\n  border-radius: var(--dsw-radius-md);\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  line-height: 20px;\n  cursor: pointer;\n  text-align: left;\n  outline: none;\n}\n.ModelSelect_cell:focus-visible {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n@media (hover: hover) {\n  .ModelSelect_cell:hover {\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n}\n.ModelSelect_cellLabel {\n  flex: 0 0 auto;\n  white-space: nowrap;\n}\n.ModelSelect_cellValue {\n  flex: 1 1 auto;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  text-align: right;\n  color: var(--dsw-alias-label-tertiary);\n}\n.ModelSelect_cellChevron {\n  flex: 0 0 auto;\n  width: 12px;\n  height: 12px;\n  color: var(--dsw-alias-menu-icon);\n}\n.ModelSelect_providerOption {\n  min-height: 34px;\n}\n.ModelSelect_providerMeta {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex: 0 0 auto;\n  color: var(--dsw-alias-label-tertiary);\n}\n.ModelSelect_providerCount {\n  min-width: 14px;\n  font-size: 12px;\n  line-height: 16px;\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-caption);\n}\n.ModelSelect_backRow {\n  color: var(--dsw-alias-label-tertiary);\n}\n.ModelSelect_menuGroup {\n  position: relative;\n}\n.ModelSelect_menuGroup + .ModelSelect_menuGroup {\n  margin-top: 3px;\n}\n.ModelSelect_menuGroupStart {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 1px;\n  height: 1px;\n  opacity: 0;\n  pointer-events: none;\n}\n.ModelSelect_menuGroupHeading {\n  position: sticky;\n  top: 0;\n  z-index: 1;\n  padding: 4px 7px 2px;\n  background: transparent;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  line-height: 16px;\n  font-weight: 500;\n}\n.ModelSelect_menuGroupHeading[data-stuck] {\n  background: var(--dsw-alias-menu-group-header-fill);\n}\nhtml:not([data-platform=darwin]) .ModelSelect_menuGroupHeading {\n  border-radius: var(--dsw-radius-md);\n}\n\n/* src/client/LayeredToggle.module.css */\n.LayeredToggle_row {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  min-height: 34px;\n  padding: 0 8px;\n  border-radius: var(--dsw-radius-md);\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  line-height: 20px;\n}\n.LayeredToggle_label {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-width: 0;\n}\n.LayeredToggle_infoButton {\n  position: relative;\n  z-index: 1;\n  flex: none;\n  width: 20px;\n  height: 20px;\n  padding: 0;\n  color: var(--dsw-alias-label-caption);\n}\n.LayeredToggle_row .LayeredToggle_toggle {\n  position: static;\n}\n.LayeredToggle_toggle::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  border-radius: var(--dsw-radius-md);\n}\n.LayeredToggle_row:has(.LayeredToggle_toggle:focus-visible) {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n@media (hover: hover) {\n  .LayeredToggle_row:has(.LayeredToggle_toggle:not(:disabled)):hover {\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n}\n\n/* src/client/VisibilitySection.module.css */\n.VisibilitySection_section {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  max-width: 680px;\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  line-height: 20px;\n}\n.VisibilitySection_intro {\n  color: var(--dsw-alias-label-secondary);\n}\n.VisibilitySection_actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.VisibilitySection_hiddenSummary {\n  margin-left: auto;\n  color: var(--dsw-alias-label-secondary);\n  white-space: nowrap;\n}\n.VisibilitySection_action {\n  flex: 0 0 auto;\n  padding: 4px 12px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-sm);\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  cursor: pointer;\n}\n.VisibilitySection_action:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.VisibilitySection_action:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 1px;\n}\n.VisibilitySection_status {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--dsw-alias-label-secondary);\n}\n.VisibilitySection_list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.VisibilitySection_provider {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.VisibilitySection_pill {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 36px;\n  padding: 4px 12px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-md);\n  background: var(--dsw-alias-bg-module-platform);\n}\n.VisibilitySection_pill:has(.VisibilitySection_pillButton:hover) {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.VisibilitySection_pillActive,\n.VisibilitySection_pill:has(.VisibilitySection_pillButton:hover).VisibilitySection_pillActive {\n  background: var(--dsw-alias-interactive-bg-active);\n  border-color: var(--dsw-alias-border-selected);\n}\n.VisibilitySection_pill:has(.VisibilitySection_pillButton:focus-visible) {\n  box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n}\n.VisibilitySection_pillButton {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  padding: 2px 0;\n  border: 0;\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.VisibilitySection_pillButton:disabled {\n  color: var(--dsw-alias-label-dimmed);\n  cursor: default;\n}\n.VisibilitySection_chevron {\n  flex: 0 0 auto;\n  color: var(--dsw-alias-label-caption);\n  transition: transform 120ms ease;\n}\n.VisibilitySection_chevronCollapsed {\n  transform: rotate(-90deg);\n}\n.VisibilitySection_providerName {\n  flex: 0 1 auto;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-weight: 500;\n}\n.VisibilitySection_providerCount {\n  flex: none;\n  margin-left: auto;\n  color: var(--dsw-alias-label-secondary);\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.VisibilitySection_checkbox {\n  flex: none;\n  accent-color: var(--dsw-alias-state-business-primary);\n  width: 16px;\n  height: 16px;\n  cursor: pointer;\n}\n.VisibilitySection_models {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 6px;\n  border-radius: var(--dsw-radius-md);\n  background: var(--dsw-alias-bg-module-platform);\n  --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);\n  box-shadow: var(--dsw-elevation-prominent);\n  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);\n  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);\n}\n.VisibilitySection_models[hidden] {\n  display: none;\n}\n.VisibilitySection_modelRow {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 28px;\n  padding: 2px 8px;\n  border-radius: var(--dsw-radius-sm);\n  cursor: pointer;\n}\n@media (hover: hover) {\n  .VisibilitySection_modelRow:hover {\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n}\n.VisibilitySection_modelName {\n  color: var(--dsw-alias-label-secondary);\n}\n"
  }
  window.__ModuleLoader__.load({
    id: "dsh-model-list-layered",
    factory: (require) => {
      var module = { exports: {} }
      var exports = module.exports
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.ts
var index_exports = {};
__export(index_exports, {
  ModelDirectory: () => ModelDirectory,
  ModelDirectoryResolver: () => ModelDirectoryResolver,
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// src/client/primitives.ts
function loadPrimitives() {
  const req = require;
  try {
    const client = req("@deepseek-ai/dsh-client-ui-primitives/client");
    if (client !== void 0 && client !== null && typeof client === "object" && client.IconDataOutlineRegular !== void 0) {
      return client;
    }
  } catch {
  }
  return req("@deepseek-ai/dsh-client-ui-primitives");
}
var primitives = loadPrimitives();
var {
  Button,
  IconCheckOutlineRegular,
  IconChevronDownOutlineRegular,
  IconChevronLeftOutlineRegular,
  IconChevronRightOutlineRegular,
  IconCloseFillRegular,
  IconDataOutlineRegular,
  IconInfoOutlineRegular,
  IconWarningOutlineRegular,
  Input,
  MenuSurface,
  StateDot,
  Switch,
  Tag,
  Toast,
  Tooltip
} = primitives;

// src/client/index.ts
var import_react7 = require("react");

// src/client/service.ts
var import_cordis = require("@deepseek-ai/cordis");

// src/client/weak-map-with-values.ts
var WeakMapWithValues = class {
  keys = /* @__PURE__ */ new WeakMap();
  valueSet = /* @__PURE__ */ new Set();
  /** Live strongly retained values in insertion order. */
  values = this.valueSet;
  /** Read the value associated with a key. */
  get(key) {
    return this.keys.get(key);
  }
  /** Test whether a key has an association. */
  has(key) {
    return this.keys.has(key);
  }
  /** Associate one key with one caller-unique value. */
  set(key, value) {
    if (this.keys.has(key)) {
      const previous = this.keys.get(key);
      if (previous === value) return this;
      this.valueSet.delete(previous);
    }
    this.keys.set(key, value);
    this.valueSet.add(value);
    return this;
  }
  /** Remove one association and its strongly retained value. */
  delete(key) {
    if (!this.keys.has(key)) return false;
    const value = this.keys.get(key);
    const deleted = this.keys.delete(key);
    this.valueSet.delete(value);
    return deleted;
  }
  /** Remove every association and strongly retained value. */
  clear() {
    this.keys = /* @__PURE__ */ new WeakMap();
    this.valueSet.clear();
  }
};

// src/client/catalog.ts
var import_dsh_client_store = require("@deepseek-ai/dsh-client-store");

// src/client/compat.ts
function optionalService(ctx, ...names) {
  const host = ctx;
  if (typeof host.get !== "function") return void 0;
  for (const name of names) {
    try {
      const value = host.get(name, false);
      if (value !== void 0 && value !== null) return value;
    } catch {
    }
  }
  return void 0;
}
function remoteModels(ctx) {
  const models = optionalService(ctx, "remote.models", "remote:models");
  return typeof models?.catalog === "function" ? models : void 0;
}

// src/client/catalog.ts
var ModelCatalogDirectory = class {
  /**
   * @param ctx - the providing plugin's context, whose `remote.models`
   * (0.3+) or `remote.session` (0.2.x) namespace carries the Host-generation catalog.
   */
  constructor(ctx) {
    this.ctx = ctx;
  }
  ctx;
  /** Current shared catalog value and load lifecycle. */
  store = (0, import_dsh_client_store.createSnapshotStore)({
    value: null,
    status: "idle",
    error: null
  });
  reasoning = /* @__PURE__ */ new Map();
  /**
   * Read the last advertised reasoning metadata, including unavailable models.
   * @param selection - provider and model whose effort is displayed.
   * @returns reasoning metadata observed during this Host generation.
   */
  reasoningFor(selection) {
    return this.reasoning.get(JSON.stringify([selection.provider, selection.model]));
  }
  generation = 0;
  inflight;
  /** Readers follow the latest request even if an invalidation supersedes their own. */
  pending;
  /**
   * Return the current generation's catalog, sharing its one in-flight load.
   * @returns the loaded global catalog.
   */
  load() {
    const state = this.store.getSnapshot();
    if (state.status === "ready" && state.value !== null) return Promise.resolve(state.value);
    if (this.inflight !== void 0) return this.inflight;
    const generation = this.generation;
    const models = remoteModels(this.ctx);
    const request = models !== void 0 ? models.catalog() : this.ctx.remote.session.modelCatalog();
    const operation = request.then((response) => {
      if (!response.ok) {
        throw new Error(`${response.error.code}: ${response.error.message}`);
      }
      if (generation === this.generation) {
        for (const group of response.value.groups) {
          for (const model of group.models) {
            this.reasoning.set(JSON.stringify([group.id, model.id]), model.reasoning);
          }
        }
        this.store.set({ value: response.value, status: "ready", error: null });
      }
      return response.value;
    }).catch((error) => {
      if (generation === this.generation) {
        this.store.update((draft) => {
          draft.status = "error";
          draft.error = error instanceof Error ? error.message : String(error);
        });
      }
      throw error;
    }).finally(() => {
      if (generation !== this.generation || this.inflight !== operation) return;
      this.inflight = void 0;
      this.pending?.resolve(this.store.getSnapshot());
      this.pending = void 0;
    });
    this.inflight = operation;
    if (this.pending === void 0) {
      let resolve;
      const promise = new Promise((done) => {
        resolve = done;
      });
      this.pending = { promise, resolve };
    }
    this.store.update((draft) => {
      draft.status = "loading";
      draft.error = null;
    });
    return operation;
  }
  /**
   * Join the current read without retrying a failed catalog or invalidating a ready one.
   * @returns The latest settled snapshot, including any discovery error.
   */
  read() {
    if (this.store.getSnapshot().status === "idle") {
      void this.load().catch(() => {
      });
    }
    return this.pending?.promise ?? Promise.resolve(this.store.getSnapshot());
  }
  /**
   * Invalidate the loaded catalog; the next explicit menu read reloads it.
   * @param clear - whether values from the previous Host generation must be hidden.
   */
  invalidate(clear = false) {
    this.generation += 1;
    this.inflight = void 0;
    const value = clear ? null : this.store.getSnapshot().value;
    this.store.set({ value, status: "idle", error: null });
  }
  /**
   * Invalidate and reload the catalog after a Host-side model input changes.
   * @returns Settlement after the latest read publishes its catalog or error.
   */
  async refresh() {
    this.invalidate();
    await this.read();
  }
  /** Clear Host-specific values and load the replacement Host generation. */
  resetGeneration() {
    this.reasoning.clear();
    this.invalidate(true);
    void this.read();
  }
};

// src/client/provider-order.ts
function orderModelProviders(groups) {
  return groups.toSorted((left, right) => (left.id === "deepseek-account" ? 0 : left.id === "deepseek-official" ? 1 : 2) - (right.id === "deepseek-account" ? 0 : right.id === "deepseek-official" ? 1 : 2));
}
function pickerGroups(groups, accountName) {
  return orderModelProviders(groups).map((group) => group.id === "deepseek-account" ? { ...group, name: accountName } : group);
}

// src/client/directory.ts
var import_dsh_client_store2 = require("@deepseek-ai/dsh-client-store");
function modelSelectable(address) {
  return address === void 0 || address.mode === "continuable";
}
var ModelDirectory = class {
  /**
   * @param selectModel - submit a choice through the owning Remote service.
   * @param sessionId - the owning session.
   * @param available - whether this session may use Agent-bound model RPCs.
   * @param catalog - Host-generation catalog shared by every Session.
   * @param projected - durable model selection projected from Session history.
   * @param isBlank - whether this Session has no first message yet.
   * @param track - desktop-only callback after a successful user selection.
   */
  constructor(selectModel, sessionId, available, catalog, projected, isBlank, track) {
    this.selectModel = selectModel;
    this.sessionId = sessionId;
    this.available = available;
    this.catalog = catalog;
    this.projected = projected;
    this.isBlank = isBlank;
    this.track = track;
    this.unsubscribeCatalog = catalog.store.subscribe(() => {
      this.syncInputs();
    });
    this.unsubscribeSelection = projected.subscribe(() => {
      this.syncInputs();
    });
    this.syncInputs();
  }
  selectModel;
  sessionId;
  available;
  catalog;
  projected;
  isBlank;
  track;
  /** The shared snapshot both entries render from (uSES-safe store). */
  store = (0, import_dsh_client_store2.createSnapshotStore)({
    current: null,
    routable: null,
    groups: [],
    failures: [],
    status: "idle",
    pending: null,
    error: null
  });
  /** Latest selection operation wins; an older response never overwrites a newer one. */
  generation = 0;
  disposed = false;
  unsubscribeCatalog;
  unsubscribeSelection;
  /**
   * Ensure the Host generation's shared available catalog is loaded.
   * @returns the fresh directory value.
   */
  async load() {
    this.assertAvailable();
    await this.catalog.load();
    this.syncInputs();
    return this.store.getSnapshot();
  }
  /**
   * Select the complete provider/model/reasoning selection. The durable
   * projection frame updates the shared current; failures surface on the store
   * and return with the operation so each entry can present its own failure.
   * @param selection - provider, provider-owned model id, and optional adapter-owned effort.
   * @returns the selection outcome, including the original Remote failure.
   */
  async select(selection) {
    this.assertAvailable();
    const previous = this.store.getSnapshot().current;
    const previousEffort = previous?.reasoningEffort ?? (previous === null ? void 0 : this.catalog.reasoningFor(previous)?.defaultEffort);
    const nextEffort = selection.reasoningEffort ?? this.catalog.reasoningFor(selection)?.defaultEffort;
    const generation = ++this.generation;
    this.store.update((s) => {
      s.status = "selecting";
      s.pending = selection;
      s.error = null;
    });
    const result = await this.selectModel(selection);
    if (this.disposed || generation !== this.generation) {
      return result.ok ? { ok: true, value: void 0 } : result;
    }
    if (!result.ok) {
      this.store.update((s) => {
        s.status = "error";
        s.pending = null;
        s.error = `${result.error.code}: ${result.error.message}`;
      });
      return result;
    }
    if (previous !== null) {
      const from = `${previous.provider}/${previous.model}`;
      const to = `${selection.provider}/${selection.model}`;
      if (from !== to) this.track?.("model_switch", { ...this.isBlank() ? {} : { session_id: this.sessionId }, switch_from: from, switch_to: to });
      if (from === to && previousEffort !== nextEffort) this.track?.("thinking_level_switch", {
        ...this.isBlank() ? {} : { session_id: this.sessionId },
        model_name: to,
        switch_from: previousEffort ?? "default",
        switch_to: nextEffort ?? "default"
      });
    }
    this.store.update((s) => {
      s.status = "ready";
      s.pending = null;
      s.error = null;
    });
    this.syncInputs();
    return { ok: true, value: void 0 };
  }
  /**
   * Invalidate an in-flight selection response from the previous Host generation.
   */
  resetConnected() {
    if (this.disposed) return;
    ++this.generation;
    this.store.update((state) => {
      if (state.status === "selecting") state.status = "idle";
      state.pending = null;
      state.error = null;
    });
    this.syncInputs();
  }
  /** Scope teardown: late settlements lose write access to the store. */
  dispose() {
    this.disposed = true;
    this.unsubscribeSelection();
    this.unsubscribeCatalog();
  }
  assertAvailable() {
    if (!this.available()) {
      throw new Error("model selection is unavailable for addressed subagent sessions");
    }
  }
  syncInputs() {
    if (this.disposed) return;
    const catalog = this.catalog.store.getSnapshot();
    const projected = modelSelectionProjection(this.projected.getSnapshot());
    const intended = projected?.next ?? catalog.value?.default;
    const reasoning = intended === void 0 ? void 0 : this.catalog.reasoningFor(intended);
    const effort = intended?.reasoningEffort ?? reasoning?.defaultEffort;
    const retainedEffort = effort === void 0 ? void 0 : reasoning?.efforts.find((level) => level.id === effort)?.name ?? effort;
    if (catalog.status !== "ready" || catalog.value === null || projected === void 0) {
      this.store.set({
        current: catalog.value === null ? null : this.store.getSnapshot().current,
        ...retainedEffort === void 0 ? {} : { retainedEffort },
        routable: null,
        groups: catalog.value?.groups ?? [],
        failures: catalog.value?.failures ?? [],
        status: catalog.status === "error" ? "error" : "loading",
        pending: this.store.getSnapshot().pending,
        error: catalog.error
      });
      return;
    }
    const selection = projected.next ?? catalog.value.default;
    const routable = catalog.value.groups.some((group) => group.id === selection.provider && group.models.some((model) => model.id === selection.model));
    this.store.set({
      current: selection,
      ...retainedEffort === void 0 ? {} : { retainedEffort },
      routable,
      groups: catalog.value.groups,
      failures: catalog.value.failures,
      status: this.store.getSnapshot().status === "selecting" ? "selecting" : "ready",
      pending: this.store.getSnapshot().pending,
      error: null
    });
  }
};
function modelSelectionProjection(value) {
  return value === void 0 ? void 0 : value;
}

// src/client/service.ts
var ModelDirectoryResolver = class extends import_cordis.Service {
  static inject = ["locale", "sessions", "remote", "remote.session"];
  live = { directories: new WeakMapWithValues() };
  catalog;
  /**
   * The shared Host-generation catalog. Exposed read-only so the settings page
   * can enumerate every provider/model for the visibility switches without
   * owning a second catalog or depending on a session being open.
   */
  get catalogDirectory() {
    return this.catalog;
  }
  /**
   * @param ctx - owning root context (the service registers itself as `models`).
   */
  constructor(ctx) {
    super(ctx, "modelDirectories");
    this.catalog = new ModelCatalogDirectory(ctx);
    void this.catalog.load().catch(() => {
    });
    ctx.on("connection/reset", () => {
      this.catalog.resetGeneration();
      for (const directory of this.live.directories.values) directory.resetConnected();
    });
    ctx.remote.$on("auxiliary-model/changed", () => {
      this.catalog.refresh();
    });
    ctx.remote.$on("llm/adapters-updated", () => {
      this.catalog.refresh();
    });
    ctx.remote.$on("llm/models-updated", () => {
      this.catalog.refresh();
    });
    ctx.remote.$on("settings/document-updated", () => {
      this.catalog.refresh();
    });
    ctx.remote.$on("credentials/record-updated", () => {
      this.catalog.refresh();
    });
    ctx.remote.$on("credentials/reference-updated", () => {
      this.catalog.refresh();
    });
  }
  /**
   * Present the same provider ordering and account label in the settings page
   * and conversation controls (DSH 0.4's shared picker contract).
   * @param groups - the catalog snapshot being rendered.
   * @returns localized provider groups in display order.
   */
  pickerGroups(groups) {
    return pickerGroups(groups, this.ctx.locale.bind("model")("provider.account"));
  }
  /** Shared provider catalog snapshot, independent of the current Session. */
  get catalogState() {
    return this.catalog.store;
  }
  /**
   * Read the shared catalog without starting another discovery request.
   * @returns the current result or error after any in-flight refresh settles.
   */
  readCatalog() {
    return this.catalog.read();
  }
  /**
   * Retry discovery for model selectors and settings pages.
   * @returns settlement once the catalog holds the latest result or failure.
   */
  refreshCatalog() {
    return this.catalog.refresh();
  }
  /**
   * Version-aware model-selection gate. 0.3.0 (detected by `remote.models`)
   * additionally allows continuable subagents; 0.2.2 keeps only ordinary
   * sessions, so an addressed child is still excluded on the old host.
   * @param sessionId - the session to check.
   * @returns whether the /model popup and composer seat may be shown.
   */
  isSelectable(sessionId) {
    const remote = this.ctx.remote;
    const address = remote.models === void 0 ? void 0 : this.ctx.sessions.subagentAddress(sessionId);
    return modelSelectable(address);
  }
  /**
   * Resolve the per-session shared directory (lazy; the scope disposer
   * removes and disposes it). Unknown sessions fail loud.
   * @param sessionId - the owning session.
   * @returns the resident directory both entries share.
   */
  directoryFor(sessionId) {
    const { live } = this;
    const sessions = this.ctx.sessions;
    const actx = sessions.scope(sessionId);
    if (actx === void 0) throw new Error(`ui-model-selection: session "${String(sessionId)}" resolved no scope`);
    const binding = sessions.binding(sessionId);
    if (binding === void 0) throw new Error(`ui-model-selection: session "${String(sessionId)}" resolved no binding`);
    const existing = live.directories.get(binding);
    if (existing !== void 0) return existing;
    const remote = this.ctx.remote;
    const selectModel = (selection) => {
      const address = sessions.subagentAddress(sessionId);
      if (address !== void 0 && remote.subagents?.selectModelByUser !== void 0) {
        return remote.subagents.selectModelByUser({ childSessionId: sessionId, ...selection });
      }
      const sessionRemote = this.ctx.remote.session;
      if (sessionRemote.selectModel !== void 0) {
        return sessionRemote.selectModel({ sessionId, ...selection });
      }
      return this.ctx.sessions.selectModel({ sessionId, ...selection });
    };
    const directory = new ModelDirectory(
      selectModel,
      sessionId,
      () => this.isSelectable(sessionId),
      this.catalog,
      binding.session.projections.faceOf("modelSelection"),
      () => binding.session.getSnapshot().blank,
      (name, attributes) => this.ctx.get("productAnalytics")?.track(name, attributes)
    );
    live.directories.set(binding, directory);
    actx.effect(() => () => {
      directory.dispose();
      live.directories.delete(binding);
    }, "ui-model-selection: session directory");
    return directory;
  }
};

// src/client/ModelSelect.tsx
var import_react4 = require("react");
var import_react_dom = require("react-dom");

// src/client/prim-compat.ts
var import_react = require("react");

// src/client/ModelSelect.module.css
var ModelSelect_default = {
  root: "ModelSelect_root",
  trigger: "ModelSelect_trigger",
  triggerLabel: "ModelSelect_triggerLabel",
  triggerEffort: "ModelSelect_triggerEffort",
  triggerIcon: "ModelSelect_triggerIcon",
  chevron: "ModelSelect_chevron",
  chevronOpen: "ModelSelect_chevronOpen",
  menu: "ModelSelect_menu",
  status: "ModelSelect_status",
  empty: "ModelSelect_empty",
  error: "ModelSelect_error",
  warning: "ModelSelect_warning",
  retry: "ModelSelect_retry",
  searchRow: "ModelSelect_searchRow",
  search: "ModelSelect_search",
  searchWithQuery: "ModelSelect_searchWithQuery",
  searchClear: "ModelSelect_searchClear",
  groups: "ModelSelect_groups",
  option: "ModelSelect_option",
  optionActive: "ModelSelect_optionActive",
  modelOption: "ModelSelect_modelOption",
  providerOption: "ModelSelect_providerOption",
  selected: "ModelSelect_selected",
  optionCopy: "ModelSelect_optionCopy",
  modelName: "ModelSelect_modelName",
  badgedName: "ModelSelect_badgedName",
  badgedNameText: "ModelSelect_badgedNameText",
  badge: "ModelSelect_badge",
  check: "ModelSelect_check",
  providerMeta: "ModelSelect_providerMeta",
  providerCount: "ModelSelect_providerCount",
  cellChevron: "ModelSelect_cellChevron",
  cell: "ModelSelect_cell",
  cellLabel: "ModelSelect_cellLabel",
  cellValue: "ModelSelect_cellValue",
  backRow: "ModelSelect_backRow",
  menuGroup: "ModelSelect_menuGroup",
  menuGroupStart: "ModelSelect_menuGroupStart",
  menuGroupHeading: "ModelSelect_menuGroupHeading"
};

// src/client/prim-compat.ts
var mobileDevice;
function fallbackIsMobileDevice() {
  if (mobileDevice !== void 0) return mobileDevice;
  const { userAgent, platform, maxTouchPoints } = navigator;
  mobileDevice = /Android|iPhone|iPad|iPod/i.test(userAgent) || platform === "MacIntel" && maxTouchPoints > 1;
  return mobileDevice;
}
var isMobileDevice = primitives.isMobileDevice ?? fallbackIsMobileDevice;
function FallbackMenuGroup({ label, children }) {
  const headingId = (0, import_react.useId)();
  return (0, import_react.createElement)(
    "section",
    {
      role: "group",
      "aria-labelledby": headingId,
      "data-menu-group": "",
      className: ModelSelect_default.menuGroup
    },
    (0, import_react.createElement)("span", {
      "aria-hidden": "true",
      "data-menu-group-start": "",
      className: ModelSelect_default.menuGroupStart
    }),
    (0, import_react.createElement)("div", {
      id: headingId,
      "data-menu-group-heading": "",
      className: ModelSelect_default.menuGroupHeading
    }, label),
    children
  );
}
var MenuGroup = primitives.MenuGroup ?? FallbackMenuGroup;
function fallbackObserveStickyMenuGroups(viewport) {
  const groups = Array.from(viewport.querySelectorAll(":scope > [data-menu-group]")).flatMap((section) => {
    const heading = section.querySelector(":scope > [data-menu-group-heading]");
    const start = section.querySelector(":scope > [data-menu-group-start]");
    return heading === null || start === null ? [] : [{
      section,
      heading,
      start,
      atTop: false,
      above: false,
      topTime: -Infinity,
      aboveTime: -Infinity
    }];
  });
  if (groups.length === 0 || typeof IntersectionObserver === "undefined" || typeof ResizeObserver === "undefined") {
    return () => {
    };
  }
  const sections = new Map(groups.map((group) => [group.section, group]));
  const starts = new Map(groups.map((group) => [group.start, group]));
  let disposed = false;
  let stripObserver;
  let viewportHeight;
  const render = (group) => {
    const stuck = group.atTop && group.above;
    if (group.heading.hasAttribute("data-stuck") !== stuck) group.heading.toggleAttribute("data-stuck", stuck);
  };
  const startObserver = new IntersectionObserver((entries) => {
    if (disposed) return;
    for (const entry of entries) {
      const group = starts.get(entry.target);
      if (!group || entry.rootBounds === null || entry.time < group.aboveTime) continue;
      group.above = entry.boundingClientRect.top < entry.rootBounds.top;
      group.aboveTime = entry.time;
      render(group);
    }
  }, { root: viewport, threshold: [0, 1] });
  for (const { start } of groups) startObserver.observe(start);
  const sizeObserver = new ResizeObserver((entries) => {
    if (disposed) return;
    for (const entry of entries) {
      if (entry.target !== viewport || entry.contentRect.height === viewportHeight) continue;
      viewportHeight = entry.contentRect.height;
      stripObserver?.disconnect();
      const observer = new IntersectionObserver((intersections) => {
        if (disposed || stripObserver !== observer) return;
        for (const intersection of intersections) {
          const group = sections.get(intersection.target);
          if (!group || intersection.rootBounds === null) continue;
          const top = intersection.rootBounds.top;
          if (intersection.time >= group.topTime) {
            group.atTop = intersection.isIntersecting && intersection.boundingClientRect.bottom > top;
            group.topTime = intersection.time;
          }
          if (intersection.time >= group.aboveTime) {
            group.above = intersection.boundingClientRect.top < top;
            group.aboveTime = intersection.time;
          }
          render(group);
        }
      }, {
        root: viewport,
        rootMargin: `0px 0px ${Math.min(1, viewportHeight) - viewportHeight}px 0px`,
        threshold: 0
      });
      stripObserver = observer;
      for (const { section } of groups) observer.observe(section);
    }
  });
  sizeObserver.observe(viewport);
  return () => {
    if (disposed) return;
    disposed = true;
    startObserver.disconnect();
    stripObserver?.disconnect();
    sizeObserver.disconnect();
    for (const { heading } of groups) if (heading.hasAttribute("data-stuck")) heading.removeAttribute("data-stuck");
  };
}
var observeStickyMenuGroups = primitives.observeStickyMenuGroups ?? fallbackObserveStickyMenuGroups;
function boundaryBonus(name, index) {
  return index === 0 || name.charAt(index - 1) === "-" || name.charAt(index - 1) === "_" ? 8 : 0;
}
function alignmentScore(name, query) {
  if (query.length > name.length) return void 0;
  const noMatch = Number.NEGATIVE_INFINITY;
  let previous = Array(name.length).fill(noMatch);
  for (let index = 0; index < name.length; index++) {
    if (name.charAt(index) === query.charAt(0)) previous[index] = 1 + boundaryBonus(name, index) - index;
  }
  for (let queryIndex = 1; queryIndex < query.length; queryIndex++) {
    const current = Array(name.length).fill(noMatch);
    let left = noMatch;
    let leftLeft = noMatch;
    let bestGapped = noMatch;
    for (const [index, prior] of previous.entries()) {
      if (leftLeft !== noMatch) bestGapped = Math.max(bestGapped, leftLeft + index - 2);
      if (name.charAt(index) === query.charAt(queryIndex)) {
        const bonus = 1 + boundaryBonus(name, index);
        let score = noMatch;
        if (left !== noMatch) score = left + bonus + 4;
        if (bestGapped !== noMatch) score = Math.max(score, bestGapped + bonus + 1 - index);
        current[index] = score;
      }
      leftLeft = left;
      left = prior;
    }
    previous = current;
  }
  let best = noMatch;
  for (const score of previous) best = Math.max(best, score);
  return best === noMatch ? void 0 : best;
}
function fallbackRankByName(items, rawQuery) {
  const query = rawQuery.toLowerCase();
  if (query === "") return items;
  const ranked = [];
  items.forEach((item, index) => {
    const keys = item.label === void 0 ? [item.name] : [item.name, item.label];
    let prefix = false;
    let score;
    for (const key of keys) {
      const lower = key.toLowerCase();
      const keyScore = alignmentScore(lower, query);
      if (keyScore === void 0) continue;
      prefix ||= lower.startsWith(query);
      score = score === void 0 ? keyScore : Math.max(score, keyScore);
    }
    if (score !== void 0) ranked.push({ item, index, prefix, score });
  });
  ranked.sort((left, right) => Number(right.prefix) - Number(left.prefix) || right.score - left.score || left.index - right.index);
  return ranked.map((match) => match.item);
}
var rankByName = primitives.rankByName ?? fallbackRankByName;

// src/client/clsx.ts
function append(out, value) {
  if (value === null || value === void 0 || value === false || value === "") return;
  if (typeof value === "string" || typeof value === "number") {
    out.push(String(value));
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) append(out, item);
    return;
  }
  for (const [key, on] of Object.entries(value)) if (on) out.push(key);
}
function clsx(...values) {
  const out = [];
  for (const value of values) append(out, value);
  return out.join(" ");
}

// src/client/layered.ts
var import_react2 = require("react");
var STORAGE_KEY = "dsh.model-list-layered.enabled";
var listeners = /* @__PURE__ */ new Set();
function read() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw === null ? true : raw !== "0";
  } catch {
    return true;
  }
}
var enabled = read();
var layeredPreference = {
  getSnapshot: () => enabled,
  subscribe: (listener) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  set: (next) => {
    if (next === enabled) return;
    enabled = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
    } catch {
    }
    for (const listener of [...listeners]) listener();
  }
};
function useLayered() {
  return (0, import_react2.useSyncExternalStore)(layeredPreference.subscribe, layeredPreference.getSnapshot);
}

// src/client/visibility.ts
var import_react3 = require("react");
var STORAGE_KEY2 = "dsh.model-list-layered.visibility";
var EMPTY = { providers: {}, models: {} };
function read2() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY2);
    if (raw === null) return EMPTY;
    const parsed = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return EMPTY;
    const value = parsed;
    return {
      providers: isFlagMap(value.providers) ? value.providers : {},
      models: isFlagMap(value.models) ? value.models : {}
    };
  } catch {
    return EMPTY;
  }
}
function isFlagMap(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  return Object.values(value).every((entry) => typeof entry === "boolean");
}
function modelKey(provider, model) {
  return `${provider}/${model}`;
}
var visibilityStore = {
  getSnapshot() {
    return snapshot;
  },
  subscribe(listener) {
    listeners2.add(listener);
    return () => {
      listeners2.delete(listener);
    };
  },
  /** Whether a single model is currently visible. */
  isModelVisible(provider, model) {
    return snapshot.models[modelKey(provider, model)] !== false;
  },
  /** Whether at least one model in the provider is visible. */
  isProviderVisible(provider, models) {
    return models.some((model) => snapshot.models[modelKey(provider, model.id)] !== false);
  },
  /** Whether every model in the provider is visible. */
  isProviderFullyVisible(provider, models) {
    return models.every((model) => snapshot.models[modelKey(provider, model.id)] !== false);
  },
  /** Show/hide one model. */
  setModel(provider, model, visible) {
    publish({
      providers: snapshot.providers,
      models: { ...snapshot.models, [modelKey(provider, model)]: visible }
    });
  },
  /** Show/hide every model under one provider. */
  setProvider(provider, models, visible) {
    const next = { ...snapshot.models };
    for (const model of models) next[modelKey(provider, model.id)] = visible;
    publish({ providers: { ...snapshot.providers, [provider]: visible }, models: next });
  },
  /** Show/hide every model in the catalog. */
  setAll(groups, visible) {
    const providers = {};
    const models = {};
    for (const group of groups) {
      providers[group.id] = visible;
      for (const model of group.models) models[modelKey(group.id, model.id)] = visible;
    }
    publish({ providers, models });
  }
};
var snapshot = read2();
var listeners2 = /* @__PURE__ */ new Set();
function publish(next) {
  snapshot = next;
  try {
    window.localStorage.setItem(STORAGE_KEY2, JSON.stringify(next));
  } catch {
  }
  for (const listener of [...listeners2]) listener();
}
function useVisibility() {
  return (0, import_react3.useSyncExternalStore)(visibilityStore.subscribe, visibilityStore.getSnapshot);
}
function filterVisibleGroups(groups) {
  return groups.filter((group) => visibilityStore.isProviderVisible(group.id, group.models)).map((group) => ({ ...group, models: group.models.filter((model) => visibilityStore.isModelVisible(group.id, model.id)) }));
}

// src/client/ModelSelect.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var OFF_HIDDEN_PROVIDERS = /* @__PURE__ */ new Set(["deepseek-account", "deepseek-official"]);
function ModelSelect({ locked, directory, load, select, resolveText, t, renderSlot, useDocumentPortal }) {
  const state = (0, import_react4.useSyncExternalStore)(
    (fn) => directory.subscribe(fn),
    () => directory.getSnapshot()
  );
  const HostPortal = typeof useDocumentPortal === "function" ? useDocumentPortal() : void 0;
  const [open, setOpen] = (0, import_react4.useState)(false);
  const [pane, setPane] = (0, import_react4.useState)("root");
  const [providerId, setProviderId] = (0, import_react4.useState)(null);
  const layered = useLayered();
  const visibility = useVisibility();
  const [query, setQuery] = (0, import_react4.useState)("");
  const [highlightedIndex, setHighlightedIndex] = (0, import_react4.useState)(null);
  const [selectionFocus, setSelectionFocus] = (0, import_react4.useState)(false);
  const lastActionRef = (0, import_react4.useRef)("load");
  const [toast, setToast] = (0, import_react4.useState)(null);
  const toastSeq = (0, import_react4.useRef)(0);
  const rootRef = (0, import_react4.useRef)(null);
  const triggerRef = (0, import_react4.useRef)(null);
  const searchRef = (0, import_react4.useRef)(null);
  const menuRef = (0, import_react4.useRef)(null);
  const groupsRef = (0, import_react4.useRef)(null);
  const itemRefs = (0, import_react4.useRef)([]);
  const id = (0, import_react4.useId)();
  const anchorStyle = {
    "--dsh-model-anchor": `--dsh-model-${id.replaceAll(":", "")}`
  };
  const accountProviderName = t("provider.account");
  const allGroups = (0, import_react4.useMemo)(() => orderModelProviders(state.groups).map((group) => ({
    ...group,
    provider: {
      id: group.id,
      name: group.id === "deepseek-account" ? accountProviderName : group.name
    }
  })), [state.groups, accountProviderName]);
  const groups = (0, import_react4.useMemo)(() => filterVisibleGroups(allGroups), [allGroups, visibility]);
  const visibleModelCount = (0, import_react4.useMemo)(() => groups.reduce((total, group) => total + group.models.length, 0), [groups]);
  const choices = (0, import_react4.useMemo)(() => allGroups.flatMap((group) => group.models.map((model) => ({
    group,
    model,
    selection: {
      provider: group.id,
      model: model.id,
      ...model.reasoning?.defaultEffort === void 0 ? {} : { reasoningEffort: model.reasoning.defaultEffort }
    }
  }))), [allGroups]);
  const scopeGroups = (0, import_react4.useMemo)(
    () => layered && providerId !== null ? groups.filter((group) => group.id === providerId) : groups,
    [groups, layered, providerId]
  );
  const showSearch = (layered && providerId !== null ? scopeGroups[0]?.models.length ?? 0 : visibleModelCount) > 4;
  const filteredGroups = (0, import_react4.useMemo)(() => scopeGroups.map((group) => ({
    ...group,
    models: rankByName(group.models, showSearch ? query.trim() : "")
  })).filter((group) => group.models.length > 0), [scopeGroups, query, showSearch]);
  const visibleModels = (0, import_react4.useMemo)(() => filteredGroups.flatMap((group) => group.models.map((model) => ({
    provider: group.id,
    model: model.id
  }))), [filteredGroups]);
  const currentVisibleIndex = visibleModels.findIndex((model) => model.provider === state.current?.provider && model.model === state.current.model);
  const activeModelIndex = Math.min(highlightedIndex ?? Math.max(0, currentVisibleIndex), visibleModels.length - 1);
  const selectedIndex = state.current === null ? -1 : choices.findIndex((c) => c.selection.provider === state.current?.provider && c.selection.model === state.current.model);
  const currentChoice = choices[selectedIndex];
  const reasoning = currentChoice?.model.reasoning;
  const effectiveEffort = state.current?.reasoningEffort ?? reasoning?.defaultEffort;
  const effortLabel = currentChoice === void 0 ? void 0 : reasoning === void 0 ? state.retainedEffort : effectiveEffort === void 0 ? t("effort.providerDefault") : reasoning.efforts.find((level) => level.id === effectiveEffort)?.name ?? effectiveEffort;
  const hidesOff = currentChoice !== void 0 && OFF_HIDDEN_PROVIDERS.has(currentChoice.selection.provider);
  const effortChoices = (0, import_react4.useMemo)(() => {
    if (reasoning === void 0) return [];
    const offered = hidesOff ? reasoning.efforts.filter((effort) => effort.id !== "off" || effort.id === reasoning.defaultEffort) : reasoning.efforts;
    return [
      ...reasoning.defaultEffort === void 0 ? [{ key: "provider-default", effort: void 0, label: t("effort.providerDefault") }] : [],
      ...offered.map((effort) => ({
        key: `effort:${effort.id}`,
        effort: effort.id,
        label: effort.name
      }))
    ];
  }, [reasoning, hidesOff, t]);
  const { pending } = state;
  const busy = pending !== null;
  const reload = () => {
    lastActionRef.current = "load";
    load();
  };
  (0, import_react4.useEffect)(() => {
    if (!open) return;
    const closeOutside = (event) => {
      if (rootRef.current?.contains(event.target) === true) return;
      if (menuRef.current?.contains(event.target) === true) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", closeOutside);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
    };
  }, [open]);
  (0, import_react4.useLayoutEffect)(() => {
    if (!showSearch) {
      setQuery("");
      setHighlightedIndex(null);
    }
  }, [showSearch]);
  const paneFocus = (0, import_react4.useRef)(null);
  const isDetail = (value) => typeof value === "object" && value.kind === "detail";
  const previousShowSearch = (0, import_react4.useRef)(showSearch);
  (0, import_react4.useEffect)(() => {
    const changedSearchMode = previousShowSearch.current !== showSearch;
    previousShowSearch.current = showSearch;
    const intent = paneFocus.current ?? (changedSearchMode && pane === "model" ? "drill" : null);
    paneFocus.current = null;
    if (!open || intent === null) return;
    if (intent === "drill") {
      if (isDetail(pane)) {
        if (menuRef.current?.contains(document.activeElement) !== true) (menuRef.current ?? triggerRef.current)?.focus();
        return;
      }
      if (pane === "model" && showSearch && !isMobileDevice()) {
        searchRef.current?.focus();
        return;
      }
      const checked = menuRef.current?.querySelector('[role="menuitemradio"][aria-checked="true"]:not([disabled])');
      const target = checked ?? itemRefs.current.find((item) => item !== null && !item.disabled);
      (target ?? triggerRef.current)?.focus();
      return;
    }
    const cell = typeof intent === "object" && intent.kind === "detail" ? Array.from(menuRef.current?.querySelectorAll("[data-model-menu-pane]") ?? []).find((button) => button.dataset.modelMenuPane === intent.pane.key) : itemRefs.current[intent === "effort" ? 1 : 0];
    (cell !== null && cell !== void 0 && !cell.disabled ? cell : triggerRef.current)?.focus();
  }, [open, pane, showSearch]);
  (0, import_react4.useEffect)(() => {
    const viewport = groupsRef.current;
    if (viewport === null) return;
    return observeStickyMenuGroups(viewport);
  }, [open, pane, filteredGroups]);
  (0, import_react4.useLayoutEffect)(() => {
    if (open && pane === "model" && activeModelIndex >= 0) {
      itemRefs.current[activeModelIndex]?.scrollIntoView({ block: "nearest" });
    }
  }, [open, pane, activeModelIndex, visibleModels]);
  const show = () => {
    setSelectionFocus(false);
    triggerRef.current?.focus();
    setQuery("");
    setHighlightedIndex(null);
    setProviderId(null);
    setPane("root");
    setOpen(true);
    reload();
  };
  const changeQuery = (next) => {
    setQuery(next);
    setHighlightedIndex(0);
  };
  const close = (restoreFocus = false) => {
    setOpen(false);
    setPane("root");
    setProviderId(null);
    if (restoreFocus) queueMicrotask(() => {
      triggerRef.current?.focus();
    });
  };
  const closeAfterSelection = () => {
    setSelectionFocus(true);
    close(true);
  };
  const drill = (next) => {
    setQuery("");
    setHighlightedIndex(null);
    paneFocus.current = "drill";
    setPane(next);
  };
  const back = (from) => {
    if (from === "model" && layered && providerId !== null) {
      paneFocus.current = "drill";
      setPane("provider");
      return;
    }
    paneFocus.current = from;
    setPane("root");
  };
  const moveFocus = (offset) => {
    const items = Array.from(menuRef.current?.querySelectorAll(
      'button[role="menuitem"]:not([disabled]), button[role="menuitemradio"]:not([disabled]), button[role="switch"]:not([disabled])'
    ) ?? []);
    if (items.length === 0) return;
    const active = items.findIndex((item) => item === document.activeElement);
    const next = active === -1 ? offset > 0 ? 0 : items.length - 1 : (active + offset + items.length) % items.length;
    items[next]?.focus();
  };
  const onRootKeyDown = (event) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Escape" && open) {
      event.preventDefault();
      if (pane !== "root") back(pane);
      else close(true);
      return;
    }
    if (!open) return;
    if (pane === "model" && showSearch && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault();
      if (!busy && visibleModels.length > 0) {
        const direction = event.key === "ArrowDown" ? 1 : -1;
        setHighlightedIndex((activeModelIndex + direction + visibleModels.length) % visibleModels.length);
        searchRef.current?.focus();
      }
      return;
    }
    if (pane === "model" && showSearch && event.target instanceof HTMLInputElement && (event.key === "Enter" || event.key === "Tab" && !event.shiftKey)) {
      if (event.key === "Tab" && visibleModels.length === 0) return;
      event.preventDefault();
      const highlighted = visibleModels[activeModelIndex];
      if (!busy && highlighted !== void 0) choose(highlighted);
      return;
    }
    if (event.key === "Tab") {
      if (event.shiftKey) {
        event.preventDefault();
        if (pane !== "root") back(pane);
        else close(true);
        return;
      }
      const focused = document.activeElement;
      const rows = Array.from(menuRef.current?.querySelectorAll(
        'button[role="menuitem"]:not([disabled]), button[role="menuitemradio"]:not([disabled]), button[role="switch"]:not([disabled])'
      ) ?? []);
      if (focused instanceof HTMLButtonElement && rows.includes(focused)) {
        event.preventDefault();
        focused.click();
        return;
      }
      if (focused !== triggerRef.current) return;
      event.preventDefault();
      if (pane === "model" && showSearch) {
        setHighlightedIndex(null);
        searchRef.current?.focus();
        return;
      }
      const checked = menuRef.current?.querySelector('[role="menuitemradio"][aria-checked="true"]:not([disabled])');
      (checked ?? rows.find((item) => !item.disabled))?.focus();
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      moveFocus(event.key === "ArrowDown" ? 1 : -1);
    }
  };
  const onBlur = (event) => {
    if (event.relatedTarget instanceof Node && (rootRef.current?.contains(event.relatedTarget) === true || menuRef.current?.contains(event.relatedTarget) === true)) return;
    close();
  };
  const settleSelection = (result) => {
    if (result === void 0) return;
    if (result.ok) {
      if (rootRef.current !== null) closeAfterSelection();
      return;
    }
    const { error } = result;
    toastSeq.current += 1;
    setToast({
      seq: toastSeq.current,
      text: error.code === "session/writer-held" ? t("error.sessionInUse") : t("error.action", { message: `${error.code}: ${error.message}` })
    });
  };
  const submit = (selection) => {
    lastActionRef.current = "select";
    setSelectionFocus(true);
    triggerRef.current?.focus();
    void select(selection).then(settleSelection);
  };
  const choose = (selection) => {
    if (state.current?.provider === selection.provider && state.current.model === selection.model) {
      closeAfterSelection();
      return;
    }
    submit(selection);
  };
  const chooseEffort = (effort) => {
    if (state.current === null) return;
    if (effectiveEffort === effort) {
      closeAfterSelection();
      return;
    }
    const selection = {
      provider: state.current.provider,
      model: state.current.model,
      ...effort === void 0 ? {} : { reasoningEffort: effort }
    };
    submit(selection);
  };
  const waiting = currentChoice === void 0 && state.status === "loading";
  const modelLabel = waiting ? t("trigger.loading") : currentChoice?.model.name ?? t("trigger.fallback");
  const triggerLabel = effortLabel === void 0 ? modelLabel : `${modelLabel} \xB7 ${effortLabel}`;
  const triggerAria = waiting ? t("trigger.loading") : currentChoice === void 0 ? t("trigger.selectAria") : effortLabel === void 0 ? t("trigger.aria", { model: modelLabel }) : t("trigger.ariaEffort", { model: modelLabel, effort: effortLabel });
  const renderModelLabel = (provider, model, placement, selected) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "data-provider-id": provider.id, "data-model-id": model.id, children: renderSlot("conversation.input.model.label", {
    provider,
    model,
    placement,
    selected
  }, {
    fallback: model.badge === void 0 ? model.name : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: ModelSelect_default.badgedName, children: [
      placement === "trigger" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: ModelSelect_default.badge, tone: model.badge.tone, children: resolveText(model.badge.text) }),
        " "
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.badgedNameText, children: model.name }),
      placement === "trigger" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: ModelSelect_default.badge, tone: model.badge.tone, children: resolveText(model.badge.text) })
      ] })
    ] })
  }) });
  let itemIndex = 0;
  let modelIndex = 0;
  const itemRef = () => {
    const at = itemIndex++;
    return (node) => {
      itemRefs.current[at] = node;
    };
  };
  const notices = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    state.status === "loading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: ModelSelect_default.status, children: t("status.loading") }),
    state.error !== null && lastActionRef.current === "load" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: ModelSelect_default.error, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("error.action", { message: state.error }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: ModelSelect_default.retry, onClick: reload, children: t("retry") })
    ] }),
    state.failures.map((failure) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: ModelSelect_default.warning, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("warning.groupLoad", { name: failure.id === "deepseek-account" ? t("provider.account") : failure.name, message: failure.message }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: ModelSelect_default.retry, onClick: reload, children: t("retry") })
    ] }, failure.id))
  ] });
  const renderMenu = (content) => HostPortal !== void 0 ? (0, import_react4.createElement)(HostPortal, null, content) : (0, import_react_dom.createPortal)(content, document.body);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      ref: rootRef,
      className: ModelSelect_default.root,
      onKeyDown: onRootKeyDown,
      onBlur,
      onMouseDown: (event) => {
        if (event.target instanceof Element && event.target.closest("button") !== null) event.preventDefault();
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            ref: triggerRef,
            type: "button",
            className: ModelSelect_default.trigger,
            style: anchorStyle,
            "aria-label": triggerAria,
            "aria-haspopup": "menu",
            "aria-expanded": open,
            "aria-controls": open ? `${id}-menu` : void 0,
            title: triggerLabel,
            "aria-busy": busy,
            "data-selection-focus": selectionFocus ? "" : void 0,
            onBlur: () => {
              setSelectionFocus(false);
            },
            disabled: locked,
            onClick: () => {
              if (open) {
                close(true);
              } else {
                show();
              }
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconDataOutlineRegular, { className: ModelSelect_default.triggerIcon, size: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.triggerLabel, children: currentChoice === void 0 ? modelLabel : renderModelLabel(currentChoice.group.provider, currentChoice.model, "trigger", true) }),
              effortLabel !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.triggerEffort, children: effortLabel }),
              busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StateDot, { state: "ongoing" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconChevronDownOutlineRegular, { className: clsx(ModelSelect_default.chevron, open && ModelSelect_default.chevronOpen) })
            ]
          }
        ),
        open && renderMenu(
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            MenuSurface,
            {
              ref: menuRef,
              id: `${id}-menu`,
              className: ModelSelect_default.menu,
              style: anchorStyle,
              role: pane === "model" || pane === "provider" || isDetail(pane) ? "group" : "menu",
              "aria-label": isDetail(pane) ? pane.pane.title : t("menu.aria"),
              "aria-busy": state.status === "loading" || busy,
              children: [
                pane === "root" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { ref: itemRef(), type: "button", role: "menuitem", className: ModelSelect_default.cell, onClick: () => {
                    drill(layered ? "provider" : "model");
                  }, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.cellLabel, children: t("menu.model") }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.cellValue, children: currentChoice === void 0 ? modelLabel : renderModelLabel(currentChoice.group.provider, currentChoice.model, "menu", true) }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconChevronRightOutlineRegular, { className: ModelSelect_default.cellChevron })
                  ] }),
                  reasoning !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { ref: itemRef(), type: "button", role: "menuitem", className: ModelSelect_default.cell, onClick: () => {
                    drill("effort");
                  }, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.cellLabel, children: t("menu.effort") }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.cellValue, children: effortLabel }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconChevronRightOutlineRegular, { className: ModelSelect_default.cellChevron })
                  ] }),
                  renderSlot("conversation.input.model.options", {
                    locked: locked || busy,
                    dismiss: () => {
                      close();
                      triggerRef.current?.focus();
                    },
                    reportFailure: (message) => {
                      setToast({ seq: ++toastSeq.current, text: message });
                    },
                    // 0.3.0 hook: lets a third-party options row open a detail pane.
                    // On 0.2.2 no row calls it, so the detail branch stays inert.
                    openPane: (pane2) => {
                      drill({ kind: "detail", pane: pane2 });
                    }
                  })
                ] }),
                pane === "provider" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
                  notices,
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "div",
                    {
                      id: `${id}-providers`,
                      className: clsx(ModelSelect_default.groups, "scrollable"),
                      role: "menu",
                      "aria-label": t("menu.provider"),
                      hidden: groups.length === 0,
                      children: groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                        "button",
                        {
                          ref: itemRef(),
                          type: "button",
                          role: "menuitem",
                          className: clsx(
                            ModelSelect_default.option,
                            ModelSelect_default.providerOption,
                            layered && state.current?.provider === group.id && ModelSelect_default.selected
                          ),
                          disabled: busy,
                          onClick: () => {
                            setProviderId(group.id);
                            drill("model");
                          },
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.optionCopy, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.modelName, children: group.provider.name }) }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: ModelSelect_default.providerMeta, children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.providerCount, children: group.models.length }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconChevronRightOutlineRegular, { className: ModelSelect_default.cellChevron })
                            ] })
                          ]
                        },
                        group.id
                      ))
                    }
                  ),
                  state.status === "ready" && groups.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: ModelSelect_default.empty, role: "status", children: t("empty.models") })
                ] }),
                pane === "model" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
                  layered && providerId !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                    "button",
                    {
                      ref: itemRef(),
                      type: "button",
                      role: "menuitem",
                      className: clsx(ModelSelect_default.cell, ModelSelect_default.backRow),
                      disabled: busy,
                      onClick: () => {
                        back("model");
                      },
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconChevronLeftOutlineRegular, { className: ModelSelect_default.cellChevron }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.cellLabel, children: t("menu.back") })
                      ]
                    }
                  ),
                  showSearch && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: ModelSelect_default.searchRow, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      Input,
                      {
                        ref: searchRef,
                        className: clsx(ModelSelect_default.search, query !== "" && ModelSelect_default.searchWithQuery),
                        type: "text",
                        role: "searchbox",
                        "aria-label": t("search.placeholder"),
                        "aria-controls": `${id}-models`,
                        "aria-activedescendant": activeModelIndex < 0 ? void 0 : `${id}-model-${activeModelIndex}`,
                        placeholder: t("search.placeholder"),
                        value: query,
                        readOnly: busy,
                        onChange: (event) => {
                          changeQuery(event.target.value);
                        }
                      }
                    ),
                    query !== "" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "button",
                      {
                        type: "button",
                        className: ModelSelect_default.searchClear,
                        "aria-label": t("search.clear"),
                        disabled: busy,
                        onClick: () => {
                          changeQuery("");
                          searchRef.current?.focus();
                        },
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconCloseFillRegular, {})
                      }
                    )
                  ] }),
                  notices,
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "div",
                    {
                      ref: groupsRef,
                      id: `${id}-models`,
                      className: clsx(ModelSelect_default.groups, "scrollable"),
                      role: "menu",
                      "aria-label": t("menu.model"),
                      hidden: filteredGroups.length === 0,
                      children: filteredGroups.map((group) => {
                        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuGroup, { label: group.provider.name, children: group.models.map((model) => {
                          const index = modelIndex++;
                          const selected = state.current?.provider === group.id && state.current.model === model.id;
                          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                            "button",
                            {
                              ref: itemRef(),
                              type: "button",
                              role: "menuitemradio",
                              "aria-checked": selected,
                              id: `${id}-model-${index}`,
                              tabIndex: showSearch ? -1 : 0,
                              onFocus: () => {
                                setHighlightedIndex(index);
                              },
                              "data-highlighted": index === activeModelIndex ? "" : void 0,
                              className: clsx(
                                ModelSelect_default.option,
                                ModelSelect_default.modelOption,
                                layered && selected && ModelSelect_default.selected,
                                index === activeModelIndex && ModelSelect_default.optionActive
                              ),
                              onMouseMove: busy || index === activeModelIndex ? void 0 : () => {
                                if (showSearch) setHighlightedIndex(index);
                                else itemRefs.current[index]?.focus();
                              },
                              title: model.name,
                              disabled: busy,
                              onClick: () => {
                                const choice = choices.find((candidate) => candidate.selection.provider === group.id && candidate.selection.model === model.id);
                                choose(choice?.selection ?? { provider: group.id, model: model.id });
                              },
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.optionCopy, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.modelName, children: renderModelLabel(group.provider, model, "option", selected) }) }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.check, children: pending?.provider === group.id && pending.model === model.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StateDot, { state: "ongoing" }) : selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconCheckOutlineRegular, {}) : null })
                              ]
                            },
                            model.id
                          );
                        }) }, group.id);
                      })
                    }
                  ),
                  state.status === "ready" && filteredGroups.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: ModelSelect_default.empty, role: "status", children: t(visibleModelCount === 0 ? "empty.models" : query !== "" ? "search.empty" : "empty.models") })
                ] }),
                pane === "effort" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
                  state.error !== null && lastActionRef.current === "load" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: ModelSelect_default.error, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("error.action", { message: state.error }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: ModelSelect_default.retry, onClick: reload, children: t("action.reload") })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: clsx(ModelSelect_default.groups, "scrollable"), children: effortChoices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: ModelSelect_default.empty, children: t("empty.efforts") }) : effortChoices.map((level) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                    "button",
                    {
                      ref: itemRef(),
                      type: "button",
                      role: "menuitemradio",
                      "aria-checked": effectiveEffort === level.effort,
                      className: clsx(ModelSelect_default.option, effectiveEffort === level.effort && ModelSelect_default.selected),
                      disabled: busy,
                      onClick: () => {
                        chooseEffort(level.effort);
                      },
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.optionCopy, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.modelName, children: level.label }) }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.check, children: pending !== null && pending.provider === state.current?.provider && pending.model === state.current.model && pending.reasoningEffort === level.effort ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StateDot, { state: "ongoing" }) : effectiveEffort === level.effort ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconCheckOutlineRegular, {}) : null })
                      ]
                    },
                    level.key
                  )) })
                ] }),
                isDetail(pane) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: clsx(ModelSelect_default.groups, "scrollable"), children: renderSlot("conversation.input.model.pane", {
                  locked: locked || busy,
                  dismiss: () => {
                    close();
                    triggerRef.current?.focus();
                  },
                  reportFailure: (message) => {
                    setToast({ seq: ++toastSeq.current, text: message });
                  }
                }, { entryKey: pane.pane.key }) })
              ]
            }
          )
        ),
        toast !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          Toast,
          {
            text: toast.text,
            icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconWarningOutlineRegular, {}),
            anchor: rootRef.current?.closest("[data-composer-card]") ?? null,
            onDone: () => {
              setToast(null);
            }
          },
          toast.seq
        )
      ]
    }
  );
}

// src/client/LayeredToggle.module.css
var LayeredToggle_default = {
  row: "LayeredToggle_row",
  label: "LayeredToggle_label",
  infoButton: "LayeredToggle_infoButton",
  toggle: "LayeredToggle_toggle"
};

// src/client/LayeredToggle.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function LayeredToggle({ locked, t }) {
  const enabled2 = useLayered();
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: LayeredToggle_default.row, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: LayeredToggle_default.label, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("options.layered.label") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Tooltip, { label: t("options.layered.description"), side: "top", delayMs: 300, maxWidth: 300, portal: true, openOnClick: true, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { variant: "ghost", size: "sm", className: LayeredToggle_default.infoButton, "aria-label": t("options.layered.info"), children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconInfoOutlineRegular, { size: 11, "aria-hidden": "true" }) }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      Switch,
      {
        className: LayeredToggle_default.toggle,
        checked: enabled2,
        disabled: locked,
        label: t("options.layered.label"),
        onChange: (next) => {
          layeredPreference.set(next);
        }
      }
    )
  ] });
}

// src/client/RowBoundary.tsx
var import_react5 = require("react");
var RowBoundary = class extends import_react5.Component {
  state = { message: void 0 };
  static getDerivedStateFromError(error) {
    return { message: error instanceof Error ? error.message : String(error) };
  }
  componentDidCatch(_error, _info) {
  }
  render() {
    if (this.state.message !== void 0) {
      return (0, import_react5.createElement)("div", {
        "data-diag": "row-error",
        style: { color: "#e5484d", fontSize: 11, padding: "4px 8px", wordBreak: "break-word" }
      }, `ROW-ERROR: ${this.state.message}`);
    }
    return this.props.children;
  }
};

// src/client/VisibilitySection.tsx
var import_react6 = require("react");

// src/client/VisibilitySection.module.css
var VisibilitySection_default = {
  section: "VisibilitySection_section",
  intro: "VisibilitySection_intro",
  actions: "VisibilitySection_actions",
  hiddenSummary: "VisibilitySection_hiddenSummary",
  action: "VisibilitySection_action",
  status: "VisibilitySection_status",
  list: "VisibilitySection_list",
  provider: "VisibilitySection_provider",
  pill: "VisibilitySection_pill",
  pillButton: "VisibilitySection_pillButton",
  pillActive: "VisibilitySection_pillActive",
  chevron: "VisibilitySection_chevron",
  chevronCollapsed: "VisibilitySection_chevronCollapsed",
  providerName: "VisibilitySection_providerName",
  providerCount: "VisibilitySection_providerCount",
  checkbox: "VisibilitySection_checkbox",
  models: "VisibilitySection_models",
  modelRow: "VisibilitySection_modelRow",
  modelName: "VisibilitySection_modelName"
};

// src/client/VisibilitySection.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var NOTHING_EXPANDED = /* @__PURE__ */ new Set();
function VisibilitySection({ catalog, load, t, activeDirectory }) {
  const uid = (0, import_react6.useId)();
  const state = (0, import_react6.useSyncExternalStore)(
    (fn) => catalog === void 0 ? () => {
    } : catalog.subscribe(fn),
    () => catalog?.getSnapshot() ?? null
  );
  const directory = activeDirectory?.() ?? null;
  (0, import_react6.useSyncExternalStore)(
    (fn) => directory === null ? () => {
    } : directory.subscribe(fn),
    () => directory?.getSnapshot().current?.provider ?? null
  );
  useVisibility();
  (0, import_react6.useEffect)(() => {
    load?.();
  }, [load]);
  const [expanded, setExpanded] = (0, import_react6.useState)(null);
  const activeId = directory?.getSnapshot().current?.provider ?? null;
  const openIds = expanded ?? (activeId === null ? NOTHING_EXPANDED : /* @__PURE__ */ new Set([activeId]));
  const groups = orderModelProviders(state?.value?.groups ?? []);
  let totalModels = 0;
  let hiddenModels = 0;
  const counts = groups.map((group) => {
    const visible = group.models.filter((model) => visibilityStore.isModelVisible(group.id, model.id)).length;
    totalModels += group.models.length;
    hiddenModels += group.models.length - visible;
    return { group, visible, total: group.models.length };
  });
  const toggleExpand = (providerId) => {
    setExpanded((current) => {
      const base = current ?? openIds;
      const next = new Set(base);
      if (next.has(providerId)) next.delete(providerId);
      else next.add(providerId);
      return next;
    });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: VisibilitySection_default.section, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: VisibilitySection_default.intro, children: t("settings.description") }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: VisibilitySection_default.actions, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: VisibilitySection_default.action, onClick: () => visibilityStore.setAll(groups, true), children: t("settings.all") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: VisibilitySection_default.action, onClick: () => visibilityStore.setAll(groups, false), children: t("settings.none") }),
      groups.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: VisibilitySection_default.hiddenSummary, children: t("settings.hiddenSummary", { hidden: hiddenModels, total: totalModels }) })
    ] }),
    state?.status === "loading" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: VisibilitySection_default.status, children: t("settings.loading") }),
    state?.error != null && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: VisibilitySection_default.status, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("settings.error", { message: state.error }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: VisibilitySection_default.action, onClick: () => load?.(), children: t("settings.retry") })
    ] }),
    state?.status === "ready" && groups.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: VisibilitySection_default.status, children: t("settings.empty") }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: VisibilitySection_default.list, children: counts.map(({ group, visible, total }) => {
      const allVisible = visibilityStore.isProviderFullyVisible(group.id, group.models);
      const partial = visible > 0 && visible < total;
      const isExpanded = openIds.has(group.id);
      const isActive = group.id === activeId;
      const name = group.id === "deepseek-account" ? t("provider.account") : group.name;
      const modelsId = `${uid}${group.id}-models`;
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: VisibilitySection_default.provider, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: clsx(VisibilitySection_default.pill, isActive && VisibilitySection_default.pillActive), children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "input",
            {
              type: "checkbox",
              className: VisibilitySection_default.checkbox,
              ref: (el) => {
                if (el !== null) el.indeterminate = partial;
              },
              checked: allVisible,
              onChange: (event) => visibilityStore.setProvider(group.id, group.models, event.target.checked)
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            "button",
            {
              type: "button",
              className: VisibilitySection_default.pillButton,
              "aria-expanded": isExpanded,
              "aria-controls": modelsId,
              disabled: group.models.length === 0,
              onClick: () => toggleExpand(group.id),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: VisibilitySection_default.providerName, children: name }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: VisibilitySection_default.providerCount, children: t("settings.providerCount", { visible, total }) }),
                group.models.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  IconChevronDownOutlineRegular,
                  {
                    className: clsx(VisibilitySection_default.chevron, !isExpanded && VisibilitySection_default.chevronCollapsed),
                    size: 14
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: VisibilitySection_default.models, id: modelsId, hidden: !isExpanded, children: group.models.map((model) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: VisibilitySection_default.modelRow, children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "input",
            {
              type: "checkbox",
              className: VisibilitySection_default.checkbox,
              checked: visibilityStore.isModelVisible(group.id, model.id),
              onChange: (event) => visibilityStore.setModel(group.id, model.id, event.target.checked)
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: VisibilitySection_default.modelName, children: model.name })
        ] }, model.id)) })
      ] }, group.id);
    }) })
  ] });
}

// src/client/locales.ts
var zh = {
  "provider.account": "DeepSeek \u8D26\u53F7",
  "command.label": "\u6A21\u578B",
  "command.description": "\u9009\u62E9\u672C\u4F1A\u8BDD\u4F7F\u7528\u7684\u6A21\u578B",
  "option.loadError": "\u76EE\u5F55\u52A0\u8F7D\u5931\u8D25\uFF1A{message}",
  "trigger.fallback": "\u8BF7\u9009\u62E9\u6A21\u578B",
  "trigger.loading": "\u6B63\u5728\u52A0\u8F7D\u6A21\u578B\u2026",
  "trigger.selectAria": "\u8BF7\u9009\u62E9\u6A21\u578B",
  "trigger.aria": "\u9009\u62E9\u6A21\u578B\uFF0C\u5F53\u524D {model}",
  "trigger.ariaEffort": "\u9009\u62E9\u6A21\u578B\uFF0C\u5F53\u524D {model}\uFF0C\u63A8\u7406\u7B49\u7EA7 {effort}",
  "menu.aria": "\u6A21\u578B\u4E0E\u63A8\u7406\u7B49\u7EA7",
  "menu.model": "\u6A21\u578B",
  "menu.effort": "\u63A8\u7406\u7B49\u7EA7",
  "menu.provider": "\u4F9B\u5E94\u5546",
  "menu.back": "\u8FD4\u56DE",
  "options.layered.label": "\u542F\u7528\u6A21\u578B\u5217\u8868\u4F18\u5316",
  "options.layered.description": "\u5148\u9009\u4F9B\u5E94\u5546\uFF0C\u518D\u9009\u8BE5\u4F9B\u5E94\u5546\u7684\u6A21\u578B\uFF0C\u5C11\u6EDA\u8F6E\u3002",
  "options.layered.info": "\u5F00\u542F\u540E\u5148\u9009\u4F9B\u5E94\u5546\uFF0C\u518D\u9009\u8BE5\u4F9B\u5E94\u5546\u7684\u6A21\u578B",
  "effort.providerDefault": "Default",
  "status.loading": "\u6B63\u5728\u5237\u65B0\u6A21\u578B\u5217\u8868\u2026",
  "error.action": "\u6A21\u578B\u64CD\u4F5C\u5931\u8D25\uFF1A{message}",
  "error.sessionInUse": "\u5F53\u524D\u4F1A\u8BDD\u5DF2\u88AB\u5360\u7528\uFF0C\u53EF\u80FD\u662F\u5176\u4ED6\u6B63\u5728\u8FD0\u884C\u7684 DSH \u5BFC\u81F4\u7684\uFF08\u5982\u5176\u4ED6 dsh web\u3001\u684C\u9762\u7AEF\uFF09\uFF0C\u8BF7\u9000\u51FA\u5176\u4ED6\u6B63\u5728\u8FD0\u884C\u7684 DSH \u540E\u91CD\u8BD5\u3002",
  "action.reload": "\u91CD\u65B0\u52A0\u8F7D",
  "warning.groupLoad": "{name} \u52A0\u8F7D\u5931\u8D25\uFF1A{message}",
  "search.placeholder": "\u641C\u7D22\u6A21\u578B\u2026",
  "search.clear": "\u6E05\u9664\u641C\u7D22",
  "search.empty": "\u6CA1\u6709\u5339\u914D\u7684\u6A21\u578B\u3002",
  "empty.models": "\u6682\u65E0\u53EF\u7528\u6A21\u578B",
  "empty.efforts": "\u5F53\u524D\u6A21\u578B\u672A\u63D0\u4F9B\u63A8\u7406\u7B49\u7EA7\u3002",
  "settings.nav": "\u6A21\u578B\u5217\u8868\u8FC7\u6EE4",
  "settings.description": "\u53D6\u6D88\u52FE\u9009\u7684\u4F9B\u5E94\u5546\u6216\u6A21\u578B\u4E0D\u4F1A\u51FA\u73B0\u5728\u4F1A\u8BDD\u6A21\u578B\u5217\u8868\u548C /model \u5217\u8868\u4E2D\u3002\u672A\u52FE\u9009\u7684\u6A21\u578B\u65E0\u6CD5\u5207\u6362\u3002",
  "settings.all": "\u5168\u9009",
  "settings.none": "\u5168\u4E0D\u9009",
  "settings.collapse": "\u6536\u8D77 {name}",
  "settings.expand": "\u5C55\u5F00 {name}",
  "settings.providerCount": "{visible}/{total} \u53EF\u89C1",
  "settings.hiddenSummary": "\u5DF2\u9690\u85CF {hidden} / \u5171 {total}",
  "settings.loading": "\u6B63\u5728\u52A0\u8F7D\u6A21\u578B\u5217\u8868\u2026",
  "settings.error": "\u6A21\u578B\u5217\u8868\u52A0\u8F7D\u5931\u8D25\uFF1A{message}",
  "settings.retry": "\u91CD\u8BD5",
  "settings.empty": "\u6CA1\u6709\u68C0\u6D4B\u5230\u7684\u6A21\u578B\u3002"
};
var en = {
  "provider.account": "DeepSeek Account",
  "command.label": "Model",
  "command.description": "Select the model for this conversation",
  "option.loadError": "Catalog failed to load: {message}",
  "trigger.fallback": "Select model",
  "trigger.loading": "Loading models\u2026",
  "trigger.selectAria": "Select model",
  "trigger.aria": "Select model, current {model}",
  "trigger.ariaEffort": "Select model, current {model}, reasoning effort {effort}",
  "menu.aria": "Model and reasoning effort",
  "menu.model": "Model",
  "menu.effort": "Effort",
  "menu.provider": "Provider",
  "menu.back": "Back",
  "options.layered.label": "Enable layered model list",
  "options.layered.description": "Pick a provider first, then one of its models.",
  "options.layered.info": "Model list layering",
  "effort.providerDefault": "Default",
  "status.loading": "Refreshing model list\u2026",
  "error.action": "Model operation failed: {message}",
  "error.sessionInUse": "This session is already in use, possibly by another running DSH instance (such as dsh web or the desktop app). Quit other running DSH instances and try again.",
  "action.reload": "Reload",
  "warning.groupLoad": "{name} failed to load: {message}",
  "search.placeholder": "Search models\u2026",
  "search.clear": "Clear search",
  "search.empty": "No matching models.",
  "empty.models": "No models available.",
  "empty.efforts": "This model provides no reasoning effort levels.",
  "settings.nav": "Model list filter",
  "settings.description": "Unchecked providers and models are hidden from the conversation menu and the /model list. Hidden models cannot be selected.",
  "settings.all": "Select all",
  "settings.none": "Clear all",
  "settings.collapse": "Collapse {name}",
  "settings.expand": "Expand {name}",
  "settings.providerCount": "{visible}/{total} visible",
  "settings.hiddenSummary": "Hidden {hidden} of {total}",
  "settings.loading": "Loading models\u2026",
  "settings.error": "Failed to load the model list: {message}",
  "settings.retry": "Retry",
  "settings.empty": "No models detected."
};
var ja = {
  "provider.account": "DeepSeek \u30A2\u30AB\u30A6\u30F3\u30C8",
  "command.label": "\u30E2\u30C7\u30EB",
  "command.description": "\u3053\u306E\u4F1A\u8A71\u3067\u4F7F\u7528\u3059\u308B\u30E2\u30C7\u30EB\u3092\u9078\u629E",
  "option.loadError": "\u30AB\u30BF\u30ED\u30B0\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F: {message}",
  "trigger.fallback": "\u30E2\u30C7\u30EB\u3092\u9078\u629E",
  "trigger.loading": "\u30E2\u30C7\u30EB\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026",
  "trigger.selectAria": "\u30E2\u30C7\u30EB\u3092\u9078\u629E",
  "trigger.aria": "\u30E2\u30C7\u30EB\u3092\u9078\u629E\u3001\u73FE\u5728 {model}",
  "trigger.ariaEffort": "\u30E2\u30C7\u30EB\u3092\u9078\u629E\u3001\u73FE\u5728 {model}\u3001\u63A8\u8AD6\u5F37\u5EA6 {effort}",
  "menu.aria": "\u30E2\u30C7\u30EB\u3068\u63A8\u8AD6\u5F37\u5EA6",
  "menu.model": "\u30E2\u30C7\u30EB",
  "menu.effort": "\u5F37\u5EA6",
  "menu.provider": "\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC",
  "menu.back": "\u623B\u308B",
  "options.layered.label": "\u30E2\u30C7\u30EB\u4E00\u89A7\u306E\u968E\u5C64\u8868\u793A\u3092\u6709\u52B9\u306B\u3059\u308B",
  "options.layered.description": "\u307E\u305A\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u3092\u9078\u3073\u3001\u6B21\u306B\u305D\u306E\u30E2\u30C7\u30EB\u306E\u4E00\u89A7\u304B\u3089\u9078\u3073\u307E\u3059\u3002",
  "options.layered.info": "\u30E2\u30C7\u30EB\u4E00\u89A7\u306E\u968E\u5C64\u8868\u793A",
  "effort.providerDefault": "\u30C7\u30D5\u30A9\u30EB\u30C8",
  "status.loading": "\u30E2\u30C7\u30EB\u4E00\u89A7\u3092\u66F4\u65B0\u4E2D\u2026",
  "error.action": "\u30E2\u30C7\u30EB\u64CD\u4F5C\u306B\u5931\u6557\u3057\u307E\u3057\u305F: {message}",
  "error.sessionInUse": "\u3053\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u306F\u65E2\u306B\u4F7F\u7528\u4E2D\u3067\u3059\u3002\u5225\u306E DSH \u30A4\u30F3\u30B9\u30BF\u30F3\u30B9\uFF08dsh web \u3084\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u30A2\u30D7\u30EA\u306A\u3069\uFF09\u304C\u5B9F\u884C\u4E2D\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002\u4ED6\u306E DSH \u30A4\u30F3\u30B9\u30BF\u30F3\u30B9\u3092\u7D42\u4E86\u3057\u3066\u304B\u3089\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "action.reload": "\u518D\u8AAD\u307F\u8FBC\u307F",
  "warning.groupLoad": "{name} \u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F: {message}",
  "search.placeholder": "\u30E2\u30C7\u30EB\u3092\u691C\u7D22\u2026",
  "search.clear": "\u691C\u7D22\u3092\u30AF\u30EA\u30A2",
  "search.empty": "\u4E00\u81F4\u3059\u308B\u30E2\u30C7\u30EB\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  "empty.models": "\u5229\u7528\u53EF\u80FD\u306A\u30E2\u30C7\u30EB\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  "empty.efforts": "\u3053\u306E\u30E2\u30C7\u30EB\u306B\u306F\u63A8\u8AD6\u5F37\u5EA6\u306E\u8A2D\u5B9A\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  "settings.nav": "\u30E2\u30C7\u30EB\u4E00\u89A7\u30D5\u30A3\u30EB\u30BF\u30FC",
  "settings.description": "\u30C1\u30A7\u30C3\u30AF\u3092\u5916\u3057\u305F\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u3068\u30E2\u30C7\u30EB\u306F\u3001\u4F1A\u8A71\u306E\u30E2\u30C7\u30EB\u4E00\u89A7\u3068 /model \u4E00\u89A7\u306B\u8868\u793A\u3055\u308C\u307E\u305B\u3093\u3002\u975E\u8868\u793A\u306E\u30E2\u30C7\u30EB\u306F\u9078\u629E\u3067\u304D\u307E\u305B\u3093\u3002",
  "settings.all": "\u3059\u3079\u3066\u9078\u629E",
  "settings.none": "\u3059\u3079\u3066\u89E3\u9664",
  "settings.collapse": "{name} \u3092\u6298\u308A\u305F\u305F\u3080",
  "settings.expand": "{name} \u3092\u5C55\u958B",
  "settings.providerCount": "{visible}/{total} \u8868\u793A\u4E2D",
  "settings.hiddenSummary": "{total} \u4EF6\u4E2D {hidden} \u4EF6\u3092\u975E\u8868\u793A",
  "settings.loading": "\u30E2\u30C7\u30EB\u4E00\u89A7\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026",
  "settings.error": "\u30E2\u30C7\u30EB\u4E00\u89A7\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F: {message}",
  "settings.retry": "\u518D\u8A66\u884C",
  "settings.empty": "\u30E2\u30C7\u30EB\u304C\u691C\u51FA\u3055\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002"
};
var es = {
  "provider.account": "Cuenta DeepSeek",
  "command.label": "modelo",
  "command.description": "Selecciona el modelo para esta conversaci\xF3n",
  "option.loadError": "No se pudo cargar el cat\xE1logo: {message}",
  "trigger.fallback": "Seleccionar modelo",
  "trigger.loading": "Cargando modelos\u2026",
  "trigger.selectAria": "Seleccionar modelo",
  "trigger.aria": "Seleccionar modelo, actual {model}",
  "trigger.ariaEffort": "Seleccionar modelo, {model} actual, esfuerzo de razonamiento {effort}",
  "menu.aria": "Esfuerzo de modelo y razonamiento.",
  "menu.model": "modelo",
  "menu.effort": "Esfuerzo",
  "menu.provider": "Proveedor",
  "menu.back": "Atr\xE1s",
  "options.layered.label": "Activar lista de modelos por capas",
  "options.layered.description": "Primero elige un proveedor y luego uno de sus modelos.",
  "options.layered.info": "Lista de modelos por capas",
  "effort.providerDefault": "Predeterminado",
  "status.loading": "Lista de modelos refrescante...",
  "error.action": "Error en la operaci\xF3n del modelo: {message}",
  "error.sessionInUse": "Esta sesi\xF3n ya est\xE1 en uso, posiblemente por otra instancia de DSH en ejecuci\xF3n (como la web dsh o la aplicaci\xF3n de escritorio). Salga de otras instancias de DSH en ejecuci\xF3n y vuelva a intentarlo.",
  "action.reload": "recargar",
  "warning.groupLoad": "{name} no pudo cargar: {message}",
  "search.placeholder": "Buscar modelos\u2026",
  "search.clear": "Borrar b\xFAsqueda",
  "search.empty": "No hay modelos coincidentes.",
  "empty.models": "No hay modelos disponibles.",
  "empty.efforts": "Este modelo no proporciona niveles de esfuerzo de razonamiento.",
  "settings.nav": "Filtro de lista de modelos",
  "settings.description": "Los proveedores y modelos desmarcados no aparecen en la lista de modelos de la conversaci\xF3n ni en la lista /model. Los modelos ocultos no se pueden seleccionar.",
  "settings.all": "Seleccionar todo",
  "settings.none": "Desmarcar todo",
  "settings.collapse": "Contraer {name}",
  "settings.expand": "Expandir {name}",
  "settings.providerCount": "{visible}/{total} visibles",
  "settings.hiddenSummary": "{hidden} de {total} ocultos",
  "settings.loading": "Cargando modelos\u2026",
  "settings.error": "No se pudo cargar la lista de modelos: {message}",
  "settings.retry": "Reintentar",
  "settings.empty": "No se detectaron modelos."
};
var fr = {
  "provider.account": "Compte DeepSeek",
  "command.label": "Mod\xE8le",
  "command.description": "S\xE9lectionnez le mod\xE8le pour cette conversation",
  "option.loadError": "\xC9chec du chargement du catalogue\xA0: {message}",
  "trigger.fallback": "S\xE9lectionnez le mod\xE8le",
  "trigger.loading": "Chargement des mod\xE8les\u2026",
  "trigger.selectAria": "S\xE9lectionnez le mod\xE8le",
  "trigger.aria": "S\xE9lectionnez le mod\xE8le, {model} actuel",
  "trigger.ariaEffort": "S\xE9lectionnez le mod\xE8le, {model} actuel, effort de raisonnement {effort}",
  "menu.aria": "Effort de mod\xE9lisation et de raisonnement",
  "menu.model": "Mod\xE8le",
  "menu.effort": "Effort",
  "menu.provider": "Fournisseur",
  "menu.back": "Retour",
  "options.layered.label": "Activer la liste de mod\xE8les par niveaux",
  "options.layered.description": "Choisissez d\u2019abord un fournisseur, puis l\u2019un de ses mod\xE8les.",
  "options.layered.info": "Liste de mod\xE8les par niveaux",
  "effort.providerDefault": "Par d\xE9faut",
  "status.loading": "Liste des mod\xE8les actualis\xE9e\u2026",
  "error.action": "\xC9chec de l'op\xE9ration du mod\xE8le\xA0: {message}",
  "error.sessionInUse": "Cette session est d\xE9j\xE0 utilis\xE9e, \xE9ventuellement par une autre instance DSH en cours d'ex\xE9cution (telle que le Web dsh ou l'application de bureau). Quittez les autres instances DSH en cours d'ex\xE9cution et r\xE9essayez.",
  "action.reload": "Recharger",
  "warning.groupLoad": "\xC9chec du chargement de {name}\xA0: {message}",
  "search.placeholder": "Rechercher des mod\xE8les\u2026",
  "search.clear": "Effacer la recherche",
  "search.empty": "Aucun mod\xE8le correspondant.",
  "empty.models": "Aucun mod\xE8le disponible.",
  "empty.efforts": "Ce mod\xE8le ne fournit aucun niveau d\u2019effort de raisonnement.",
  "settings.nav": "Filtre de la liste des mod\xE8les",
  "settings.description": "Les fournisseurs et mod\xE8les d\xE9coch\xE9s n\u2019apparaissent ni dans la liste des mod\xE8les de la conversation ni dans la liste /model. Les mod\xE8les masqu\xE9s ne peuvent pas \xEAtre s\xE9lectionn\xE9s.",
  "settings.all": "Tout cocher",
  "settings.none": "Tout d\xE9cocher",
  "settings.collapse": "R\xE9duire {name}",
  "settings.expand": "D\xE9velopper {name}",
  "settings.providerCount": "{visible}/{total} visibles",
  "settings.hiddenSummary": "{hidden} masqu\xE9(s) sur {total}",
  "settings.loading": "Chargement des mod\xE8les\u2026",
  "settings.error": "\xC9chec du chargement de la liste des mod\xE8les\xA0: {message}",
  "settings.retry": "R\xE9essayer",
  "settings.empty": "Aucun mod\xE8le d\xE9tect\xE9."
};
var de = {
  "provider.account": "DeepSeek-Konto",
  "command.label": "Modell",
  "command.description": "W\xE4hlen Sie das Modell f\xFCr dieses Gespr\xE4ch aus",
  "option.loadError": "Katalog konnte nicht geladen werden: {message}",
  "trigger.fallback": "Modell ausw\xE4hlen",
  "trigger.loading": "Modelle werden geladen\u2026",
  "trigger.selectAria": "Modell ausw\xE4hlen",
  "trigger.aria": "Modell ausw\xE4hlen, aktuell {model}",
  "trigger.ariaEffort": "Modell ausw\xE4hlen, aktuell {model}, Argumentationsaufwand {effort}",
  "menu.aria": "Modell- und Argumentationsaufwand",
  "menu.model": "Modell",
  "menu.effort": "Aufwand",
  "menu.provider": "Anbieter",
  "menu.back": "Zur\xFCck",
  "options.layered.label": "Gestaffelte Modellliste aktivieren",
  "options.layered.description": "Zuerst den Anbieter w\xE4hlen, dann eines seiner Modelle.",
  "options.layered.info": "Modellliste in Ebenen",
  "effort.providerDefault": "Standard",
  "status.loading": "Erfrischende Modellliste\u2026",
  "error.action": "Modellvorgang fehlgeschlagen: {message}",
  "error.sessionInUse": "Diese Sitzung wird bereits verwendet, m\xF6glicherweise von einer anderen laufenden DSH-Instanz (z. B. dsh Web oder der Desktop-App). Beenden Sie andere laufende DSH-Instanzen und versuchen Sie es erneut.",
  "action.reload": "Neu laden",
  "warning.groupLoad": "{name} konnte nicht geladen werden: {message}",
  "search.placeholder": "Modelle suchen\u2026",
  "search.clear": "Suche l\xF6schen",
  "search.empty": "Keine passenden Modelle.",
  "empty.models": "Keine Modelle verf\xFCgbar.",
  "empty.efforts": "Dieses Modell liefert keine Argumentationsaufwandsstufen.",
  "settings.nav": "Modelllistenfilter",
  "settings.description": "Abgew\xE4hlte Anbieter und Modelle erscheinen weder in der Modellliste des Gespr\xE4chs noch in der /model-Liste. Ausgeblendete Modelle k\xF6nnen nicht ausgew\xE4hlt werden.",
  "settings.all": "Alle ausw\xE4hlen",
  "settings.none": "Alle abw\xE4hlen",
  "settings.collapse": "{name} einklappen",
  "settings.expand": "{name} ausklappen",
  "settings.providerCount": "{visible}/{total} sichtbar",
  "settings.hiddenSummary": "{hidden} von {total} ausgeblendet",
  "settings.loading": "Modelle werden geladen\u2026",
  "settings.error": "Modellliste konnte nicht geladen werden: {message}",
  "settings.retry": "Erneut versuchen",
  "settings.empty": "Keine Modelle gefunden."
};
var ru = {
  "provider.account": "DeepSeek \u0410\u043A\u043A\u0430\u0443\u043D\u0442",
  "command.label": "\u041C\u043E\u0434\u0435\u043B\u044C",
  "command.description": "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0440\u0430\u0437\u0433\u043E\u0432\u043E\u0440\u0430",
  "option.loadError": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043A\u0430\u0442\u0430\u043B\u043E\u0433: {message}.",
  "trigger.fallback": "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C",
  "trigger.loading": "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043C\u043E\u0434\u0435\u043B\u0435\u0439\u2026",
  "trigger.selectAria": "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C",
  "trigger.aria": "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C, \u0442\u0435\u043A\u0443\u0449\u0443\u044E {model}",
  "trigger.ariaEffort": "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C, \u0442\u0435\u043A\u0443\u0449\u0443\u044E \u0432\u0435\u0440\u0441\u0438\u044E {model}, \u0430\u0440\u0433\u0443\u043C\u0435\u043D\u0442\u0430\u0446\u0438\u044E {effort}",
  "menu.aria": "\u041C\u043E\u0434\u0435\u043B\u044C \u0438 \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F",
  "menu.model": "\u041C\u043E\u0434\u0435\u043B\u044C",
  "menu.effort": "\u0423\u0441\u0438\u043B\u0438\u0435",
  "menu.provider": "\u041F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440",
  "menu.back": "\u041D\u0430\u0437\u0430\u0434",
  "options.layered.label": "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u043D\u043E\u0433\u043E\u0443\u0440\u043E\u0432\u043D\u0435\u0432\u044B\u0439 \u0441\u043F\u0438\u0441\u043E\u043A \u043C\u043E\u0434\u0435\u043B\u0435\u0439",
  "options.layered.description": "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440\u0430, \u0437\u0430\u0442\u0435\u043C \u043E\u0434\u043D\u0443 \u0438\u0437 \u0435\u0433\u043E \u043C\u043E\u0434\u0435\u043B\u0435\u0439.",
  "options.layered.info": "\u041C\u043D\u043E\u0433\u043E\u0443\u0440\u043E\u0432\u043D\u0435\u0432\u044B\u0439 \u0441\u043F\u0438\u0441\u043E\u043A \u043C\u043E\u0434\u0435\u043B\u0435\u0439",
  "effort.providerDefault": "\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
  "status.loading": "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u043F\u0438\u0441\u043A\u0430 \u043C\u043E\u0434\u0435\u043B\u0435\u0439\u2026",
  "error.action": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u044E \u043C\u043E\u0434\u0435\u043B\u0438: {message}.",
  "error.sessionInUse": "\u042D\u0442\u043E\u0442 \u0441\u0435\u0430\u043D\u0441 \u0443\u0436\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F, \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u0434\u0440\u0443\u0433\u0438\u043C \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0449\u0438\u043C \u044D\u043A\u0437\u0435\u043C\u043F\u043B\u044F\u0440\u043E\u043C DSH (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0432\u0435\u0431-\u0441\u0430\u0439\u0442\u043E\u043C dsh \u0438\u043B\u0438 \u043D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u044B\u043C \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435\u043C). \u0417\u0430\u043A\u0440\u043E\u0439\u0442\u0435 \u0434\u0440\u0443\u0433\u0438\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0449\u0438\u0435 \u044D\u043A\u0437\u0435\u043C\u043F\u043B\u044F\u0440\u044B DSH \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.",
  "action.reload": "\u041F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C",
  "warning.groupLoad": "{name} \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C: {message}",
  "search.placeholder": "\u041F\u043E\u0438\u0441\u043A \u043C\u043E\u0434\u0435\u043B\u0435\u0439\u2026",
  "search.clear": "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u043F\u043E\u0438\u0441\u043A",
  "search.empty": "\u041D\u0435\u0442 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0438\u0445 \u043C\u043E\u0434\u0435\u043B\u0435\u0439.",
  "empty.models": "\u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u043C\u043E\u0434\u0435\u043B\u0435\u0439.",
  "empty.efforts": "\u042D\u0442\u0430 \u043C\u043E\u0434\u0435\u043B\u044C \u043D\u0435 \u043E\u0431\u0435\u0441\u043F\u0435\u0447\u0438\u0432\u0430\u0435\u0442 \u043E\u0431\u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F \u0443\u0440\u043E\u0432\u043D\u0435\u0439 \u0443\u0441\u0438\u043B\u0438\u0439.",
  "settings.nav": "\u0424\u0438\u043B\u044C\u0442\u0440 \u0441\u043F\u0438\u0441\u043A\u0430 \u043C\u043E\u0434\u0435\u043B\u0435\u0439",
  "settings.description": "\u0421\u043D\u044F\u0442\u044B\u0435 \u0444\u043B\u0430\u0436\u043A\u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A\u0438 \u0438 \u043C\u043E\u0434\u0435\u043B\u0438 \u043D\u0435 \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u044E\u0442\u0441\u044F \u0432 \u0441\u043F\u0438\u0441\u043A\u0435 \u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u0440\u0430\u0437\u0433\u043E\u0432\u043E\u0440\u0430 \u0438 \u0432 \u0441\u043F\u0438\u0441\u043A\u0435 /model. \u0421\u043A\u0440\u044B\u0442\u044B\u0435 \u043C\u043E\u0434\u0435\u043B\u0438 \u043D\u0435\u043B\u044C\u0437\u044F \u0432\u044B\u0431\u0440\u0430\u0442\u044C.",
  "settings.all": "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435",
  "settings.none": "\u0421\u043D\u044F\u0442\u044C \u0432\u0441\u0435",
  "settings.collapse": "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C {name}",
  "settings.expand": "\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C {name}",
  "settings.providerCount": "{visible}/{total} \u0432\u0438\u0434\u0438\u043C\u043E",
  "settings.hiddenSummary": "\u0421\u043A\u0440\u044B\u0442\u043E {hidden} \u0438\u0437 {total}",
  "settings.loading": "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043C\u043E\u0434\u0435\u043B\u0435\u0439\u2026",
  "settings.error": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A \u043C\u043E\u0434\u0435\u043B\u0435\u0439: {message}",
  "settings.retry": "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",
  "settings.empty": "\u041C\u043E\u0434\u0435\u043B\u0438 \u043D\u0435 \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D\u044B."
};
var pt = {
  "provider.account": "DeepSeek Conta",
  "command.label": "Modelo",
  "command.description": "Selecione o modelo para esta conversa",
  "option.loadError": "Falha ao carregar o cat\xE1logo: {message}",
  "trigger.fallback": "Selecione o modelo",
  "trigger.loading": "Carregando modelos\u2026",
  "trigger.selectAria": "Selecione o modelo",
  "trigger.aria": "Selecione o modelo, atual {model}",
  "trigger.ariaEffort": "Selecione modelo, atual {model}, esfor\xE7o de racioc\xEDnio {effort}",
  "menu.aria": "Modelo e esfor\xE7o de racioc\xEDnio",
  "menu.model": "Modelo",
  "menu.effort": "Esfor\xE7o",
  "menu.provider": "Provedor",
  "menu.back": "Voltar",
  "options.layered.label": "Ativar lista de modelos em camadas",
  "options.layered.description": "Escolha primeiro um provedor e depois um dos seus modelos.",
  "options.layered.info": "Lista de modelos em camadas",
  "effort.providerDefault": "Padr\xE3o",
  "status.loading": "Atualizando lista de modelos\u2026",
  "error.action": "Falha na opera\xE7\xE3o do modelo: {message}",
  "error.sessionInUse": "Esta sess\xE3o j\xE1 est\xE1 em uso, possivelmente por outra inst\xE2ncia DSH em execu\xE7\xE3o (como dsh web ou aplicativo de desktop). Saia de outras inst\xE2ncias DSH em execu\xE7\xE3o e tente novamente.",
  "action.reload": "Recarregar",
  "warning.groupLoad": "{name} falhou ao carregar: {message}",
  "search.placeholder": "Pesquisar modelos\u2026",
  "search.clear": "Limpar pesquisa",
  "search.empty": "N\xE3o h\xE1 modelos correspondentes.",
  "empty.models": "Nenhum modelo dispon\xEDvel.",
  "empty.efforts": "Este modelo n\xE3o fornece n\xEDveis de esfor\xE7o de racioc\xEDnio.",
  "settings.nav": "Filtro da lista de modelos",
  "settings.description": "Provedores e modelos desmarcados n\xE3o aparecem na lista de modelos da conversa nem na lista /model. Modelos ocultos n\xE3o podem ser selecionados.",
  "settings.all": "Selecionar todos",
  "settings.none": "Limpar todos",
  "settings.collapse": "Recolher {name}",
  "settings.expand": "Expandir {name}",
  "settings.providerCount": "{visible}/{total} vis\xEDveis",
  "settings.hiddenSummary": "{hidden} de {total} ocultos",
  "settings.loading": "Carregando modelos\u2026",
  "settings.error": "Falha ao carregar a lista de modelos: {message}",
  "settings.retry": "Tentar novamente",
  "settings.empty": "Nenhum modelo detectado."
};

// src/client/index.ts
function rowId(providerId, modelId) {
  return `${providerId}/${modelId}`;
}
function optionsOf(directory, t) {
  const rows = [];
  for (const group of filterVisibleGroups(orderModelProviders(directory.groups))) {
    const name = group.id === "deepseek-account" ? t("provider.account") : group.name;
    for (const model of group.models) {
      rows.push({
        id: rowId(group.id, model.id),
        label: model.name,
        group: { name: group.id, label: name },
        ...directory.current !== null && directory.current.provider === group.id && directory.current.model === model.id ? { active: true } : {}
      });
    }
  }
  for (const failure of directory.failures) {
    rows.push({
      id: `failure/${failure.id}`,
      label: failure.id === "deepseek-account" ? t("provider.account") : failure.name,
      detail: t("option.loadError", { message: failure.message })
    });
  }
  return rows;
}
function selectionOf(state, id) {
  for (const group of state.groups) {
    for (const model of group.models) {
      if (rowId(group.id, model.id) !== id) continue;
      const sameRoute = state.current?.provider === group.id && state.current.model === model.id;
      const reasoningEffort = sameRoute ? state.current?.reasoningEffort ?? model.reasoning?.defaultEffort : model.reasoning?.defaultEffort;
      return {
        provider: group.id,
        model: model.id,
        ...reasoningEffort === void 0 ? {} : { reasoningEffort }
      };
    }
  }
  return void 0;
}
var NS = "model";
function GuardedLayeredToggle(props) {
  return (0, import_react7.createElement)(RowBoundary, null, (0, import_react7.createElement)(LayeredToggle, props));
}
var inject = [
  "commandUi",
  "locale",
  "sessions",
  "slots",
  "remote",
  "remote.session"
];
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, { zh, en, ja, es, fr, de, ru, pt }), "model-list-layered: dictionaries");
  const t = ctx.locale.bind(NS);
  ctx.plugin(ModelDirectoryResolver);
  ctx.inject(["commandUi", "modelDirectories"], (scope) => {
    const command = scope.get("commandUi");
    const models = scope.modelDirectories;
    scope.effect(() => command.register({
      name: "model",
      label: () => t("command.label"),
      description: () => t("command.description"),
      icon: IconDataOutlineRegular,
      available: (session) => models.isSelectable(session.sessionId),
      ui: {
        kind: "popupSelect",
        searchMode: "fuzzy-label",
        searchLabels: () => ({
          placeholder: t("search.placeholder"),
          empty: t("empty.models"),
          noResults: t("search.empty")
        }),
        options: async (session) => {
          if (!models.isSelectable(session.sessionId)) {
            throw new Error("model selection is unavailable for addressed subagent sessions");
          }
          return optionsOf(await models.directoryFor(session.sessionId).load(), t);
        },
        onSelect: async (option, session) => {
          if (!models.isSelectable(session.sessionId)) {
            throw new Error("model selection is unavailable for addressed subagent sessions");
          }
          const directory = models.directoryFor(session.sessionId);
          const selection = selectionOf(directory.store.getSnapshot(), option.id);
          if (selection === void 0) {
            throw new Error("this provider's catalog failed to load \u2014 pick a model from a loaded group");
          }
          const result = await directory.select(selection);
          if (!result.ok) {
            if (result.error.code === "session/writer-held") throw new Error(t("error.sessionInUse"));
            throw result.error;
          }
        }
      }
    }), "ui-model-selection: /model contribution");
  });
  ctx.inject(["slots", "modelDirectories"], (scope) => {
    const models = scope.modelDirectories;
    scope.slots.inject("conversation.input.model", () => {
      const seat = scope.slots.register({
        name: "conversation.input.model",
        locale: NS,
        children: {
          "conversation.input.model.label": { kind: "single", scope: "session", inline: true },
          "conversation.input.model.options": { kind: "list", scope: "session" },
          // 0.3.0 added this keyed child for plugin-owned detail panes. We only
          // declare it so third parties can register into it without a
          // SlotOwnershipError; our own menu does not use a detail pane.
          "conversation.input.model.pane": { kind: "keyed", scope: "session" },
          // 0.4.0 added this single child for the Team indicator. Declaring it
          // lets contributors register without SlotOwnershipError.
          "conversation.input.model.teamIcon": { kind: "single", scope: "session", inline: true }
        },
        inject: (sessionId) => {
          const directory = models.directoryFor(sessionId);
          const available = models.isSelectable(sessionId);
          return {
            available,
            directory: directory.store,
            load: () => {
              if (available) directory.load().catch(() => {
              });
            },
            resolveText: (text) => ctx.locale.resolveText(text),
            select: (selection) => available ? directory.select(selection) : Promise.resolve(void 0)
          };
        }
      }, ModelSelect);
      scope.slots.inject("conversation.input.model.options", () => scope.slots.register({
        name: "conversation.input.model.options",
        id: "model-list-layered",
        locale: NS
      }, GuardedLayeredToggle));
      return seat;
    });
  });
  ctx.inject(["slots", "modelDirectories", "sessions"], (scope) => {
    const catalog = scope.modelDirectories.catalogDirectory;
    const load = () => {
      catalog.load().catch(() => {
      });
    };
    const activeDirectory = () => {
      try {
        const main = Object.values(scope.sessions.list.getSnapshot().byId).find((summary) => (summary.retainedBy?.mainView ?? 0) > 0);
        if (main === void 0) return null;
        return scope.modelDirectories.directoryFor(main.id).store;
      } catch {
        return null;
      }
    };
    scope.slots.inject("settings.section", () => scope.slots.register({
      name: "settings.section",
      id: "model-list-visibility",
      order: 40,
      label: () => t("settings.nav"),
      locale: NS,
      inject: () => ({ catalog: catalog.store, load, t, activeDirectory })
    }, VisibilitySection));
  });
}

      return module.exports
    },
  })
})()
