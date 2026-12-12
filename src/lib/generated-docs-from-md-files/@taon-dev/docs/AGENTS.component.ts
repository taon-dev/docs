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
  selector: 'app-my-docs-page-agents-md',
  templateUrl: './AGENTS.component.html',
  styles: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateDirective],
})
export class TaonDevDocsAgentsMdComponent extends TaonDocsPageComponent {
  t = t.for(this);
  public baseHref: string = '/';
  public context: any = {
// @taonSkipNextLineCut
codeblock0: "taon.jsonc",
// @taonSkipNextLineCut
codeblock1: "container",
// @taonSkipNextLineCut
codeblock2: "linked-projects.json",
// @taonSkipNextLineCut
codeblock3: "relativeClonePath",
// @taonSkipNextLineCut
codeblock4: "isomorphic-lib",
// @taonSkipNextLineCut
codeblock5: "src/",
// @taonSkipNextLineCut
codeblock6: "src/",
// @taonSkipNextLineCut
codeblock7: ".ai",
// @taonSkipNextLineCut
codeblock8: "taon init",
// @taonSkipNextLineCut
codeblock9: ".ai",
// @taonSkipNextLineCut
codeblock10: "src/",
// @taonSkipNextLineCut
codeblock11: ".ai",
// @taonSkipNextLineCut
codeblock12: "src/",
// @taonSkipNextLineCut
codeblock13: "src/",
// @taonSkipNextLineCut
codeblock14: "linked-projects.json",
// @taonSkipNextLineCut
codeblock15: "taon prettier",
// @taonSkipNextLineCut
codeblock16: "taon lint",
// @taonSkipNextLineCut
codeblock17: "taon prettier",
// @taonSkipNextLineCut
codeblock18: "taon lint",
// @taonSkipNextLineCut
codeblock19: "taon.jsonc",
// @taonSkipNextLineCut
codeblock20: "linked-projects.json"
  };

  headings: DocsHeading[] = [
  {
    "id": "taon-project-instructions",
    "title": "Taon Project Instructions",
    "level": 1
  },
  {
    "id": "project-discovery",
    "title": "Project Discovery",
    "level": 2
  },
  {
    "id": "container-project-container",
    "title": "Container project (container)",
    "level": 3
  },
  {
    "id": "standalone-project-isomorphic-lib",
    "title": "Standalone project (isomorphic-lib)",
    "level": 3
  },
  {
    "id": "project-initialization",
    "title": "Project Initialization",
    "level": 2
  },
  {
    "id": "core-development-rules",
    "title": "Core Development Rules",
    "level": 2
  },
  {
    "id": "references",
    "title": "References",
    "level": 2
  },
  {
    "id": "existing-code-and-reusable-functionality",
    "title": "Existing Code and Reusable Functionality",
    "level": 2
  },
  {
    "id": "runtime-compatibility",
    "title": "Runtime Compatibility",
    "level": 2
  },
  {
    "id": "translation-maintenance",
    "title": "Translation Maintenance",
    "level": 2
  },
  {
    "id": "implementation-verification",
    "title": "Implementation Verification",
    "level": 2
  },
  {
    "id": "working-principle",
    "title": "Working Principle",
    "level": 2
  }
];

}

    