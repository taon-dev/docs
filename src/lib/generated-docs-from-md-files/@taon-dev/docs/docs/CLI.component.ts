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
  selector: 'app-my-docs-page-cli-md',
  templateUrl: './CLI.component.html',
  styles: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateDirective],
})
export class TaonDevDocsDocsCliMdComponent extends TaonDocsPageComponent {
  t = t.for(this);
  public baseHref: string = '/';
  public context: any = {
// @taonSkipNextLineCut
codeblock0: "taon new",
// @taonSkipNextLineCut
codeblock1: "\ntaon new my-standalone-project\n\n",
// @taonSkipNextLineCut
codeblock1Html: "\ntaon new my-standalone-project\n\n",
// @taonSkipNextLineCut
codeblock2: "\ntaon new my-standalone-project --baseline\n\n",
// @taonSkipNextLineCut
codeblock2Html: "\ntaon new my-standalone-project --baseline\n\n",
// @taonSkipNextLineCut
codeblock3: "\ntaon new my-standalone-project --docs\n\n",
// @taonSkipNextLineCut
codeblock3Html: "\ntaon new my-standalone-project --docs\n\n",
// @taonSkipNextLineCut
codeblock4: "\ntaon new my-projects-container/my-project\n\n",
// @taonSkipNextLineCut
codeblock4Html: "\ntaon new my-projects-container/my-project\n\n",
// @taonSkipNextLineCut
codeblock5: "\nmy-projects-container/\n\n└── my-project/\n\n",
// @taonSkipNextLineCut
codeblock5Html: "\nmy-projects-container/\n\n└── my-project/\n\n",
// @taonSkipNextLineCut
codeblock6: "my-container-org",
// @taonSkipNextLineCut
codeblock7: "\ntaon new @my-container-org/my-project\n\n",
// @taonSkipNextLineCut
codeblock7Html: "\ntaon new @my-container-org/my-project\n\n",
// @taonSkipNextLineCut
codeblock8: "\nmy-container-org/\n\n└── my-project/\n\n",
// @taonSkipNextLineCut
codeblock8Html: "\nmy-container-org/\n\n└── my-project/\n\n",
// @taonSkipNextLineCut
codeblock9: "./src/lib/index.ts",
// @taonSkipNextLineCut
codeblock10: "./src/cli.ts",
// @taonSkipNextLineCut
codeblock11: "./src/app.ts",
// @taonSkipNextLineCut
codeblock12: "./src/app.electron.ts",
// @taonSkipNextLineCut
codeblock13: "./src/app.vscode.ts",
// @taonSkipNextLineCut
codeblock14: "./src/app.ts",
// @taonSkipNextLineCut
codeblock15: "taon new my-docs --docs",
// @taonSkipNextLineCut
codeblock16: ".md",
// @taonSkipNextLineCut
codeblock17: "taon docs",
// @taonSkipNextLineCut
codeblock18: "taon docs",
// @taonSkipNextLineCut
codeblock19: "*.demo.ts",
// @taonSkipNextLineCut
codeblock20: "*.stories.ts",
// @taonSkipNextLineCut
codeblock21: "\ntaon build\n\n",
// @taonSkipNextLineCut
codeblock21Html: "\ntaon build\n\n",
// @taonSkipNextLineCut
codeblock22: "\ntaon b\n\n",
// @taonSkipNextLineCut
codeblock22Html: "\ntaon b\n\n",
// @taonSkipNextLineCut
codeblock23: "\ntaon clear:build\n\n",
// @taonSkipNextLineCut
codeblock23Html: "\ntaon clear:build\n\n",
// @taonSkipNextLineCut
codeblock24: "\ntaon cb\n\n",
// @taonSkipNextLineCut
codeblock24Html: "\ntaon cb\n\n",
// @taonSkipNextLineCut
codeblock25: "\ntaon build:prod\n\n",
// @taonSkipNextLineCut
codeblock25Html: "\ntaon build:prod\n\n",
// @taonSkipNextLineCut
codeblock26: "\ntaon bp\n\n",
// @taonSkipNextLineCut
codeblock26Html: "\ntaon bp\n\n",
// @taonSkipNextLineCut
codeblock27: "\ntaon build:watch\n\n",
// @taonSkipNextLineCut
codeblock27Html: "\ntaon build:watch\n\n",
// @taonSkipNextLineCut
codeblock28: "\ntaon bw\n\n",
// @taonSkipNextLineCut
codeblock28Html: "\ntaon bw\n\n",
// @taonSkipNextLineCut
codeblock29: "genTsDocsInclude:[ ]",
// @taonSkipNextLineCut
codeblock30: "taon.jsonc",
// @taonSkipNextLineCut
codeblock31: "taon build",
// @taonSkipNextLineCut
codeblock32: "\nnode_modules/my-porject/source \n\n",
// @taonSkipNextLineCut
codeblock32Html: "\nnode_modules/my-porject/<span class=\"hljs-built_in\">source</span> \n\n",
// @taonSkipNextLineCut
codeblock33: "src/lib/generated-docs-from-md-files",
// @taonSkipNextLineCut
codeblock34: "\ntaon docs\n\n",
// @taonSkipNextLineCut
codeblock34Html: "\ntaon docs\n\n",
// @taonSkipNextLineCut
codeblock35: "\ntaon d\n\n",
// @taonSkipNextLineCut
codeblock35Html: "\ntaon d\n\n",
// @taonSkipNextLineCut
codeblock36: "\ntaon app\n\n",
// @taonSkipNextLineCut
codeblock36Html: "\ntaon app\n\n",
// @taonSkipNextLineCut
codeblock37: "taon bw",
// @taonSkipNextLineCut
codeblock38: "taon an",
// @taonSkipNextLineCut
codeblock39: "taon app:normal",
// @taonSkipNextLineCut
codeblock40: "taon an",
// @taonSkipNextLineCut
codeblock41: "taon app:cloudflare",
// @taonSkipNextLineCut
codeblock42: "taon ac",
// @taonSkipNextLineCut
codeblock43: "taon app:websql",
// @taonSkipNextLineCut
codeblock44: "taon aw",
// @taonSkipNextLineCut
codeblock45: "taon app:electron",
// @taonSkipNextLineCut
codeblock46: "taon ae",
// @taonSkipNextLineCut
codeblock47: "\ntaon an\n\n",
// @taonSkipNextLineCut
codeblock47Html: "\ntaon an\n\n",
// @taonSkipNextLineCut
codeblock48: "\ntaon ac\n\n",
// @taonSkipNextLineCut
codeblock48Html: "\ntaon ac\n\n",
// @taonSkipNextLineCut
codeblock49: "\ntaon aw\n\n",
// @taonSkipNextLineCut
codeblock49Html: "\ntaon aw\n\n",
// @taonSkipNextLineCut
codeblock50: "\ntaon ae\n\n",
// @taonSkipNextLineCut
codeblock50Html: "\ntaon ae\n\n",
// @taonSkipNextLineCut
codeblock51: "taon run:android",
// @taonSkipNextLineCut
codeblock52: "taon ra",
// @taonSkipNextLineCut
codeblock53: "taon run:ios",
// @taonSkipNextLineCut
codeblock54: "taon ri",
// @taonSkipNextLineCut
codeblock55: "taon app:*",
// @taonSkipNextLineCut
codeblock56: "taon run:*",
// @taonSkipNextLineCut
codeblock57: "taon app:normal",
// @taonSkipNextLineCut
codeblock58: "\ntaon bw\n\n",
// @taonSkipNextLineCut
codeblock58Html: "\ntaon bw\n\n",
// @taonSkipNextLineCut
codeblock59: "\ntaon an\n\n",
// @taonSkipNextLineCut
codeblock59Html: "\ntaon an\n\n",
// @taonSkipNextLineCut
codeblock60: "\ntaon bw\n\n",
// @taonSkipNextLineCut
codeblock60Html: "\ntaon bw\n\n",
// @taonSkipNextLineCut
codeblock61: "\ntaon ae\n\n",
// @taonSkipNextLineCut
codeblock61Html: "\ntaon ae\n\n",
// @taonSkipNextLineCut
codeblock62: "\ntaon bw\n\n",
// @taonSkipNextLineCut
codeblock62Html: "\ntaon bw\n\n",
// @taonSkipNextLineCut
codeblock63: "taon bw\n",
// @taonSkipNextLineCut
codeblock63Html: "taon bw\n",
// @taonSkipNextLineCut
codeblock64: "taon an\n",
// @taonSkipNextLineCut
codeblock64Html: "taon an\n",
// @taonSkipNextLineCut
codeblock65: "taon ra\n",
// @taonSkipNextLineCut
codeblock65Html: "taon ra\n",
// @taonSkipNextLineCut
codeblock66: "taon ri\n",
// @taonSkipNextLineCut
codeblock66Html: "taon ri\n",
// @taonSkipNextLineCut
codeblock67: "taon run:*",
// @taonSkipNextLineCut
codeblock68: "\ntaon release\n\n",
// @taonSkipNextLineCut
codeblock68Html: "\ntaon release\n\n",
// @taonSkipNextLineCut
codeblock69: "\ntaon r\n\n",
// @taonSkipNextLineCut
codeblock69Html: "\ntaon r\n\n",
// @taonSkipNextLineCut
codeblock70: "\ntaon auto:release\n\n",
// @taonSkipNextLineCut
codeblock70Html: "\ntaon auto:release\n\n",
// @taonSkipNextLineCut
codeblock71: "taon.jsonc",
// @taonSkipNextLineCut
codeblock72: "autoReleaseConfigAllowedItems",
// @taonSkipNextLineCut
codeblock73: "\ntaon ar task-name-from-taon-jsonc\n\n",
// @taonSkipNextLineCut
codeblock73Html: "\ntaon ar task-name-from-taon-jsonc\n\n",
// @taonSkipNextLineCut
codeblock74: "\ntaon ar npm\n\n",
// @taonSkipNextLineCut
codeblock74Html: "\ntaon ar npm\n\n",
// @taonSkipNextLineCut
codeblock75: "\ntaon ar cloudflare:prod\n\n",
// @taonSkipNextLineCut
codeblock75Html: "\ntaon ar cloudflare:prod\n\n",
// @taonSkipNextLineCut
codeblock76: "\ntaon proxy ar cloudflare:prod\n\n",
// @taonSkipNextLineCut
codeblock76Html: "\ntaon proxy ar cloudflare:prod\n\n",
// @taonSkipNextLineCut
codeblock77: "\ntaon p ar cloudflare:prod\n\n",
// @taonSkipNextLineCut
codeblock77Html: "\ntaon p ar cloudflare:prod\n\n",
// @taonSkipNextLineCut
codeblock78: "npm link",
// @taonSkipNextLineCut
codeblock79: "\ntaon link\n\n",
// @taonSkipNextLineCut
codeblock79Html: "\ntaon link\n\n",
// @taonSkipNextLineCut
codeblock80: "\ntaon link:global\n\n",
// @taonSkipNextLineCut
codeblock80Html: "\ntaon link:global\n\n",
// @taonSkipNextLineCut
codeblock81: "logo.png",
// @taonSkipNextLineCut
codeblock82: "\ntaon branding\n\n",
// @taonSkipNextLineCut
codeblock82Html: "\ntaon branding\n\n",
// @taonSkipNextLineCut
codeblock83: "\ntaon refactor\n\n",
// @taonSkipNextLineCut
codeblock83Html: "\ntaon refactor\n\n",
// @taonSkipNextLineCut
codeblock84: "\ntaon sub add\n\n",
// @taonSkipNextLineCut
codeblock84Html: "\ntaon sub add\n\n",
// @taonSkipNextLineCut
codeblock85: "sub-projects",
// @taonSkipNextLineCut
codeblock86: "\nmy-taon-project/\n\n│\n\n├── src/\n\n│\n\n├── sub-projects/\n\n│   └── custom-workers/\n\n│       └── my-worker/\n\n│\n\n└── taon.jsonc\n\n",
// @taonSkipNextLineCut
codeblock86Html: "\nmy-taon-project/\n\n│\n\n├── src/\n\n│\n\n├── sub-projects/\n\n│   └── custom-workers/\n\n│       └── my-worker/\n\n│\n\n└── taon.jsonc\n\n",
// @taonSkipNextLineCut
codeblock87: "\nrimraf ./sub-projects/custom-workers/my-worker\n\n",
// @taonSkipNextLineCut
codeblock87Html: "\nrimraf ./sub-projects/custom-workers/my-worker\n\n",
// @taonSkipNextLineCut
codeblock88: "\ntaon sub deploy\n\n",
// @taonSkipNextLineCut
codeblock88Html: "\ntaon sub deploy\n\n",
// @taonSkipNextLineCut
codeblock89: "\ntaon sub dev\n\n",
// @taonSkipNextLineCut
codeblock89Html: "\ntaon sub dev\n\n",
// @taonSkipNextLineCut
codeblock90: "\ntaon ac\n\n",
// @taonSkipNextLineCut
codeblock90Html: "\ntaon ac\n\n",
// @taonSkipNextLineCut
codeblock91: "taon new",
// @taonSkipNextLineCut
codeblock92: "taon build",
// @taonSkipNextLineCut
codeblock93: "taon b",
// @taonSkipNextLineCut
codeblock94: "taon clear:build",
// @taonSkipNextLineCut
codeblock95: "taon cb",
// @taonSkipNextLineCut
codeblock96: "taon build:prod",
// @taonSkipNextLineCut
codeblock97: "taon bp",
// @taonSkipNextLineCut
codeblock98: "taon build:watch",
// @taonSkipNextLineCut
codeblock99: "taon bw",
// @taonSkipNextLineCut
codeblock100: "taon app",
// @taonSkipNextLineCut
codeblock101: "taon app:normal",
// @taonSkipNextLineCut
codeblock102: "taon an",
// @taonSkipNextLineCut
codeblock103: "taon app:cloudflare",
// @taonSkipNextLineCut
codeblock104: "taon ac",
// @taonSkipNextLineCut
codeblock105: "taon app:websql",
// @taonSkipNextLineCut
codeblock106: "taon aw",
// @taonSkipNextLineCut
codeblock107: "taon app:electron",
// @taonSkipNextLineCut
codeblock108: "taon ae",
// @taonSkipNextLineCut
codeblock109: "taon run:ios",
// @taonSkipNextLineCut
codeblock110: "taon ri",
// @taonSkipNextLineCut
codeblock111: "taon run:android",
// @taonSkipNextLineCut
codeblock112: "taon ra",
// @taonSkipNextLineCut
codeblock113: "taon release",
// @taonSkipNextLineCut
codeblock114: "taon r",
// @taonSkipNextLineCut
codeblock115: "taon auto:release",
// @taonSkipNextLineCut
codeblock116: "taon ar",
// @taonSkipNextLineCut
codeblock117: "taon link:global",
// @taonSkipNextLineCut
codeblock118: "taon branding",
// @taonSkipNextLineCut
codeblock119: "taon refactor",
// @taonSkipNextLineCut
codeblock120: "taon sub add",
// @taonSkipNextLineCut
codeblock121: "taon sub deploy",
// @taonSkipNextLineCut
codeblock122: "taon sub dev",
// @taonSkipNextLineCut
codeblock123: "taon test",
// @taonSkipNextLineCut
codeblock124: "taon spec",
// @taonSkipNextLineCut
codeblock125: "taon e2e",
// @taonSkipNextLineCut
codeblock126: "taon lint",
// @taonSkipNextLineCut
codeblock127: "taon prettier",
// @taonSkipNextLineCut
codeblock128: "taon check:port 80 443 8080",
// @taonSkipNextLineCut
codeblock129: "taon copy from-path to-path",
// @taonSkipNextLineCut
codeblock130: "taon ln from-path to-path",
// @taonSkipNextLineCut
codeblock131: "taon refresh",
// @taonSkipNextLineCut
codeblock132: "taon settings:vscode",
// @taonSkipNextLineCut
codeblock133: "taon select:java",
// @taonSkipNextLineCut
codeblock134: "taon select:tomcat",
// @taonSkipNextLineCut
codeblock135: "taon simulateDomain my-test-domain.com",
// @taonSkipNextLineCut
codeblock136: "taon hosts",
// @taonSkipNextLineCut
codeblock137: "taon soft",
// @taonSkipNextLineCut
codeblock138: "git reset --soft HEAD~1",
// @taonSkipNextLineCut
codeblock139: "taon count:commits",
// @taonSkipNextLineCut
codeblock140: "taon remove:submodules",
// @taonSkipNextLineCut
codeblock141: "taon remove:submodule my-not-wanted-git-submodules",
// @taonSkipNextLineCut
codeblock142: "taon remove:tag git-tag-name-optionally",
// @taonSkipNextLineCut
codeblock143: "taon last:tag",
// @taonSkipNextLineCut
codeblock144: "taon clone git-repo-address-to-clone",
// @taonSkipNextLineCut
codeblock145: "taon origin",
// @taonSkipNextLineCut
codeblock146: "taon remote",
// @taonSkipNextLineCut
codeblock147: "taon origin",
// @taonSkipNextLineCut
codeblock148: "taon origins",
// @taonSkipNextLineCut
codeblock149: "taon remotes",
// @taonSkipNextLineCut
codeblock150: "taon origins",
// @taonSkipNextLineCut
codeblock151: "taon rename:origin http://my-new-origin",
// @taonSkipNextLineCut
codeblock152: "taon set:origin http://my-new-origin",
// @taonSkipNextLineCut
codeblock153: "taon set:remote:ssh",
// @taonSkipNextLineCut
codeblock154: "taon set:remote:http",
// @taonSkipNextLineCut
codeblock155: "taon rebase",
// @taonSkipNextLineCut
codeblock156: "taon rebase branch-to-rebase",
// @taonSkipNextLineCut
codeblock157: "taon stash",
// @taonSkipNextLineCut
codeblock158: "taon stashall",
// @taonSkipNextLineCut
codeblock159: "taon branch",
// @taonSkipNextLineCut
codeblock160: "taon reset",
// @taonSkipNextLineCut
codeblock161: "git fetch",
// @taonSkipNextLineCut
codeblock162: "taon branch",
// @taonSkipNextLineCut
codeblock163: "taon reset my-branch",
// @taonSkipNextLineCut
codeblock164: "taon reset",
// @taonSkipNextLineCut
codeblock165: "taon reset",
// @taonSkipNextLineCut
codeblock166: "taon pull",
// @taonSkipNextLineCut
codeblock167: "taon pull:all",
// @taonSkipNextLineCut
codeblock168: "taon pull:deep",
// @taonSkipNextLineCut
codeblock169: "taon pul",
// @taonSkipNextLineCut
codeblock170: "taon pushall",
// @taonSkipNextLineCut
codeblock171: "taon pall",
// @taonSkipNextLineCut
codeblock172: "taon pushall",
// @taonSkipNextLineCut
codeblock173: "taon push",
// @taonSkipNextLineCut
codeblock174: "taon push",
// @taonSkipNextLineCut
codeblock175: "taon push:deep",
// @taonSkipNextLineCut
codeblock176: "taon pushallorigins",
// @taonSkipNextLineCut
codeblock177: "taon push",
// @taonSkipNextLineCut
codeblock178: "taon pfix JIRA-379089 JIRA-380320 proper counter message [my-lib]",
// @taonSkipNextLineCut
codeblock179: "git checkout -b bugfix/JIRA-379089-JIRA-380320--my-lib--proper-counter-message",
// @taonSkipNextLineCut
codeblock180: "git add",
// @taonSkipNextLineCut
codeblock181: "git commit -m \"fix(my-lib): proper counter message JIRA-379089 JIRA-380320\"",
// @taonSkipNextLineCut
codeblock182: "git push origin bugfix/JIRA-379089-JIRA-380320--my-lib--proper-counter-message",
// @taonSkipNextLineCut
codeblock183: "taon pf JIRA-379089 JIRA-380320 admin notification [my-lib]",
// @taonSkipNextLineCut
codeblock184: "git checkout -b feature/JIRA-379089-JIRA-380320--my-lib--admin-notification",
// @taonSkipNextLineCut
codeblock185: "git add",
// @taonSkipNextLineCut
codeblock186: "git commit -m \"feat(my-lib): admin notification JIRA-379089 JIRA-380320\"",
// @taonSkipNextLineCut
codeblock187: "git push origin feature/JIRA-379089-JIRA-380320--my-lib--admin-notification",
// @taonSkipNextLineCut
codeblock188: "taon pc JIRA-379089 update deps",
// @taonSkipNextLineCut
codeblock189: "git checkout -b chore/JIRA-379089-update-deps",
// @taonSkipNextLineCut
codeblock190: "git add",
// @taonSkipNextLineCut
codeblock191: "git commit -m \"chore: update deps JIRA-379089\"",
// @taonSkipNextLineCut
codeblock192: "git push origin  chore/JIRA-379089-update-deps",
// @taonSkipNextLineCut
codeblock193: "taon pd explained installation",
// @taonSkipNextLineCut
codeblock194: "git checkout -b docs/explained-installation",
// @taonSkipNextLineCut
codeblock195: "git add",
// @taonSkipNextLineCut
codeblock196: "git commit -m \"docs:explained installation\"",
// @taonSkipNextLineCut
codeblock197: "git push origin docs/explained-installation",
// @taonSkipNextLineCut
codeblock198: "taon ptest admin permission new use case",
// @taonSkipNextLineCut
codeblock199: "git checkout -b test/admin-permission-new-use-case",
// @taonSkipNextLineCut
codeblock200: "git add",
// @taonSkipNextLineCut
codeblock201: "git commit -m \"test: admin permission new use case\"",
// @taonSkipNextLineCut
codeblock202: "git push origin test/admin-permission-new-use-case",
// @taonSkipNextLineCut
codeblock203: "taon pstyle proper project methods",
// @taonSkipNextLineCut
codeblock204: "git checkout -b style/proper-project-methods",
// @taonSkipNextLineCut
codeblock205: "git add",
// @taonSkipNextLineCut
codeblock206: "git commit -m \"style: proper project methods\"",
// @taonSkipNextLineCut
codeblock207: "git push origin style/proper-project-methods",
// @taonSkipNextLineCut
codeblock208: "taon pref new permission module",
// @taonSkipNextLineCut
codeblock209: "git checkout -b refactor/new-permission-module",
// @taonSkipNextLineCut
codeblock210: "git add",
// @taonSkipNextLineCut
codeblock211: "git commit -m \"refactor: new permission module\"",
// @taonSkipNextLineCut
codeblock212: "git push origin refactor/new-permission-module",
// @taonSkipNextLineCut
codeblock213: "taon prelease",
// @taonSkipNextLineCut
codeblock214: "git checkout -b release/version-v1-2-3",
// @taonSkipNextLineCut
codeblock215: "git add",
// @taonSkipNextLineCut
codeblock216: "git commit -m \"release: version v1.2.3\"",
// @taonSkipNextLineCut
codeblock217: "git push origin release/version-1-2-3"
  };

  headings: DocsHeading[] = [
  {
    "id": "taon-cli-developer-guide",
    "title": "Taon CLI — Developer Guide",
    "level": 1
  },
  {
    "id": "1-creating-projects",
    "title": "1. Creating Projects",
    "level": 2
  },
  {
    "id": "standalone-project",
    "title": "Standalone Project",
    "level": 3
  },
  {
    "id": "standalone-project-with-admin-backoffice",
    "title": "Standalone Project with Admin Backoffice",
    "level": 3
  },
  {
    "id": "documentation-project",
    "title": "Documentation Project",
    "level": 3
  },
  {
    "id": "container-with-a-child-project",
    "title": "Container with a Child Project",
    "level": 3
  },
  {
    "id": "organization-container",
    "title": "Organization Container",
    "level": 3
  },
  {
    "id": "2-supported-build-artifacts",
    "title": "2. Supported Build Artifacts",
    "level": 2
  },
  {
    "id": "documentation",
    "title": "Documentation",
    "level": 3
  },
  {
    "id": "3-building-projects",
    "title": "3. Building Projects",
    "level": 2
  },
  {
    "id": "development-build",
    "title": "Development Build",
    "level": 3
  },
  {
    "id": "clean-development-build",
    "title": "Clean Development Build",
    "level": 3
  },
  {
    "id": "production-build",
    "title": "Production Build",
    "level": 3
  },
  {
    "id": "watch-build",
    "title": "Watch Build",
    "level": 3
  },
  {
    "id": "docs-extract",
    "title": "Docs extract",
    "level": 3
  },
  {
    "id": "4-running-applications",
    "title": "4. Running Applications",
    "level": 2
  },
  {
    "id": "application-commands",
    "title": "Application Commands",
    "level": 3
  },
  {
    "id": "normal-web-application",
    "title": "Normal Web Application",
    "level": 3
  },
  {
    "id": "cloudflare-development",
    "title": "Cloudflare Development",
    "level": 3
  },
  {
    "id": "websql-development",
    "title": "WebSQL Development",
    "level": 3
  },
  {
    "id": "electron-development",
    "title": "Electron Development",
    "level": 3
  },
  {
    "id": "native-mobile-development-android-and-ios",
    "title": "Native Mobile Development (Android and iOS)",
    "level": 3
  },
  {
    "id": "5-recommended-development-workflows",
    "title": "5. Recommended Development Workflows",
    "level": 2
  },
  {
    "id": "scenario-1-web-application-and-npm-library",
    "title": "Scenario 1: Web Application and NPM Library",
    "level": 3
  },
  {
    "id": "scenario-2-electron-application-and-npm-library",
    "title": "Scenario 2: Electron Application and NPM Library",
    "level": 3
  },
  {
    "id": "scenario-3-vs-code-extension-and-npm-library",
    "title": "Scenario 3: VS Code Extension and NPM Library",
    "level": 3
  },
  {
    "id": "scenario-4-native-mobile-application-and-npm-library",
    "title": "Scenario 4: Native Mobile Application and NPM Library",
    "level": 3
  },
  {
    "id": "6-releasing-projects",
    "title": "6. Releasing Projects",
    "level": 2
  },
  {
    "id": "interactive-release-menu",
    "title": "Interactive Release Menu",
    "level": 3
  },
  {
    "id": "automated-releases",
    "title": "Automated Releases",
    "level": 3
  },
  {
    "id": "npm-release",
    "title": "NPM Release",
    "level": 3
  },
  {
    "id": "cloudflare-production-release",
    "title": "Cloudflare Production Release",
    "level": 3
  },
  {
    "id": "auto-release-and-watch-build-at-the-same-time",
    "title": "Auto-release and watch build at the same time",
    "level": 3
  },
  {
    "id": "7-linking-projects-and-cli-tools",
    "title": "7. Linking Projects and CLI Tools",
    "level": 2
  },
  {
    "id": "interactive-linking",
    "title": "Interactive Linking",
    "level": 3
  },
  {
    "id": "global-development-linking",
    "title": "Global Development Linking",
    "level": 3
  },
  {
    "id": "8-branding-and-pwa-assets",
    "title": "8. Branding and PWA Assets",
    "level": 2
  },
  {
    "id": "9-automated-code-refactoring",
    "title": "9. Automated Code Refactoring",
    "level": 2
  },
  {
    "id": "10-cloudflare-subprojects",
    "title": "10. Cloudflare Subprojects",
    "level": 2
  },
  {
    "id": "add-a-subproject",
    "title": "Add a Subproject",
    "level": 3
  },
  {
    "id": "example-structure",
    "title": "Example Structure",
    "level": 3
  },
  {
    "id": "remove-a-subproject",
    "title": "Remove a Subproject",
    "level": 3
  },
  {
    "id": "deploy-subprojects-manually",
    "title": "Deploy Subprojects Manually",
    "level": 3
  },
  {
    "id": "local-cloudflare-worker-development",
    "title": "Local Cloudflare Worker Development",
    "level": 3
  },
  {
    "id": "11-quick-command-reference",
    "title": "11. Quick Command Reference",
    "level": 2
  },
  {
    "id": "summary",
    "title": "Summary",
    "level": 2
  },
  {
    "id": "os",
    "title": "Os",
    "level": 2
  },
  {
    "id": "java-tomcat",
    "title": "java & tomcat",
    "level": 3
  },
  {
    "id": "etc-host",
    "title": "/etc/host",
    "level": 3
  },
  {
    "id": "git",
    "title": "Git",
    "level": 2
  },
  {
    "id": "handy-shortcuts",
    "title": "Handy shortcuts",
    "level": 3
  },
  {
    "id": "remotes",
    "title": "Remotes",
    "level": 3
  },
  {
    "id": "rebase",
    "title": "Rebase",
    "level": 3
  },
  {
    "id": "stash",
    "title": "Stash",
    "level": 3
  },
  {
    "id": "reset-change-branch",
    "title": "Reset + change branch",
    "level": 3
  },
  {
    "id": "pull-pull",
    "title": "Pull & Pull",
    "level": 3
  },
  {
    "id": "smart-conventional-commits-branching",
    "title": "Smart Conventional Commits Branching",
    "level": 3
  }
];

}

    