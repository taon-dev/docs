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
  selector: 'app-my-docs-page-mobile-dev-md',
  templateUrl: './MOBILE-DEV.component.html',
  styles: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateDirective],
})
export class TaonDevDocsDocsMobileDevMdComponent extends TaonDocsPageComponent {
  t = t.for(this);
  public baseHref: string = '/';
  public context: any = {
// @taonSkipNextLineCut
codeblock0: "taon check\n",
// @taonSkipNextLineCut
codeblock0Html: "taon check\n",
// @taonSkipNextLineCut
codeblock1: "cap sync",
// @taonSkipNextLineCut
codeblock2: "taon bw\n",
// @taonSkipNextLineCut
codeblock2Html: "taon bw\n",
// @taonSkipNextLineCut
codeblock3: "taon an\n",
// @taonSkipNextLineCut
codeblock3Html: "taon an\n",
// @taonSkipNextLineCut
codeblock4: "taon run:ios\n",
// @taonSkipNextLineCut
codeblock4Html: "taon run:ios\n",
// @taonSkipNextLineCut
codeblock5: "taon run:android\n",
// @taonSkipNextLineCut
codeblock5Html: "taon run:android\n",
// @taonSkipNextLineCut
codeblock6: "taon open:ios\n",
// @taonSkipNextLineCut
codeblock6Html: "taon open:ios\n",
// @taonSkipNextLineCut
codeblock7: "taon open:android\n",
// @taonSkipNextLineCut
codeblock7Html: "taon open:android\n",
// @taonSkipNextLineCut
codeblock8: "taon.json",
// @taonSkipNextLineCut
codeblock9: "{\n  \"artifactName\": \"mobile-app\",\n  \"askUserBeforeFinalAction\": false,\n  \"envName\": \"prod\",\n  \"releaseType\": \"manual-taon\",\n  \"targetMobile\": \"android\",\n  \"taskName\": \"android:install\",\n  \"installLocally\": true,\n  \"skipTagGitPush\": true,\n},\n{\n  \"artifactName\": \"mobile-app\",\n  \"askUserBeforeFinalAction\": false,\n  \"envName\": \"prod\",\n  \"releaseType\": \"manual-taon\",\n  \"targetMobile\": \"ios\",\n  \"taskName\": \"ios:install\",\n  \"installLocally\": true,\n  \"skipTagGitPush\": true,\n},\n",
// @taonSkipNextLineCut
codeblock10: "taon ar ios:install\n",
// @taonSkipNextLineCut
codeblock10Html: "taon ar ios:install\n",
// @taonSkipNextLineCut
codeblock11: "taon ar android:install\n",
// @taonSkipNextLineCut
codeblock11Html: "taon ar android:install\n",
// @taonSkipNextLineCut
codeblock12: "taon.json",
// @taonSkipNextLineCut
codeblock13: "{\n  \"artifactName\": \"mobile-app\",\n  \"askUserBeforeFinalAction\": false,\n  \"envName\": \"prod\",\n  \"releaseType\": \"manual-taon\",\n  \"targetMobile\": \"android\",\n  \"taskName\": \"android\",\n},\n{\n  \"artifactName\": \"mobile-app\",\n  \"askUserBeforeFinalAction\": false,\n  \"envName\": \"prod\",\n  \"releaseType\": \"manual-taon\",\n  \"targetMobile\": \"ios\",\n  \"taskName\": \"ios\",\n},\n",
// @taonSkipNextLineCut
codeblock14: "taon ar ios\n",
// @taonSkipNextLineCut
codeblock14Html: "taon ar ios\n",
// @taonSkipNextLineCut
codeblock15: "taon ar android\n",
// @taonSkipNextLineCut
codeblock15Html: "taon ar android\n",
// @taonSkipNextLineCut
codeblock16: "taon open:device\n",
// @taonSkipNextLineCut
codeblock16Html: "taon open:device\n",
// @taonSkipNextLineCut
codeblock17: "taon run:android",
// @taonSkipNextLineCut
codeblock18: "taon run:ios",
// @taonSkipNextLineCut
codeblock19: "taon android:google\n",
// @taonSkipNextLineCut
codeblock19Html: "taon android:google\n",
// @taonSkipNextLineCut
codeblock20: "taon ios:google\n",
// @taonSkipNextLineCut
codeblock20Html: "taon ios:google\n",
// @taonSkipNextLineCut
codeblock21: "taon android:debug\n",
// @taonSkipNextLineCut
codeblock21Html: "taon android:debug\n",
// @taonSkipNextLineCut
codeblock22: "taon ios:debug\n",
// @taonSkipNextLineCut
codeblock22Html: "taon ios:debug\n",
// @taonSkipNextLineCut
codeblock23: "taon android:sha1\n",
// @taonSkipNextLineCut
codeblock23Html: "taon android:sha1\n",
// @taonSkipNextLineCut
codeblock24: "taon ios:teamid\n",
// @taonSkipNextLineCut
codeblock24Html: "taon ios:teamid\n"
  };

  headings: DocsHeading[] = [
  {
    "id": "mobile-development",
    "title": "Mobile Development",
    "level": 1
  },
  {
    "id": "no-need-for-the-xcode-or-android-studio-gui",
    "title": "No Need for the Xcode or Android Studio GUI",
    "level": 2
  },
  {
    "id": "mobile-development-commands",
    "title": "Mobile Development Commands",
    "level": 1
  },
  {
    "id": "run-an-android-or-ios-app-with-a-development-server",
    "title": "Run an Android or iOS app with a development server",
    "level": 2
  },
  {
    "id": "start-the-watch-build-and-the-standard-app-build",
    "title": "Start the watch build and the standard app build",
    "level": 3
  },
  {
    "id": "build-and-install-the-native-app-with-the-development-server",
    "title": "Build and install the native app with the development server",
    "level": 3
  },
  {
    "id": "open-xcode-or-android-studio",
    "title": "Open Xcode or Android Studio",
    "level": 2
  },
  {
    "id": "install-a-production-app-directly-on-a-device",
    "title": "Install a production app directly on a device",
    "level": 2
  },
  {
    "id": "build-a-release-for-the-app-store-or-google-play-store",
    "title": "Build a release for the App Store or Google Play Store",
    "level": 2
  },
  {
    "id": "launch-an-ios-simulator-or-android-emulator",
    "title": "Launch an iOS Simulator or Android Emulator",
    "level": 2
  },
  {
    "id": "retrieve-google-sign-in-configuration-details",
    "title": "Retrieve Google Sign-In configuration details",
    "level": 2
  },
  {
    "id": "view-debug-logs",
    "title": "View debug logs",
    "level": 2
  },
  {
    "id": "platform-specific-commands",
    "title": "Platform-specific commands",
    "level": 2
  },
  {
    "id": "retrieve-the-android-signing-certificate-sha-1-fingerprint",
    "title": "Retrieve the Android signing certificate SHA-1 fingerprint",
    "level": 3
  },
  {
    "id": "retrieve-the-apple-developer-team-id",
    "title": "Retrieve the Apple Developer Team ID",
    "level": 3
  }
];

}

    