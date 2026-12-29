# Simple UI plugin

This Angular 22 example keeps the classic MEF.DEV plugin contract. The console loads `main.js` into `<simple-plugin-example>` and the `test` route displays **test works!**. On localhost, a separate development entry also loads the installed plugin's UI profile and displays its namespace.

For a new plugin that exposes `./Routes` and `./Mount` through Native Federation, follow [First UI package](https://platform.mef.dev/dev_guides/first_ui_plugin.md).

## Set up a test installation

Use Node.js 24.15 or a compatible Angular 22 release of Node.js, and npm. Run `npm ci` in the project root. The lockfile includes the Angular CLI and [platform connector](https://www.npmjs.com/package/@natec/mef-dev-platform-connector) 17.6.0.

In **My plugins**, register a **Frontend (TypeScript)** plugin named `simple-plugin-example` in your test namespace. The examples use the alias `sales`. Substitute your own alias throughout. If you have no installed version yet, [build and upload the plugin](#build-and-upload-the-plugin) first. The production build needs no local API key.

## Debug with an ApiKey

1. Create a short-lived API key for the same namespace with permission to read the UI profile. In **Sources**, allow exactly `http://localhost:4200`. Using `127.0.0.1`, HTTPS or a different port changes the origin.
2. Copy `local/config.example.json` to `local/config.json`. Set `apiUrl` to the platform's HTTPS API origin without a path, `alias` to your namespace alias and `apiKey` to the test key. Git ignores this file.
3. Run `npm start` and open [http://localhost:4200/test](http://localhost:4200/test). A successful response adds **Namespace: sales** below the test message.

In DevTools, check for `GET /api/v2/plugins/sales/simple-plugin-example/ui-profile`. The connector's standalone interceptor adds the `ApiKey` header only under `/api/` on the configured API origin. It removes `Authorization` from those requests. For a failed preflight, check **Sources**. For a 401 or 403, check the key's expiry, permissions and namespace. For a 404, verify the plugin name and installed version.

**Everyone with access to the development server can read the key.** Keep the server on localhost. Never commit the file, share request headers or publish development output. Use a server-side proxy if the key must stay out of the browser. Revoke the key when finished.

## Build and upload the plugin

Run these commands from the project root. The tests use mocked HTTP responses.

```sh
npm test
npm run build:plugin
```

The build generates `version.json` from `package.json` and writes the plugin to `dist/simple-plugin-example/`. The hosted entry uses the console's base path and never fetches `local/config.json`. The classic loader also requests `scripts.js` and `polyfills.js`, so the package supplies empty entries for both.

Create a fresh ZIP containing the **contents** of that directory. Put `metadata.json`, `version.json`, `main.js`, `styles.css` and the other generated files at the archive root. Check that no `local/` directory is present. On macOS or Linux, use the following command once per version.

```sh
(cd dist/simple-plugin-example && test ! -e local && test ! -e ../simple-plugin-example.zip && zip -qr ../simple-plugin-example.zip .)
```

Upload the ZIP in **My plugins**, select the version for the test tenant and open `/console/plugins/sales/simple-plugin-example/test`. The page shows **test works!** without the local profile request. Increment the package version before the next release and use a new archive name.

See also [Connecting a UI to a backend](https://platform.mef.dev/dev_guides/portal_plugin.md).
