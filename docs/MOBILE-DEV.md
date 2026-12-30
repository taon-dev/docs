# Mobile Development

Taon supports mobile application development for both iOS and Android using Capacitor.

Mobile development requires additional platform-specific tools, such as Xcode
for iOS and Android Studio for Android. To verify that your development
environment has all the required tools installed and configured correctly,
run the following command:

```bash
taon check
```

## No Need for the Xcode or Android Studio GUI

Since Taon focuses on Capacitor-based WebView development, you can develop,
build, and run your mobile applications directly from the Taon CLI without
having to open Xcode or Android Studio during your everyday development workflow.

This provides a clean and consistent development experience with a strong
focus on TypeScript, allowing you to build mobile applications using the
same technologies, tools, and patterns you already use for web development.

Taon automatically handles the native configuration required by supported
**Capacitor plugins**, so you don't have to manually modify native Android
or iOS project files.

You can focus entirely on your application's functionality while Taon
takes care of the underlying native integration.

<!-- @render 'tnp/docs/MOBILE_DEV_COMMANDS.md' {}  -->
