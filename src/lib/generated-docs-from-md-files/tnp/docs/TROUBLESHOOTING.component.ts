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
  selector: 'app-my-docs-page-troubleshooting-md',
  templateUrl: './TROUBLESHOOTING.component.html',
  styles: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateDirective],
})
export class TnpDocsTroubleshootingMdComponent extends TaonDocsPageComponent {
  t = t.for(this);
  public baseHref: string = '/';
  public context: any = {
// @taonSkipNextLineCut
codeblock0: "taon cloud --restart\n",
// @taonSkipNextLineCut
codeblock0Html: "taon cloud --restart\n",
// @taonSkipNextLineCut
codeblock1: "taon app:normal \n",
// @taonSkipNextLineCut
codeblock1Html: "taon app:normal \n",
// @taonSkipNextLineCut
codeblock2: "taon app:(normal|cloudflare|electron)",
// @taonSkipNextLineCut
codeblock3: "taon check\n",
// @taonSkipNextLineCut
codeblock3Html: "taon check\n",
// @taonSkipNextLineCut
codeblock4: "cloudflare:prod",
// @taonSkipNextLineCut
codeblock5: "taon ar cloudflare:prod --release.clearDb\n",
// @taonSkipNextLineCut
codeblock5Html: "taon ar cloudflare:prod --release.clearDb\n"
  };

  headings: DocsHeading[] = [
  {
    "id": "troubleshooting",
    "title": "Troubleshooting",
    "level": 1
  },
  {
    "id": "1-syncing-project-build-fails",
    "title": "1. Syncing project build fails",
    "level": 2
  },
  {
    "id": "2-ui-changes-not-reflected",
    "title": "2. UI changes not reflected",
    "level": 2
  },
  {
    "id": "3-mobile-development-commands-fails",
    "title": "3. Mobile development commands fails",
    "level": 2
  },
  {
    "id": "4-i-want-to-clear-whole-db-on-cloudflare-worker-with-my-new-deploy",
    "title": "4. I want to clear whole db on cloudflare worker with my new deploy",
    "level": 2
  }
];

}

    