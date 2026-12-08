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
  selector: 'app-my-docs-page-general-md',
  templateUrl: './general.component.html',
  styles: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateDirective],
})
export class IsomorphicLibV21AiRulesGeneralMdComponent extends TaonDocsPageComponent {
  t = t.for(this);
  public baseHref: string = '/';
  public context: any = {
// @taonSkipNextLineCut
codeblock0: "taon.jsonc",
// @taonSkipNextLineCut
codeblock1: "type",
// @taonSkipNextLineCut
codeblock2: "taon.jsonc",
// @taonSkipNextLineCut
codeblock3: "taon.jsonc",
// @taonSkipNextLineCut
codeblock4: "{\n  \"type\": \"isomorphic-lib\"\n}\n",
// @taonSkipNextLineCut
codeblock4Html: "{\n  <span class=\"hljs-attr\">&quot;type&quot;</span>: <span class=\"hljs-string\">&quot;isomorphic-lib&quot;</span>\n}\n",
// @taonSkipNextLineCut
codeblock5: "src/",
// @taonSkipNextLineCut
codeblock6: "src/",
// @taonSkipNextLineCut
codeblock7: "taon.jsonc",
// @taonSkipNextLineCut
codeblock8: "{\n  \"type\": \"container\"\n}\n",
// @taonSkipNextLineCut
codeblock8Html: "{\n  <span class=\"hljs-attr\">&quot;type&quot;</span>: <span class=\"hljs-string\">&quot;container&quot;</span>\n}\n",
// @taonSkipNextLineCut
codeblock9: "linked-projects.json",
// @taonSkipNextLineCut
codeblock10: "linked-projects.json",
// @taonSkipNextLineCut
codeblock11: "linked-projects.json",
// @taonSkipNextLineCut
codeblock12: "{\n  \"projects\": [\n    {\n      \"repoUrl\": \"https://github.com/github-username/my-cli-tools.git\",\n      \"defaultBranch\": \"master\",\n      \"relativeClonePath\": \"my-cli-tools\"\n    },\n    {\n      \"repoUrl\": \"https://github.com/github-username/other-projects-dev.git\",\n      \"defaultBranch\": \"master\",\n      \"relativeClonePath\": \"other-projects-dev\"\n    },\n    {\n      \"repoUrl\": \"https://github.com/github-username/dev-projects.git\",\n      \"defaultBranch\": \"master\",\n      \"relativeClonePath\": \"dev-projects\"\n    },\n    {\n      \"repoUrl\": \"https://github.com/github-username/dev-apps.git\",\n      \"defaultBranch\": \"master\",\n      \"relativeClonePath\": \"dev-apps\"\n    }\n  ]\n}\n",
// @taonSkipNextLineCut
codeblock12Html: "{\n  <span class=\"hljs-attr\">&quot;projects&quot;</span>: [\n    {\n      <span class=\"hljs-attr\">&quot;repoUrl&quot;</span>: <span class=\"hljs-string\">&quot;https://github.com/github-username/my-cli-tools.git&quot;</span>,\n      <span class=\"hljs-attr\">&quot;defaultBranch&quot;</span>: <span class=\"hljs-string\">&quot;master&quot;</span>,\n      <span class=\"hljs-attr\">&quot;relativeClonePath&quot;</span>: <span class=\"hljs-string\">&quot;my-cli-tools&quot;</span>\n    },\n    {\n      <span class=\"hljs-attr\">&quot;repoUrl&quot;</span>: <span class=\"hljs-string\">&quot;https://github.com/github-username/other-projects-dev.git&quot;</span>,\n      <span class=\"hljs-attr\">&quot;defaultBranch&quot;</span>: <span class=\"hljs-string\">&quot;master&quot;</span>,\n      <span class=\"hljs-attr\">&quot;relativeClonePath&quot;</span>: <span class=\"hljs-string\">&quot;other-projects-dev&quot;</span>\n    },\n    {\n      <span class=\"hljs-attr\">&quot;repoUrl&quot;</span>: <span class=\"hljs-string\">&quot;https://github.com/github-username/dev-projects.git&quot;</span>,\n      <span class=\"hljs-attr\">&quot;defaultBranch&quot;</span>: <span class=\"hljs-string\">&quot;master&quot;</span>,\n      <span class=\"hljs-attr\">&quot;relativeClonePath&quot;</span>: <span class=\"hljs-string\">&quot;dev-projects&quot;</span>\n    },\n    {\n      <span class=\"hljs-attr\">&quot;repoUrl&quot;</span>: <span class=\"hljs-string\">&quot;https://github.com/github-username/dev-apps.git&quot;</span>,\n      <span class=\"hljs-attr\">&quot;defaultBranch&quot;</span>: <span class=\"hljs-string\">&quot;master&quot;</span>,\n      <span class=\"hljs-attr\">&quot;relativeClonePath&quot;</span>: <span class=\"hljs-string\">&quot;dev-apps&quot;</span>\n    }\n  ]\n}\n",
// @taonSkipNextLineCut
codeblock13: "relativeClonePath",
// @taonSkipNextLineCut
codeblock14: "linked-projects.json",
// @taonSkipNextLineCut
codeblock15: "relativeClonePath",
// @taonSkipNextLineCut
codeblock16: "taon.jsonc",
// @taonSkipNextLineCut
codeblock17: "src/",
// @taonSkipNextLineCut
codeblock18: "linked-projects.json",
// @taonSkipNextLineCut
codeblock19: "linked-projects.json",
// @taonSkipNextLineCut
codeblock20: "workspace/\n├── taon.jsonc\n├── linked-projects.json\n│\n├── taon-dev/\n│   ├── taon.jsonc\n│   ├── linked-projects.json\n│   ├── cms/\n│   │   ├── taon.jsonc\n│   │   └── src/\n│   └── session/\n│       ├── taon.jsonc\n│       └── src/\n│\n└── taon-projects/\n    ├── taon.jsonc\n    ├── linked-projects.json\n    └── cms/\n        ├── taon.jsonc\n        └── src/\n",
// @taonSkipNextLineCut
codeblock20Html: "workspace/\n├── taon.jsonc\n├── linked-projects.json\n│\n├── taon-dev/\n│   ├── taon.jsonc\n│   ├── linked-projects.json\n│   ├── cms/\n│   │   ├── taon.jsonc\n│   │   └── src/\n│   └── session/\n│       ├── taon.jsonc\n│       └── src/\n│\n└── taon-projects/\n    ├── taon.jsonc\n    ├── linked-projects.json\n    └── cms/\n        ├── taon.jsonc\n        └── src/\n",
// @taonSkipNextLineCut
codeblock21: "taon.jsonc",
// @taonSkipNextLineCut
codeblock22: "linked-projects.json",
// @taonSkipNextLineCut
codeblock23: "src/",
// @taonSkipNextLineCut
codeblock24: "<standalone-project>/src/**\n",
// @taonSkipNextLineCut
codeblock24Html: "&lt;standalone-project&gt;/src/**\n",
// @taonSkipNextLineCut
codeblock25: "src/",
// @taonSkipNextLineCut
codeblock26: "node_modules/**\ndist/**\nbuild/**\ncoverage/**\n.git/**\n.angular/**\n.cache/**\ntmp/**\n",
// @taonSkipNextLineCut
codeblock26Html: "node_modules/**\ndist/**\nbuild/**\ncoverage/**\n.git/**\n.angular/**\n.cache/**\ntmp/**\n",
// @taonSkipNextLineCut
codeblock27: "src/",
// @taonSkipNextLineCut
codeblock28: "taon.jsonc\npackage.json\ntsconfig.json\nREADME.md\n",
// @taonSkipNextLineCut
codeblock28Html: "taon.jsonc\npackage.json\ntsconfig.json\nREADME.md\n",
// @taonSkipNextLineCut
codeblock29: "src/",
// @taonSkipNextLineCut
codeblock30: "/taon-dev/cms\n/taon-projects/cms\n",
// @taonSkipNextLineCut
codeblock30Html: "/taon-dev/cms\n/taon-projects/cms\n",
// @taonSkipNextLineCut
codeblock31: "/taon-dev/cms/src/**\n/taon-projects/cms/src/**\n",
// @taonSkipNextLineCut
codeblock31Html: "/taon-dev/cms/src/**\n/taon-projects/cms/src/**\n",
// @taonSkipNextLineCut
codeblock32: "src/",
// @taonSkipNextLineCut
codeblock33: "package.json\ntaon.jsonc\nlinked-projects.json\ntsconfig.json\nangular.json\n.github/**\n.ai/**\nnode_modules/**\ndist/**\n",
// @taonSkipNextLineCut
codeblock33Html: "package.json\ntaon.jsonc\nlinked-projects.json\ntsconfig.json\nangular.json\n.github/**\n.ai/**\nnode_modules/**\ndist/**\n",
// @taonSkipNextLineCut
codeblock34: "taon-dev/cms\ntaon-projects/cms\ntaon-dev/ui\n",
// @taonSkipNextLineCut
codeblock34Html: "taon-dev/cms\ntaon-projects/cms\ntaon-dev/ui\n",
// @taonSkipNextLineCut
codeblock35: "taon.jsonc",
// @taonSkipNextLineCut
codeblock36: "src/"
  };

  headings: DocsHeading[] = [
  {
    "id": "general-rules",
    "title": "General Rules",
    "level": 1
  },
  {
    "id": "taon-workspace-structure",
    "title": "Taon Workspace Structure",
    "level": 2
  },
  {
    "id": "project-types",
    "title": "Project Types",
    "level": 2
  },
  {
    "id": "standalone-project",
    "title": "Standalone Project",
    "level": 3
  },
  {
    "id": "container-project",
    "title": "Container Project",
    "level": 3
  },
  {
    "id": "project-discovery-using-linked-projects-json",
    "title": "Project Discovery Using linked-projects.json",
    "level": 2
  },
  {
    "id": "example-project-hierarchy",
    "title": "Example Project Hierarchy",
    "level": 3
  },
  {
    "id": "search-and-read-access",
    "title": "Search and Read Access",
    "level": 1
  },
  {
    "id": "container-search-scope",
    "title": "Container Search Scope",
    "level": 2
  },
  {
    "id": "standalone-search-scope",
    "title": "Standalone Search Scope",
    "level": 2
  },
  {
    "id": "workspace-search-boundaries",
    "title": "Workspace Search Boundaries",
    "level": 2
  },
  {
    "id": "allowed-modification-scope",
    "title": "Allowed Modification Scope",
    "level": 1
  },
  {
    "id": "source-files-only",
    "title": "Source Files Only",
    "level": 2
  },
  {
    "id": "forbidden-manual-modifications",
    "title": "Forbidden Manual Modifications",
    "level": 2
  },
  {
    "id": "multi-project-tasks",
    "title": "Multi-Project Tasks",
    "level": 1
  }
];

}

    