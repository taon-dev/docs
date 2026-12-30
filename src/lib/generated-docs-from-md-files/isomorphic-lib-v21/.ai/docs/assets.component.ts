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
  selector: 'app-my-docs-page-assets-md',
  templateUrl: './assets.component.html',
  styles: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateDirective],
})
export class IsomorphicLibV21AiDocsAssetsMdComponent extends TaonDocsPageComponent {
  t = t.for(this);
  public baseHref: string = '/';
  public context: any = {
// @taonSkipNextLineCut
codeblock0: "src/\n├── assets/\n│   ├── images/\n│   ├── videos/\n│   ├── data/\n│   └── shared/\n│       ├── images/\n│       └── icons/\n",
// @taonSkipNextLineCut
codeblock0Html: "src/\n├── assets/\n│   ├── images/\n│   ├── videos/\n│   ├── data/\n│   └── shared/\n│       ├── images/\n│       └── icons/\n",
// @taonSkipNextLineCut
codeblock1: "src/assets/",
// @taonSkipNextLineCut
codeblock2: "src/assets/shared/",
// @taonSkipNextLineCut
codeblock3: "my-package/\n├── assets/\n├── lib/\n├── browser/\n├── websql/\n└── package.json\n",
// @taonSkipNextLineCut
codeblock3Html: "my-package/\n├── assets/\n├── lib/\n├── browser/\n├── websql/\n└── package.json\n",
// @taonSkipNextLineCut
codeblock4: "Taon.asset()",
// @taonSkipNextLineCut
codeblock5: "Taon.assetsFrom()",
// @taonSkipNextLineCut
codeblock6: "Taon.assetsListFrom()",
// @taonSkipNextLineCut
codeblock7: "Taon.asset()",
// @taonSkipNextLineCut
codeblock8: "@Component({\n  selector: 'app-logo',\n  template: `<img [src]=\"logoUrl\" />`,\n})\nexport class LogoComponent {\n  logoUrl = Taon.assets('/src/assets/images/logo.png');\n}\n",
// @taonSkipNextLineCut
codeblock8Html: "<span class=\"hljs-meta\">@Component</span>({\n  <span class=\"hljs-attr\">selector</span>: <span class=\"hljs-string\">&#x27;app-logo&#x27;</span>,\n  <span class=\"hljs-attr\">template</span>: <span class=\"hljs-string\">`&lt;img [src]=&quot;logoUrl&quot; /&gt;`</span>,\n})\n<span class=\"hljs-keyword\">export</span> <span class=\"hljs-class\"><span class=\"hljs-keyword\">class</span> <span class=\"hljs-title\">LogoComponent</span> </span>{\n  logoUrl = Taon.assets(<span class=\"hljs-string\">&#x27;/src/assets/images/logo.png&#x27;</span>);\n}\n",
// @taonSkipNextLineCut
codeblock9: "Taon.assets('src/assets/images/logo.png')\n",
// @taonSkipNextLineCut
codeblock9Html: "Taon.assets(<span class=\"hljs-string\">&#x27;src/assets/images/logo.png&#x27;</span>)\n",
// @taonSkipNextLineCut
codeblock10: "'assets-for/my-package/images/logo.png'\n",
// @taonSkipNextLineCut
codeblock10Html: "<span class=\"hljs-string\">&#x27;assets-for/my-package/images/logo.png&#x27;</span>\n",
// @taonSkipNextLineCut
codeblock11: "src/assets/shared/",
// @taonSkipNextLineCut
codeblock12: "src/assets/shared/images/logo.png\n",
// @taonSkipNextLineCut
codeblock12Html: "src/assets/shared/images/logo.png\n",
// @taonSkipNextLineCut
codeblock13: "@Component({\n  selector: 'app-logo',\n  template: `<img [src]=\"logoUrl\" />`,\n})\nexport class LogoComponent {\n  logoUrl = Taon.assets('/src/assets/shared/images/logo.png');\n}\n",
// @taonSkipNextLineCut
codeblock13Html: "<span class=\"hljs-meta\">@Component</span>({\n  <span class=\"hljs-attr\">selector</span>: <span class=\"hljs-string\">&#x27;app-logo&#x27;</span>,\n  <span class=\"hljs-attr\">template</span>: <span class=\"hljs-string\">`&lt;img [src]=&quot;logoUrl&quot; /&gt;`</span>,\n})\n<span class=\"hljs-keyword\">export</span> <span class=\"hljs-class\"><span class=\"hljs-keyword\">class</span> <span class=\"hljs-title\">LogoComponent</span> </span>{\n  logoUrl = Taon.assets(<span class=\"hljs-string\">&#x27;/src/assets/shared/images/logo.png&#x27;</span>);\n}\n",
// @taonSkipNextLineCut
codeblock14: "<app-logo />\n",
// @taonSkipNextLineCut
codeblock14Html: "<span class=\"hljs-tag\">&lt;<span class=\"hljs-name\">app-logo</span> /&gt;</span>\n",
// @taonSkipNextLineCut
codeblock15: "Taon.assetsFrom()",
// @taonSkipNextLineCut
codeblock16: "const images = Taon.assetsFrom('src/assets/images');\n",
// @taonSkipNextLineCut
codeblock16Html: "<span class=\"hljs-keyword\">const</span> images = Taon.assetsFrom(<span class=\"hljs-string\">&#x27;src/assets/images&#x27;</span>);\n",
// @taonSkipNextLineCut
codeblock17: "const images = [\n  'assets/assets-for/my-package/images/pic1.png',\n  'assets/assets-for/my-package/images/pic2.png',\n  'assets/assets-for/my-package/images/gallery/pic3.png',\n];\n",
// @taonSkipNextLineCut
codeblock17Html: "<span class=\"hljs-keyword\">const</span> images = [\n  <span class=\"hljs-string\">&#x27;assets/assets-for/my-package/images/pic1.png&#x27;</span>,\n  <span class=\"hljs-string\">&#x27;assets/assets-for/my-package/images/pic2.png&#x27;</span>,\n  <span class=\"hljs-string\">&#x27;assets/assets-for/my-package/images/gallery/pic3.png&#x27;</span>,\n];\n",
// @taonSkipNextLineCut
codeblock18: "export class GallerySliderComponent {\n  images: GalleryImage[] = Taon.assetsFrom(\n    'src/assets/gallery-kolonie',\n  )\n    .filter(f => !f.toLowerCase().endsWith('.mp4'))\n    .map(src => ({\n      src,\n      width: 1200,\n      height: 800,\n    }));\n}\n",
// @taonSkipNextLineCut
codeblock18Html: "<span class=\"hljs-keyword\">export</span> <span class=\"hljs-class\"><span class=\"hljs-keyword\">class</span> <span class=\"hljs-title\">GallerySliderComponent</span> </span>{\n  <span class=\"hljs-attr\">images</span>: GalleryImage[] = Taon.assetsFrom(\n    <span class=\"hljs-string\">&#x27;src/assets/gallery-kolonie&#x27;</span>,\n  )\n    .filter(<span class=\"hljs-function\"><span class=\"hljs-params\">f</span> =&gt;</span> !f.toLowerCase().endsWith(<span class=\"hljs-string\">&#x27;.mp4&#x27;</span>))\n    .map(<span class=\"hljs-function\"><span class=\"hljs-params\">src</span> =&gt;</span> ({\n      src,\n      <span class=\"hljs-attr\">width</span>: <span class=\"hljs-number\">1200</span>,\n      <span class=\"hljs-attr\">height</span>: <span class=\"hljs-number\">800</span>,\n    }));\n}\n",
// @taonSkipNextLineCut
codeblock19: "Taon.assetsListFrom()",
// @taonSkipNextLineCut
codeblock20: "Taon.assetsFrom()",
// @taonSkipNextLineCut
codeblock21: "src/assets/users/\n├── user1.png\n├── user2.png\n└── archived/\n    └── user3.png\n",
// @taonSkipNextLineCut
codeblock21Html: "src/assets/users/\n├── user1.png\n├── user2.png\n└── archived/\n    └── user3.png\n",
// @taonSkipNextLineCut
codeblock22: "const filenames = Taon.assetsListFrom('src/assets/users');\n",
// @taonSkipNextLineCut
codeblock22Html: "<span class=\"hljs-keyword\">const</span> filenames = Taon.assetsListFrom(<span class=\"hljs-string\">&#x27;src/assets/users&#x27;</span>);\n",
// @taonSkipNextLineCut
codeblock23: "const filenames = [\n  'user1.png',\n  'user2.png',\n];\n",
// @taonSkipNextLineCut
codeblock23Html: "<span class=\"hljs-keyword\">const</span> filenames = [\n  <span class=\"hljs-string\">&#x27;user1.png&#x27;</span>,\n  <span class=\"hljs-string\">&#x27;user2.png&#x27;</span>,\n];\n",
// @taonSkipNextLineCut
codeblock24: "Source code\n    ↓\nTaon asset parser\n    ↓\nAsset path resolution / directory scanning\n    ↓\nGenerated strings or arrays\n    ↓\nCompiled application\n",
// @taonSkipNextLineCut
codeblock24Html: "Source code\n    ↓\nTaon asset parser\n    ↓\nAsset path resolution / directory scanning\n    ↓\nGenerated strings or arrays\n    ↓\nCompiled application\n",
// @taonSkipNextLineCut
codeblock25: "Copy Relative Path",
// @taonSkipNextLineCut
codeblock26: "/src/assets/images/logo.png",
// @taonSkipNextLineCut
codeblock27: "src/assets...",
// @taonSkipNextLineCut
codeblock28: "Taon.asset()",
// @taonSkipNextLineCut
codeblock29: "src/assets/",
// @taonSkipNextLineCut
codeblock30: "src/assets/shared/",
// @taonSkipNextLineCut
codeblock31: "Taon.assetsFrom()",
// @taonSkipNextLineCut
codeblock32: "Taon.assetsListFrom()"
  };

  headings: DocsHeading[] = [
  {
    "id": "asset-management-in-taon",
    "title": "Asset Management in Taon",
    "level": 1
  },
  {
    "id": "asset-directory-structure",
    "title": "Asset Directory Structure",
    "level": 2
  },
  {
    "id": "asset-api-overview",
    "title": "Asset API Overview",
    "level": 2
  },
  {
    "id": "referencing-a-single-asset",
    "title": "Referencing a Single Asset",
    "level": 2
  },
  {
    "id": "sharing-assets-across-projects",
    "title": "Sharing Assets Across Projects",
    "level": 2
  },
  {
    "id": "discovering-assets-in-a-directory",
    "title": "Discovering Assets in a Directory",
    "level": 2
  },
  {
    "id": "example-image-gallery",
    "title": "Example: Image Gallery",
    "level": 3
  },
  {
    "id": "listing-asset-filenames",
    "title": "Listing Asset Filenames",
    "level": 2
  },
  {
    "id": "build-time-asset-resolution",
    "title": "Build-Time Asset Resolution",
    "level": 2
  },
  {
    "id": "best-practices",
    "title": "Best Practices",
    "level": 2
  }
];

}

    