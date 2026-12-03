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
codeblock1: "taon new my-standalone-project\n",
// @taonSkipNextLineCut
codeblock1Html: "taon new my-standalone-project\n",
// @taonSkipNextLineCut
codeblock2: "taon new my-standalone-project --baseline\n",
// @taonSkipNextLineCut
codeblock2Html: "taon new my-standalone-project --baseline\n",
// @taonSkipNextLineCut
codeblock3: "taon new my-standalone-project --docs\n",
// @taonSkipNextLineCut
codeblock3Html: "taon new my-standalone-project --docs\n",
// @taonSkipNextLineCut
codeblock4: "taon new my-projects-container/my-project\n",
// @taonSkipNextLineCut
codeblock4Html: "taon new my-projects-container/my-project\n",
// @taonSkipNextLineCut
codeblock5: "my-projects-container/\n└── my-project/\n",
// @taonSkipNextLineCut
codeblock5Html: "my-projects-container/\n└── my-project/\n",
// @taonSkipNextLineCut
codeblock6: "my-container-org",
// @taonSkipNextLineCut
codeblock7: "taon new @my-container-org/my-project\n",
// @taonSkipNextLineCut
codeblock7Html: "taon new @my-container-org/my-project\n",
// @taonSkipNextLineCut
codeblock8: "my-container-org/\n└── my-project/\n",
// @taonSkipNextLineCut
codeblock8Html: "my-container-org/\n└── my-project/\n",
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
codeblock14: "./src/app.mobile.ts",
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
codeblock21: "taon build\n",
// @taonSkipNextLineCut
codeblock21Html: "taon build\n",
// @taonSkipNextLineCut
codeblock22: "taon b\n",
// @taonSkipNextLineCut
codeblock22Html: "taon b\n",
// @taonSkipNextLineCut
codeblock23: "taon clear:build\n",
// @taonSkipNextLineCut
codeblock23Html: "taon clear:build\n",
// @taonSkipNextLineCut
codeblock24: "taon cb\n",
// @taonSkipNextLineCut
codeblock24Html: "taon cb\n",
// @taonSkipNextLineCut
codeblock25: "taon build:prod\n",
// @taonSkipNextLineCut
codeblock25Html: "taon build:prod\n",
// @taonSkipNextLineCut
codeblock26: "taon bp\n",
// @taonSkipNextLineCut
codeblock26Html: "taon bp\n",
// @taonSkipNextLineCut
codeblock27: "taon build:watch\n",
// @taonSkipNextLineCut
codeblock27Html: "taon build:watch\n",
// @taonSkipNextLineCut
codeblock28: "taon bw\n",
// @taonSkipNextLineCut
codeblock28Html: "taon bw\n",
// @taonSkipNextLineCut
codeblock29: "genTsDocsInclude:[ ]",
// @taonSkipNextLineCut
codeblock30: "taon.jsonc",
// @taonSkipNextLineCut
codeblock31: "taon build",
// @taonSkipNextLineCut
codeblock32: "node_modules/my-porject/source \n",
// @taonSkipNextLineCut
codeblock32Html: "node_modules/my-porject/<span class=\"hljs-built_in\">source</span> \n",
// @taonSkipNextLineCut
codeblock33: "src/lib/generated-docs-from-md-files",
// @taonSkipNextLineCut
codeblock34: "taon docs\n",
// @taonSkipNextLineCut
codeblock34Html: "taon docs\n",
// @taonSkipNextLineCut
codeblock35: "taon d\n",
// @taonSkipNextLineCut
codeblock35Html: "taon d\n",
// @taonSkipNextLineCut
codeblock36: "taon app\n",
// @taonSkipNextLineCut
codeblock36Html: "taon app\n",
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
codeblock47: "taon an\n",
// @taonSkipNextLineCut
codeblock47Html: "taon an\n",
// @taonSkipNextLineCut
codeblock48: "taon ac\n",
// @taonSkipNextLineCut
codeblock48Html: "taon ac\n",
// @taonSkipNextLineCut
codeblock49: "taon aw\n",
// @taonSkipNextLineCut
codeblock49Html: "taon aw\n",
// @taonSkipNextLineCut
codeblock50: "taon ae\n",
// @taonSkipNextLineCut
codeblock50Html: "taon ae\n",
// @taonSkipNextLineCut
codeblock51: "taon bw\n",
// @taonSkipNextLineCut
codeblock51Html: "taon bw\n",
// @taonSkipNextLineCut
codeblock52: "taon an\n",
// @taonSkipNextLineCut
codeblock52Html: "taon an\n",
// @taonSkipNextLineCut
codeblock53: "taon bw\n",
// @taonSkipNextLineCut
codeblock53Html: "taon bw\n",
// @taonSkipNextLineCut
codeblock54: "taon ae\n",
// @taonSkipNextLineCut
codeblock54Html: "taon ae\n",
// @taonSkipNextLineCut
codeblock55: "taon bw\n",
// @taonSkipNextLineCut
codeblock55Html: "taon bw\n",
// @taonSkipNextLineCut
codeblock56: "taon release\n",
// @taonSkipNextLineCut
codeblock56Html: "taon release\n",
// @taonSkipNextLineCut
codeblock57: "taon r\n",
// @taonSkipNextLineCut
codeblock57Html: "taon r\n",
// @taonSkipNextLineCut
codeblock58: "taon auto:release\n",
// @taonSkipNextLineCut
codeblock58Html: "taon auto:release\n",
// @taonSkipNextLineCut
codeblock59: "taon.jsonc",
// @taonSkipNextLineCut
codeblock60: "autoReleaseConfigAllowedItems",
// @taonSkipNextLineCut
codeblock61: "taon ar task-name-from-taon-jsonc\n",
// @taonSkipNextLineCut
codeblock61Html: "taon ar task-name-from-taon-jsonc\n",
// @taonSkipNextLineCut
codeblock62: "taon ar npm\n",
// @taonSkipNextLineCut
codeblock62Html: "taon ar npm\n",
// @taonSkipNextLineCut
codeblock63: "taon ar cloudflare:prod\n",
// @taonSkipNextLineCut
codeblock63Html: "taon ar cloudflare:prod\n",
// @taonSkipNextLineCut
codeblock64: "taon proxy ar cloudflare:prod\n",
// @taonSkipNextLineCut
codeblock64Html: "taon proxy ar cloudflare:prod\n",
// @taonSkipNextLineCut
codeblock65: "taon p ar cloudflare:prod\n",
// @taonSkipNextLineCut
codeblock65Html: "taon p ar cloudflare:prod\n",
// @taonSkipNextLineCut
codeblock66: "npm link",
// @taonSkipNextLineCut
codeblock67: "taon link\n",
// @taonSkipNextLineCut
codeblock67Html: "taon link\n",
// @taonSkipNextLineCut
codeblock68: "taon link:global\n",
// @taonSkipNextLineCut
codeblock68Html: "taon link:global\n",
// @taonSkipNextLineCut
codeblock69: "logo.png",
// @taonSkipNextLineCut
codeblock70: "taon branding\n",
// @taonSkipNextLineCut
codeblock70Html: "taon branding\n",
// @taonSkipNextLineCut
codeblock71: "taon refactor\n",
// @taonSkipNextLineCut
codeblock71Html: "taon refactor\n",
// @taonSkipNextLineCut
codeblock72: "taon sub add\n",
// @taonSkipNextLineCut
codeblock72Html: "taon sub add\n",
// @taonSkipNextLineCut
codeblock73: "sub-projects",
// @taonSkipNextLineCut
codeblock74: "my-taon-project/\n│\n├── src/\n│\n├── sub-projects/\n│   └── custom-workers/\n│       └── my-worker/\n│\n└── taon.jsonc\n",
// @taonSkipNextLineCut
codeblock74Html: "my-taon-project/\n│\n├── src/\n│\n├── sub-projects/\n│   └── custom-workers/\n│       └── my-worker/\n│\n└── taon.jsonc\n",
// @taonSkipNextLineCut
codeblock75: "rimraf ./sub-projects/custom-workers/my-worker\n",
// @taonSkipNextLineCut
codeblock75Html: "rimraf ./sub-projects/custom-workers/my-worker\n",
// @taonSkipNextLineCut
codeblock76: "taon sub deploy\n",
// @taonSkipNextLineCut
codeblock76Html: "taon sub deploy\n",
// @taonSkipNextLineCut
codeblock77: "taon sub dev\n",
// @taonSkipNextLineCut
codeblock77Html: "taon sub dev\n",
// @taonSkipNextLineCut
codeblock78: "taon ac\n",
// @taonSkipNextLineCut
codeblock78Html: "taon ac\n",
// @taonSkipNextLineCut
codeblock79: "taon new",
// @taonSkipNextLineCut
codeblock80: "taon build",
// @taonSkipNextLineCut
codeblock81: "taon b",
// @taonSkipNextLineCut
codeblock82: "taon clear:build",
// @taonSkipNextLineCut
codeblock83: "taon cb",
// @taonSkipNextLineCut
codeblock84: "taon build:prod",
// @taonSkipNextLineCut
codeblock85: "taon bp",
// @taonSkipNextLineCut
codeblock86: "taon build:watch",
// @taonSkipNextLineCut
codeblock87: "taon bw",
// @taonSkipNextLineCut
codeblock88: "taon app",
// @taonSkipNextLineCut
codeblock89: "taon app:normal",
// @taonSkipNextLineCut
codeblock90: "taon an",
// @taonSkipNextLineCut
codeblock91: "taon app:cloudflare",
// @taonSkipNextLineCut
codeblock92: "taon ac",
// @taonSkipNextLineCut
codeblock93: "taon app:websql",
// @taonSkipNextLineCut
codeblock94: "taon aw",
// @taonSkipNextLineCut
codeblock95: "taon app:electron",
// @taonSkipNextLineCut
codeblock96: "taon ae",
// @taonSkipNextLineCut
codeblock97: "taon release",
// @taonSkipNextLineCut
codeblock98: "taon r",
// @taonSkipNextLineCut
codeblock99: "taon auto:release",
// @taonSkipNextLineCut
codeblock100: "taon ar",
// @taonSkipNextLineCut
codeblock101: "taon link:global",
// @taonSkipNextLineCut
codeblock102: "taon branding",
// @taonSkipNextLineCut
codeblock103: "taon refactor",
// @taonSkipNextLineCut
codeblock104: "taon sub add",
// @taonSkipNextLineCut
codeblock105: "taon sub deploy",
// @taonSkipNextLineCut
codeblock106: "taon sub dev",
// @taonSkipNextLineCut
codeblock107: "taon test",
// @taonSkipNextLineCut
codeblock108: "taon spec",
// @taonSkipNextLineCut
codeblock109: "taon e2e",
// @taonSkipNextLineCut
codeblock110: "taon lint",
// @taonSkipNextLineCut
codeblock111: "taon prettier",
// @taonSkipNextLineCut
codeblock112: "taon check:port 80 443 8080",
// @taonSkipNextLineCut
codeblock113: "taon copy from-path to-path",
// @taonSkipNextLineCut
codeblock114: "taon ln from-path to-path",
// @taonSkipNextLineCut
codeblock115: "taon refresh",
// @taonSkipNextLineCut
codeblock116: "taon settings:vscode",
// @taonSkipNextLineCut
codeblock117: "taon select:java",
// @taonSkipNextLineCut
codeblock118: "taon select:tomcat",
// @taonSkipNextLineCut
codeblock119: "taon simulateDomain my-test-domain.com",
// @taonSkipNextLineCut
codeblock120: "taon hosts",
// @taonSkipNextLineCut
codeblock121: "taon soft",
// @taonSkipNextLineCut
codeblock122: "git reset --soft HEAD~1",
// @taonSkipNextLineCut
codeblock123: "taon count:commits",
// @taonSkipNextLineCut
codeblock124: "taon remove:submodules",
// @taonSkipNextLineCut
codeblock125: "taon remove:submodule my-not-wanted-git-submodules",
// @taonSkipNextLineCut
codeblock126: "taon remove:tag git-tag-name-optionally",
// @taonSkipNextLineCut
codeblock127: "taon last:tag",
// @taonSkipNextLineCut
codeblock128: "taon clone git-repo-address-to-clone",
// @taonSkipNextLineCut
codeblock129: "taon origin",
// @taonSkipNextLineCut
codeblock130: "taon remote",
// @taonSkipNextLineCut
codeblock131: "taon origin",
// @taonSkipNextLineCut
codeblock132: "taon origins",
// @taonSkipNextLineCut
codeblock133: "taon remotes",
// @taonSkipNextLineCut
codeblock134: "taon origins",
// @taonSkipNextLineCut
codeblock135: "taon rename:origin http://my-new-origin",
// @taonSkipNextLineCut
codeblock136: "taon set:origin http://my-new-origin",
// @taonSkipNextLineCut
codeblock137: "taon set:remote:ssh",
// @taonSkipNextLineCut
codeblock138: "taon set:remote:http",
// @taonSkipNextLineCut
codeblock139: "taon rebase",
// @taonSkipNextLineCut
codeblock140: "taon rebase branch-to-rebase",
// @taonSkipNextLineCut
codeblock141: "taon stash",
// @taonSkipNextLineCut
codeblock142: "taon stashall",
// @taonSkipNextLineCut
codeblock143: "taon branch",
// @taonSkipNextLineCut
codeblock144: "taon reset",
// @taonSkipNextLineCut
codeblock145: "git fetch",
// @taonSkipNextLineCut
codeblock146: "taon branch",
// @taonSkipNextLineCut
codeblock147: "taon reset my-branch",
// @taonSkipNextLineCut
codeblock148: "taon reset",
// @taonSkipNextLineCut
codeblock149: "taon reset",
// @taonSkipNextLineCut
codeblock150: "taon pull",
// @taonSkipNextLineCut
codeblock151: "taon pull:all",
// @taonSkipNextLineCut
codeblock152: "taon pull:deep",
// @taonSkipNextLineCut
codeblock153: "taon pul",
// @taonSkipNextLineCut
codeblock154: "taon pushall",
// @taonSkipNextLineCut
codeblock155: "taon pall",
// @taonSkipNextLineCut
codeblock156: "taon pushall",
// @taonSkipNextLineCut
codeblock157: "taon push",
// @taonSkipNextLineCut
codeblock158: "taon push",
// @taonSkipNextLineCut
codeblock159: "taon push:deep",
// @taonSkipNextLineCut
codeblock160: "taon pushallorigins",
// @taonSkipNextLineCut
codeblock161: "taon push",
// @taonSkipNextLineCut
codeblock162: "taon pfix JIRA-379089 JIRA-380320 proper counter message [my-lib]",
// @taonSkipNextLineCut
codeblock163: "git checkout -b bugfix/JIRA-379089-JIRA-380320--my-lib--proper-counter-message",
// @taonSkipNextLineCut
codeblock164: "git add",
// @taonSkipNextLineCut
codeblock165: "git commit -m \"fix(my-lib): proper counter message JIRA-379089 JIRA-380320\"",
// @taonSkipNextLineCut
codeblock166: "git push origin bugfix/JIRA-379089-JIRA-380320--my-lib--proper-counter-message",
// @taonSkipNextLineCut
codeblock167: "taon pf JIRA-379089 JIRA-380320 admin notification [my-lib]",
// @taonSkipNextLineCut
codeblock168: "git checkout -b feature/JIRA-379089-JIRA-380320--my-lib--admin-notification",
// @taonSkipNextLineCut
codeblock169: "git add",
// @taonSkipNextLineCut
codeblock170: "git commit -m \"feat(my-lib): admin notification JIRA-379089 JIRA-380320\"",
// @taonSkipNextLineCut
codeblock171: "git push origin feature/JIRA-379089-JIRA-380320--my-lib--admin-notification",
// @taonSkipNextLineCut
codeblock172: "taon pc JIRA-379089 update deps",
// @taonSkipNextLineCut
codeblock173: "git checkout -b chore/JIRA-379089-update-deps",
// @taonSkipNextLineCut
codeblock174: "git add",
// @taonSkipNextLineCut
codeblock175: "git commit -m \"chore: update deps JIRA-379089\"",
// @taonSkipNextLineCut
codeblock176: "git push origin  chore/JIRA-379089-update-deps",
// @taonSkipNextLineCut
codeblock177: "taon pd explained installation",
// @taonSkipNextLineCut
codeblock178: "git checkout -b docs/explained-installation",
// @taonSkipNextLineCut
codeblock179: "git add",
// @taonSkipNextLineCut
codeblock180: "git commit -m \"docs:explained installation\"",
// @taonSkipNextLineCut
codeblock181: "git push origin docs/explained-installation",
// @taonSkipNextLineCut
codeblock182: "taon ptest admin permission new use case",
// @taonSkipNextLineCut
codeblock183: "git checkout -b test/admin-permission-new-use-case",
// @taonSkipNextLineCut
codeblock184: "git add",
// @taonSkipNextLineCut
codeblock185: "git commit -m \"test: admin permission new use case\"",
// @taonSkipNextLineCut
codeblock186: "git push origin test/admin-permission-new-use-case",
// @taonSkipNextLineCut
codeblock187: "taon pstyle proper project methods",
// @taonSkipNextLineCut
codeblock188: "git checkout -b style/proper-project-methods",
// @taonSkipNextLineCut
codeblock189: "git add",
// @taonSkipNextLineCut
codeblock190: "git commit -m \"style: proper project methods\"",
// @taonSkipNextLineCut
codeblock191: "git push origin style/proper-project-methods",
// @taonSkipNextLineCut
codeblock192: "taon pref new permission module",
// @taonSkipNextLineCut
codeblock193: "git checkout -b refactor/new-permission-module",
// @taonSkipNextLineCut
codeblock194: "git add",
// @taonSkipNextLineCut
codeblock195: "git commit -m \"refactor: new permission module\"",
// @taonSkipNextLineCut
codeblock196: "git push origin refactor/new-permission-module",
// @taonSkipNextLineCut
codeblock197: "taon prelease",
// @taonSkipNextLineCut
codeblock198: "git checkout -b release/version-v1-2-3",
// @taonSkipNextLineCut
codeblock199: "git add",
// @taonSkipNextLineCut
codeblock200: "git commit -m \"release: version v1.2.3\"",
// @taonSkipNextLineCut
codeblock201: "git push origin release/version-1-2-3"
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

    