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
  selector: 'app-my-docs-page-translate-po-files-and-fix-typos-md',
  templateUrl: './translate-po-files-and-fix-typos.component.html',
  styles: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateDirective],
})
export class IsomorphicLibV21DocsUsefullPromptsTranslatePoFilesAndFixTyposMdComponent extends TaonDocsPageComponent {
  t = t.for(this);
  public baseHref: string = '/';
  public context: any = {
// @taonSkipNextLineCut
codeblock0: "taon.jsonc",
// @taonSkipNextLineCut
codeblock1: "generateTranslationsFor",
// @taonSkipNextLineCut
codeblock2: "taon.jsonc",
// @taonSkipNextLineCut
codeblock3: "\"generateTranslationsFor\": [\"en-US\", \"pl-PL\", \"de-DE\"]\n",
// @taonSkipNextLineCut
codeblock4: ".po",
// @taonSkipNextLineCut
codeblock5: "taon.jsonc",
// @taonSkipNextLineCut
codeblock6: "generateTranslationsFor",
// @taonSkipNextLineCut
codeblock7: ".po",
// @taonSkipNextLineCut
codeblock8: "[[ username ]]",
// @taonSkipNextLineCut
codeblock9: "msgid \"Project [[ projectName ]] was deleted\"\nmsgstr \"Projekt [[ projectName ]] został usunięty\"\n",
// @taonSkipNextLineCut
codeblock10: ".po",
// @taonSkipNextLineCut
codeblock11: ".ts",
// @taonSkipNextLineCut
codeblock12: ".html",
// @taonSkipNextLineCut
codeblock13: "/src",
// @taonSkipNextLineCut
codeblock14: ".ts",
// @taonSkipNextLineCut
codeblock15: ".html",
// @taonSkipNextLineCut
codeblock16: "taon lang:extract\n",
// @taonSkipNextLineCut
codeblock16Html: "taon lang:extract\n",
// @taonSkipNextLineCut
codeblock17: ".po",
// @taonSkipNextLineCut
codeblock18: "taon lang:extract",
// @taonSkipNextLineCut
codeblock19: ".po",
// @taonSkipNextLineCut
codeblock20: "msgid",
// @taonSkipNextLineCut
codeblock21: ".po",
// @taonSkipNextLineCut
codeblock22: "generateTranslationsFor",
// @taonSkipNextLineCut
codeblock23: ".ts",
// @taonSkipNextLineCut
codeblock24: "/src",
// @taonSkipNextLineCut
codeblock25: ".html",
// @taonSkipNextLineCut
codeblock26: "/src",
// @taonSkipNextLineCut
codeblock27: "taon lang:extract",
// @taonSkipNextLineCut
codeblock28: "taon.jsonc",
// @taonSkipNextLineCut
codeblock29: "package.json",
// @taonSkipNextLineCut
codeblock30: "taon.jsonc",
// @taonSkipNextLineCut
codeblock31: ".po",
// @taonSkipNextLineCut
codeblock32: "taon lang:extract"
  };

  headings: DocsHeading[] = [
  {
    "id": "review-and-fix-project-translations",
    "title": "Review and Fix Project Translations",
    "level": 1
  },
  {
    "id": "1-determine-supported-languages",
    "title": "1. Determine Supported Languages",
    "level": 2
  },
  {
    "id": "2-review-translation-catalogs",
    "title": "2. Review Translation Catalogs",
    "level": 2
  },
  {
    "id": "3-preserve-translation-syntax",
    "title": "3. Preserve Translation Syntax",
    "level": 2
  },
  {
    "id": "4-review-translatable-source-strings",
    "title": "4. Review Translatable Source Strings",
    "level": 2
  },
  {
    "id": "5-mandatory-translation-extraction",
    "title": "5. Mandatory Translation Extraction",
    "level": 2
  },
  {
    "id": "6-preserve-existing-translations",
    "title": "6. Preserve Existing Translations",
    "level": 2
  },
  {
    "id": "7-allowed-files",
    "title": "7. Allowed Files",
    "level": 2
  },
  {
    "id": "8-definition-of-done",
    "title": "8. Definition of Done",
    "level": 2
  }
];

}

    