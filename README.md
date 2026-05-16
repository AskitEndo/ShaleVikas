# Shaale-Vikas

Shaale-Vikas is a basic Expo app for school and alumni coordination. It includes a 10-digit login flow, a dashboard of school needs, progress tracking, donor highlights, impact photos, an admin panel, and a pledge screen.

## Features

- Login with any 10-digit username and 10-digit password
- Persistent login session across app restarts
- Light-mode UI with a cleaner modern layout
- Dashboard with school needs and pledge actions
- Progress tracker for collection status
- Impact photos screen for completed work
- Donor hall of fame screen
- Admin panel for adding, updating, and deleting needs
- Pledge center for recording quick pledge entries
- Logout button to return to the login screen

## Tech Stack

- Expo SDK
- Expo Router
- React Native
- TypeScript
- AsyncStorage for persisted login state

## Project Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Start the app locally

```bash
npm start
```

Then choose one of the following in the Expo terminal:

- `w` for web
- `a` for Android emulator or device
- `i` for iOS simulator on macOS

### 3. Open the web version

If you are using web, open the URL shown in the terminal, usually:

```bash
http://localhost:8081
```

## How to Use the App

1. Open the app.
2. Log in with any 10-digit username and any 10-digit password.
3. You can also use the demo values shown on the login screen.
4. After login, navigate between the dashboard, progress, impact, donors, admin, and pledges screens.
5. Use the Logout button in the top bar to return to the login screen.

## Demo Credentials

- Username: `1234567890`
- Password: `9876543210`

## How the App Was Built

This project is built with Expo Router using file-based routing. The main app screens live under `src/app`, and shared UI and helpers live under `src/components`, `src/context`, `src/constants`, and `src/hooks`.

## Build an Android APK

To generate a shareable Android APK, use Expo Application Services (EAS).

### 1. Install EAS CLI

```bash
npm install -g eas-cli
```

### 2. Log in to Expo

```bash
eas login
```

### 3. Configure the project for builds

```bash
eas build:configure
```

### 4. Create an APK profile

Make sure your `eas.json` contains a build profile like this:

```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    }
  }
}
```

### 5. Build the APK

```bash
eas build -p android --profile preview
```

When the build finishes, EAS gives you a download link for the APK. You can send that APK to other people and they can install it on their Android devices.

## Prebuilt / Development Build

If you want a prebuilt native app instead of Expo Go, create a development build first:

```bash
eas build -p android --profile development
```

Then install that build on your device and run the app with:

```bash
npm start
```

Use the development build QR code or the generated deep link instead of Expo Go.

## Suggested GitHub Description

You can describe this repository as:

> Shaale-Vikas is a lightweight Expo demo app for school-alumni coordination. It provides a 10-digit login flow, a modern light-mode UI, a dashboard, progress tracker, donor hall of fame, impact gallery, admin panel, and pledge management.

## Folder Structure

- `src/app` - app screens and routing
- `src/components` - shared UI components
- `src/context` - auth and shared state
- `src/constants` - theme values
- `src/hooks` - reusable hooks

## Notes

- This project is intended as a v1 demo.
- If you change the login session behavior or add new routes, make sure the tab layout and root layout stay in sync.
- For Android sharing, APK is the simplest installable format for non-technical users.

## Support

If you plan to publish this on GitHub, include the Expo and EAS setup files in the repository so other developers can clone, install dependencies, run the app, and reproduce the APK build.

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
