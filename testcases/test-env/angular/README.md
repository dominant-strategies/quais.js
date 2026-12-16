# Angular network fixture

This Angular 22 app checks that the published `quais` SDK builds in a browser
project and can read the network from an injected wallet.

Use Node 22.23.4, as in the SDK Dockerfile. From this directory, run
`npm install`, `npm run build` and `npm test -- --watch=false`. The Vitest
checks run locally without a wallet.

For a manual check, run `npm start`, open `http://localhost:4200` and choose
**Connect & Find Network** with a Quai-compatible provider on `window.ethereum`.
