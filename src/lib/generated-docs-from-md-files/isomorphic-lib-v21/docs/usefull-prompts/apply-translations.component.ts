//#region imports
import { BehaviorSubject } from 'rxjs';
import { Taon } from 'taon/src';
import { ChangeDetectionStrategy, Component, Input, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Translation, TranslateDirective } from '@taon-dev/i18n/src';
import { TaonDocsPageComponent, DocsHeading } from 'taon/src';

//#endregion

const t = Translation.for(Taon.__FILE_RELATIVE_PATH, Taon.LANG_IMPORT_MAP);

@Component({
  selector: 'app-my-docs-page-apply-translations-md',
  templateUrl: './apply-translations.component.html',
  styles: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateDirective],
})
export class IsomorphicLibV21DocsUsefullPromptsApplyTranslationsMdComponent extends TaonDocsPageComponent {
  t = t.for(this);
  public baseHref: string = '/';
  public context: any = {
// @taonSkipNextLineCut
codeblock0: "/src",
// @taonSkipNextLineCut
codeblock1: "taon init",
// @taonSkipNextLineCut
codeblock2: "generateTranslationsFor",
// @taonSkipNextLineCut
codeblock3: "taon.jsonc",
// @taonSkipNextLineCut
codeblock4: "\"generateTranslationsFor\": [\"en-US\", \"pl-PL\", \"de-DE\"]\n",
// @taonSkipNextLineCut
codeblock5: "taon.jsonc",
// @taonSkipNextLineCut
codeblock6: "label = 'Zapisz zmiany';\n",
// @taonSkipNextLineCut
codeblock6Html: "label = <span class=\"hljs-string\">&#x27;Zapisz zmiany&#x27;</span>;\n",
// @taonSkipNextLineCut
codeblock7: "label = this.t.gettext('Save changes');\n",
// @taonSkipNextLineCut
codeblock7Html: "label = <span class=\"hljs-built_in\">this</span>.t.gettext(<span class=\"hljs-string\">&#x27;Save changes&#x27;</span>);\n",
// @taonSkipNextLineCut
codeblock8: "msgid \"Save changes\"\nmsgstr \"Zapisz zmiany\"\n",
// @taonSkipNextLineCut
codeblock9: "msgid \"Save changes\"\nmsgstr \"Änderungen speichern\"\n",
// @taonSkipNextLineCut
codeblock10: "/src",
// @taonSkipNextLineCut
codeblock11: "<mat-icon>delete</mat-icon>\n",
// @taonSkipNextLineCut
codeblock11Html: "<span class=\"hljs-tag\">&lt;<span class=\"hljs-name\">mat-icon</span>&gt;</span>delete<span class=\"hljs-tag\">&lt;/<span class=\"hljs-name\">mat-icon</span>&gt;</span>\n",
// @taonSkipNextLineCut
codeblock12: "delete",
// @taonSkipNextLineCut
codeblock13: "path: 'users'\n",
// @taonSkipNextLineCut
codeblock13Html: "path: <span class=\"hljs-string\">&#x27;users&#x27;</span>\n",
// @taonSkipNextLineCut
codeblock14: "menuItem: 'Users'\n",
// @taonSkipNextLineCut
codeblock14Html: "menuItem: <span class=\"hljs-string\">&#x27;Users&#x27;</span>\n",
// @taonSkipNextLineCut
codeblock15: "const t = Translation.for(...);\n",
// @taonSkipNextLineCut
codeblock15Html: "<span class=\"hljs-keyword\">const</span> t = Translation.for(...);\n",
// @taonSkipNextLineCut
codeblock16: "t = t.for(this);\n",
// @taonSkipNextLineCut
codeblock16Html: "t = t.for(<span class=\"hljs-built_in\">this</span>);\n",
// @taonSkipNextLineCut
codeblock17: "label = this.t.signal.gettext('Save');\n",
// @taonSkipNextLineCut
codeblock17Html: "label = <span class=\"hljs-built_in\">this</span>.t.signal.gettext(<span class=\"hljs-string\">&#x27;Save&#x27;</span>);\n",
// @taonSkipNextLineCut
codeblock18: "label = this.t.gettext('Save');\n",
// @taonSkipNextLineCut
codeblock18Html: "label = <span class=\"hljs-built_in\">this</span>.t.gettext(<span class=\"hljs-string\">&#x27;Save&#x27;</span>);\n",
// @taonSkipNextLineCut
codeblock19: "label$ = source$.pipe(\n  switchMap(() => this.t.$.gettext('Save')),\n);\n",
// @taonSkipNextLineCut
codeblock19Html: "label$ = source$.pipe(\n  switchMap(<span class=\"hljs-function\">() =&gt;</span> <span class=\"hljs-built_in\">this</span>.t.$.gettext(<span class=\"hljs-string\">&#x27;Save&#x27;</span>)),\n);\n",
// @taonSkipNextLineCut
codeblock20: "<span>{{ t.gettext('No results found') }}</span>\n",
// @taonSkipNextLineCut
codeblock20Html: "<span class=\"hljs-tag\">&lt;<span class=\"hljs-name\">span</span>&gt;</span>{{ t.gettext(&#x27;No results found&#x27;) }}<span class=\"hljs-tag\">&lt;/<span class=\"hljs-name\">span</span>&gt;</span>\n",
// @taonSkipNextLineCut
codeblock21: "<span translate>No results found</span>\n",
// @taonSkipNextLineCut
codeblock21Html: "<span class=\"hljs-tag\">&lt;<span class=\"hljs-name\">span</span> <span class=\"hljs-attr\">translate</span>&gt;</span>No results found<span class=\"hljs-tag\">&lt;/<span class=\"hljs-name\">span</span>&gt;</span>\n",
// @taonSkipNextLineCut
codeblock22: "<input [placeholder]=\"t.gettext('Enter your name')\" />\n\n<button [matTooltip]=\"t.gettext('Delete this item')\">\n  <mat-icon>delete</mat-icon>\n</button>\n",
// @taonSkipNextLineCut
codeblock22Html: "<span class=\"hljs-tag\">&lt;<span class=\"hljs-name\">input</span> [<span class=\"hljs-attr\">placeholder</span>]=<span class=\"hljs-string\">&quot;t.gettext(&#x27;Enter your name&#x27;)&quot;</span> /&gt;</span>\n\n<span class=\"hljs-tag\">&lt;<span class=\"hljs-name\">button</span> [<span class=\"hljs-attr\">matTooltip</span>]=<span class=\"hljs-string\">&quot;t.gettext(&#x27;Delete this item&#x27;)&quot;</span>&gt;</span>\n  <span class=\"hljs-tag\">&lt;<span class=\"hljs-name\">mat-icon</span>&gt;</span>delete<span class=\"hljs-tag\">&lt;/<span class=\"hljs-name\">mat-icon</span>&gt;</span>\n<span class=\"hljs-tag\">&lt;/<span class=\"hljs-name\">button</span>&gt;</span>\n",
// @taonSkipNextLineCut
codeblock23: "this.t.gettext('Hello') + ' ' + username;\n",
// @taonSkipNextLineCut
codeblock23Html: "<span class=\"hljs-built_in\">this</span>.t.gettext(<span class=\"hljs-string\">&#x27;Hello&#x27;</span>) + <span class=\"hljs-string\">&#x27; &#x27;</span> + username;\n",
// @taonSkipNextLineCut
codeblock24: "this.t.gettext('Hello [[ username ]]', {\n  username,\n});\n",
// @taonSkipNextLineCut
codeblock24Html: "<span class=\"hljs-built_in\">this</span>.t.gettext(<span class=\"hljs-string\">&#x27;Hello [[ username ]]&#x27;</span>, {\n  username,\n});\n",
// @taonSkipNextLineCut
codeblock25: "this.t.gettext(`Save ${entityName}`);\n",
// @taonSkipNextLineCut
codeblock25Html: "<span class=\"hljs-built_in\">this</span>.t.gettext(<span class=\"hljs-string\">`Save <span class=\"hljs-subst\">${entityName}</span>`</span>);\n",
// @taonSkipNextLineCut
codeblock26: "this.t.gettext('Save [[ entityName ]]', {\n  entityName,\n});\n",
// @taonSkipNextLineCut
codeblock26Html: "<span class=\"hljs-built_in\">this</span>.t.gettext(<span class=\"hljs-string\">&#x27;Save [[ entityName ]]&#x27;</span>, {\n  entityName,\n});\n",
// @taonSkipNextLineCut
codeblock27: "string",
// @taonSkipNextLineCut
codeblock28: "Signal<string>",
// @taonSkipNextLineCut
codeblock29: "Observable<string>",
// @taonSkipNextLineCut
codeblock30: "t",
// @taonSkipNextLineCut
codeblock31: "return async (req, res, { t }) => {\n  return t.gettext('Something went wrong');\n};\n",
// @taonSkipNextLineCut
codeblock31Html: "<span class=\"hljs-keyword\">return</span> <span class=\"hljs-keyword\">async</span> (req, res, { t }) =&gt; {\n  <span class=\"hljs-keyword\">return</span> t.gettext(<span class=\"hljs-string\">&#x27;Something went wrong&#x27;</span>);\n};\n",
// @taonSkipNextLineCut
codeblock32: "const t = Translation.for(\n  Taon.__FILE_RELATIVE_PATH,\n  Taon.LANG_IMPORT_MAP,\n);\n",
// @taonSkipNextLineCut
codeblock32Html: "<span class=\"hljs-keyword\">const</span> t = Translation.for(\n  Taon.__FILE_RELATIVE_PATH,\n  Taon.LANG_IMPORT_MAP,\n);\n",
// @taonSkipNextLineCut
codeblock33: "t.signal\nt.$\n",
// @taonSkipNextLineCut
codeblock33Html: "t.signal\nt.$\n",
// @taonSkipNextLineCut
codeblock34: "return {\n  code: 'USER_NOT_FOUND',\n  message: t.gettext('User not found'),\n};\n",
// @taonSkipNextLineCut
codeblock34Html: "<span class=\"hljs-keyword\">return</span> {\n  <span class=\"hljs-attr\">code</span>: <span class=\"hljs-string\">&#x27;USER_NOT_FOUND&#x27;</span>,\n  <span class=\"hljs-attr\">message</span>: t.gettext(<span class=\"hljs-string\">&#x27;User not found&#x27;</span>),\n};\n",
// @taonSkipNextLineCut
codeblock35: "taon lang:extract\n",
// @taonSkipNextLineCut
codeblock35Html: "taon lang:extract\n",
// @taonSkipNextLineCut
codeblock36: "taon lang:extract",
// @taonSkipNextLineCut
codeblock37: "taon lang:extract",
// @taonSkipNextLineCut
codeblock38: ".po",
// @taonSkipNextLineCut
codeblock39: "generateTranslationsFor",
// @taonSkipNextLineCut
codeblock40: "en-US",
// @taonSkipNextLineCut
codeblock41: "pl-PL",
// @taonSkipNextLineCut
codeblock42: "de-DE",
// @taonSkipNextLineCut
codeblock43: "es-ES",
// @taonSkipNextLineCut
codeblock44: ".po",
// @taonSkipNextLineCut
codeblock45: "msgstr",
// @taonSkipNextLineCut
codeblock46: "msgid",
// @taonSkipNextLineCut
codeblock47: ".po",
// @taonSkipNextLineCut
codeblock48: "/src",
// @taonSkipNextLineCut
codeblock49: "taon lang:extract",
// @taonSkipNextLineCut
codeblock50: "package.json",
// @taonSkipNextLineCut
codeblock51: "taon.jsonc",
// @taonSkipNextLineCut
codeblock52: "/src",
// @taonSkipNextLineCut
codeblock53: "taon lang:extract\n",
// @taonSkipNextLineCut
codeblock53Html: "taon lang:extract\n",
// @taonSkipNextLineCut
codeblock54: "taon.jsonc"
  };

  headings: DocsHeading[] = [
  {
    "id": "apply-internationalization-to-the-entire-project",
    "title": "Apply Internationalization to the Entire Project",
    "level": 1
  },
  {
    "id": "1-preparation-and-supported-languages",
    "title": "1. Preparation and Supported Languages",
    "level": 2
  },
  {
    "id": "canonical-source-language",
    "title": "Canonical source language",
    "level": 3
  },
  {
    "id": "2-identify-what-requires-translation",
    "title": "2. Identify What Requires Translation",
    "level": 2
  },
  {
    "id": "what-not-to-translate",
    "title": "What NOT to translate",
    "level": 3
  },
  {
    "id": "3-frontend-internationalization",
    "title": "3. Frontend Internationalization",
    "level": 2
  },
  {
    "id": "choose-the-appropriate-translation-api",
    "title": "Choose the appropriate translation API",
    "level": 3
  },
  {
    "id": "template-translations",
    "title": "Template translations",
    "level": 3
  },
  {
    "id": "translation-parameters-and-extraction-compatibility",
    "title": "Translation parameters and extraction compatibility",
    "level": 3
  },
  {
    "id": "initialization-and-type-safety",
    "title": "Initialization and type safety",
    "level": 3
  },
  {
    "id": "4-backend-and-isomorphic-internationalization",
    "title": "4. Backend and Isomorphic Internationalization",
    "level": 2
  },
  {
    "id": "preserve-api-contracts",
    "title": "Preserve API contracts",
    "level": 3
  },
  {
    "id": "preserve-isomorphic-architecture",
    "title": "Preserve isomorphic architecture",
    "level": 3
  },
  {
    "id": "5-mandatory-translation-extraction",
    "title": "5. Mandatory Translation Extraction",
    "level": 2
  },
  {
    "id": "required-workflow",
    "title": "Required workflow",
    "level": 3
  },
  {
    "id": "6-complete-all-configured-translations",
    "title": "6. Complete All Configured Translations",
    "level": 2
  },
  {
    "id": "translation-quality-requirements",
    "title": "Translation quality requirements",
    "level": 3
  },
  {
    "id": "generated-files",
    "title": "Generated files",
    "level": 3
  },
  {
    "id": "7-scope-safety-and-systematic-execution",
    "title": "7. Scope, Safety, and Systematic Execution",
    "level": 2
  },
  {
    "id": "allowed-changes",
    "title": "Allowed changes",
    "level": 3
  },
  {
    "id": "restrictions",
    "title": "Restrictions",
    "level": 3
  },
  {
    "id": "systematic-execution",
    "title": "Systematic execution",
    "level": 3
  },
  {
    "id": "8-final-verification-and-definition-of-done",
    "title": "8. Final Verification and Definition of Done",
    "level": 2
  }
];

}

    