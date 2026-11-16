import {
  type App,
  PluginSettingTab,
  Setting,
  type SettingDefinitionItem,
} from 'obsidian';
import type DeclartPlugin from './main.ts';
import { sanitizeWidth } from './render.ts';

const FALLBACK_THEMES = ['default', 'dark'];

export class DeclartSettingTab extends PluginSettingTab {
  private readonly plugin: DeclartPlugin;

  constructor(app: App, plugin: DeclartPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  private themes(): string[] {
    return this.plugin.engine?.themes() ?? FALLBACK_THEMES;
  }

  private async setWidth(value: string): Promise<void> {
    this.plugin.settings.width = sanitizeWidth(value.trim() === '' ? undefined : Number(value));
    await this.plugin.saveSettings();
  }

  // Obsidian 1.13 and later render the tab from these definitions (and index them for settings search).
  getSettingDefinitions(): SettingDefinitionItem[] {
    const options: Record<string, string> = { auto: 'Auto' };
    for (const theme of this.themes()) options[theme] = theme;
    return [
      {
        name: 'Theme',
        desc: "Auto follows Obsidian's light and dark mode.",
        control: { type: 'dropdown', key: 'theme', options },
      },
      {
        name: 'Width',
        desc: 'Canvas width in pixels. Leave empty for automatic.',
        control: { type: 'text', key: 'width', placeholder: 'auto' },
      },
    ];
  }

  getControlValue(key: string): unknown {
    if (key === 'width') return this.plugin.settings.width ? String(this.plugin.settings.width) : '';
    return this.plugin.settings.theme;
  }

  async setControlValue(key: string, value: unknown): Promise<void> {
    if (key === 'width') {
      await this.setWidth(typeof value === 'string' ? value : '');
    } else if (typeof value === 'string') {
      this.plugin.settings.theme = value;
      await this.plugin.saveSettings();
    }
  }

  // Fallback for Obsidian versions older than 1.13, which do not call getSettingDefinitions().
  display(): void {
    const { containerEl } = this;
    containerEl.empty();

    new Setting(containerEl)
      .setName('Theme')
      .setDesc("Auto follows Obsidian's light and dark mode.")
      .addDropdown((dd) => {
        dd.addOption('auto', 'Auto');
        for (const theme of this.themes()) dd.addOption(theme, theme);
        dd.setValue(this.plugin.settings.theme).onChange(async (value) => {
          this.plugin.settings.theme = value;
          await this.plugin.saveSettings();
        });
      });

    new Setting(containerEl)
      .setName('Width')
      .setDesc('Canvas width in pixels. Leave empty for automatic.')
      .addText((text) =>
        text
          .setPlaceholder('auto')
          .setValue(this.plugin.settings.width ? String(this.plugin.settings.width) : '')
          .onChange((value) => this.setWidth(value)),
      );
  }
}
