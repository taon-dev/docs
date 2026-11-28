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
  selector: 'app-my-docs-page-testing-md',
  templateUrl: './testing.component.html',
  styles: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateDirective],
})
export class IsomorphicLibV21AiRulesTestingMdComponent extends TaonDocsPageComponent {
  t = t.for(this);
  public baseHref: string = '/';
  public context: any = {
// @taonSkipNextLineCut
codeblock0: "src/",
// @taonSkipNextLineCut
codeblock1: "*.test.ts",
// @taonSkipNextLineCut
codeblock2: "taon test",
// @taonSkipNextLineCut
codeblock3: "*.spec.ts",
// @taonSkipNextLineCut
codeblock4: "taon spec",
// @taonSkipNextLineCut
codeblock5: "*.e2e.ts",
// @taonSkipNextLineCut
codeblock6: "taon e2e",
// @taonSkipNextLineCut
codeblock7: "*.test.ts",
// @taonSkipNextLineCut
codeblock8: "taon test\n",
// @taonSkipNextLineCut
codeblock8Html: "taon <span class=\"hljs-built_in\">test</span>\n",
// @taonSkipNextLineCut
codeblock9: "*.spec.ts",
// @taonSkipNextLineCut
codeblock10: "TestBed",
// @taonSkipNextLineCut
codeblock11: "taon spec\n",
// @taonSkipNextLineCut
codeblock11Html: "taon spec\n",
// @taonSkipNextLineCut
codeblock12: "taon e2e",
// @taonSkipNextLineCut
codeblock13: "*.e2e.ts",
// @taonSkipNextLineCut
codeblock14: "sql.js",
// @taonSkipNextLineCut
codeblock15: "taon test",
// @taonSkipNextLineCut
codeblock16: "taon spec",
// @taonSkipNextLineCut
codeblock17: "taon init",
// @taonSkipNextLineCut
codeblock18: "*.test.ts",
// @taonSkipNextLineCut
codeblock19: "*.spec.ts"
  };

  headings: DocsHeading[] = [
  {
    "id": "testing",
    "title": "Testing",
    "level": 1
  },
  {
    "id": "test-types",
    "title": "Test types",
    "level": 2
  },
  {
    "id": "unit-tests",
    "title": "Unit tests",
    "level": 3
  },
  {
    "id": "angular-integration-and-component-tests",
    "title": "Angular integration and component tests",
    "level": 3
  },
  {
    "id": "end-to-end-tests",
    "title": "End-to-end tests",
    "level": 3
  },
  {
    "id": "run-tests-from-vs-code",
    "title": "Run tests from VS Code",
    "level": 2
  }
];

}

    