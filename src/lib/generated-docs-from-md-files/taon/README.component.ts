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
  selector: 'app-my-docs-page-readme-md',
  templateUrl: './README.component.html',
  styles: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateDirective],
})
export class TaonReadmeMdComponent extends TaonDocsPageComponent {
  t = t.for(this);
  public baseHref: string = '/';
  public context: any = {
// @taonSkipNextLineCut
codeblock0: "echo fs.inotify.max_user_watches=1048576 | sudo tee /etc/sysctl.d/99-taon.conf\nsudo sysctl --system\n",
// @taonSkipNextLineCut
codeblock0Html: "<span class=\"hljs-built_in\">echo</span> fs.inotify.max_user_watches=1048576 | sudo tee /etc/sysctl.d/99-taon.conf\nsudo sysctl --system\n",
// @taonSkipNextLineCut
codeblock1: "sysctl fs.inotify.max_user_watches\n",
// @taonSkipNextLineCut
codeblock1Html: "sysctl fs.inotify.max_user_watches\n",
// @taonSkipNextLineCut
codeblock2: "npm i -g taon\n",
// @taonSkipNextLineCut
codeblock2Html: "npm i -g taon\n",
// @taonSkipNextLineCut
codeblock3: "SHARP_IGNORE_GLOBAL_LIBVIPS=1 npm i -g taon\n",
// @taonSkipNextLineCut
codeblock3Html: "SHARP_IGNORE_GLOBAL_LIBVIPS=1 npm i -g taon\n",
// @taonSkipNextLineCut
codeblock4: "taon sync \n",
// @taonSkipNextLineCut
codeblock4Html: "taon sync \n",
// @taonSkipNextLineCut
codeblock5: "npm i -g taon@19",
// @taonSkipNextLineCut
codeblock6: "taon sync",
// @taonSkipNextLineCut
codeblock7: "npm uninstall -g taon\nrm -rf ~/.taon  # taon local repositories, databases, settings, caches.\n",
// @taonSkipNextLineCut
codeblock7Html: "npm uninstall -g taon\nrm -rf ~/.taon  <span class=\"hljs-comment\"># taon local repositories, databases, settings, caches.</span>\n",
// @taonSkipNextLineCut
codeblock8: "4.1.2",
// @taonSkipNextLineCut
codeblock9: "3.0.2"
  };

  headings: DocsHeading[] = [
  {
    "id": "taon-framework-cli-cloud",
    "title": "Taon Framework/CLI/Cloud",
    "level": 1
  },
  {
    "id": "what-is-taon",
    "title": "What is Taon?",
    "level": 2
  },
  {
    "id": "supported-application-and-library-types",
    "title": "Supported application and library types",
    "level": 3
  },
  {
    "id": "database-support",
    "title": "Database support",
    "level": 3
  },
  {
    "id": "status-legend",
    "title": "Status legend",
    "level": 3
  },
  {
    "id": "initial-requirements-for-taon",
    "title": "Initial requirements for Taon",
    "level": 2
  },
  {
    "id": "supported-os-es",
    "title": "Supported OS-es:",
    "level": 2
  },
  {
    "id": "supported-editors",
    "title": "Supported editors",
    "level": 2
  },
  {
    "id": "required-version-of-nodejs",
    "title": "Required version of NodeJS",
    "level": 2
  },
  {
    "id": "how-to-install-taon",
    "title": "How to install taon",
    "level": 2
  },
  {
    "id": "how-to-update-taon-s-core-container",
    "title": "How to update Taon's core container",
    "level": 2
  },
  {
    "id": "how-to-uninstall-taon-from-local-machine",
    "title": "How to uninstall taon from local machine",
    "level": 2
  },
  {
    "id": "taon-ecosystem-repositories",
    "title": "Taon Ecosystem Repositories",
    "level": 2
  },
  {
    "id": "global-npm-dependencies-installed-with-taon",
    "title": "Global npm dependencies installed with taon",
    "level": 2
  }
];

}

    