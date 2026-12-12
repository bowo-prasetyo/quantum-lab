// Help (#/help): how to use the lab's controls. The physics is in
// Concepts and the lessons. The words are in content/en.js (and its
// translations), under help: sections of paragraphs and lists.

import { AppNav } from '../components/app-nav.js';
import { helpText } from '../content.js';
import { VERSION, CHANGELOG_URL } from '../version.js';
import { sisterUrl, instrumentsUrl } from '../family.js';

export const Help = {
  components: { AppNav },

  data() {
    return { version: VERSION, changelogUrl: CHANGELOG_URL };
  },

  computed: {
    // The sister apps, opening in the learner's language (docs/FAMILY.md)
    instrumentsUrl() {
      return instrumentsUrl(this.$locale);
    },
    sisterUrls() {
      return { physica: sisterUrl('physica', this.$locale), quantica: sisterUrl('quantica', this.$locale) };
    },
    // In the current language, with button and view names filled in
    page() {
      return helpText();
    }
  },

  template: `
    <div class="container">
      <app-nav />

      <div class="card">
        <h1>{{ page.title }}</h1>
        <i18n-t :text="page.intro" tag="p" />
      </div>

      <div v-for="section in page.sections" :key="section.title" class="card">
        <h2>{{ section.title }}</h2>
        <template v-for="(block, b) in section.blocks" :key="b">
          <i18n-t v-if="block.p" :text="block.p" tag="p" />
          <ul v-else-if="block.ul">
            <i18n-t v-for="(item, i) in block.ul" :key="i" :text="item" tag="li" />
          </ul>
          <ol v-else-if="block.ol">
            <i18n-t v-for="(item, i) in block.ol" :key="i" :text="item" tag="li" />
          </ol>
        </template>
      </div>

      <p class="caption sister-app">
        <i18n-t k="help.sister">
          <template #physica><a :href="sisterUrls.physica" lang="en">Physica</a></template>
          <template #quantica><a :href="sisterUrls.quantica" lang="en">Quantica</a></template>
        </i18n-t>
      </p>

      <p class="caption instruments">
        <a :href="instrumentsUrl"><svg class="instruments-mark" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2" /><path d="M12 12 17 6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" /><circle cx="12" cy="12" r="2" fill="currentColor" /></svg>{{ $t('help.instruments', { name: 'Instruments' }) }}</a>
      </p>

      <p class="caption app-version">
        {{ $t('help.version', { version }) }} ·
        <a :href="changelogUrl" target="_blank" rel="noopener">{{ $t('help.changelog') }}</a>
      </p>
    </div>
  `
};
