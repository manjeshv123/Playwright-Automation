##  Install all the neccessary packages based on the project requirements

* Install from the Extension : 
JavaScript (ES6) code snippets - Javascript programming
JavaScript Debugger (Nightly) - JS Debuger
JavaScript and TypeScript Nightly - for Typescript
Live Server - for publishing the results

* typescript : npm install -g typescript and npx tsc --init (tsconfig.ts) - Backend programming langauage support
* playwright : npm init playwright@latest - to automate web and api
* postgreSQL : npm install pg @types/pg - connect to database and perform db validations
* excel : npm install excel xlsx
* pdf : npm install pdf-parse-new

## Update the global configurations at the project level within the package.json and tsconfig.json files

* package.json : "type":"module" // import data from one file to another
* tsconfig.json : "types":["node"] // to include the Node.js type definations in the current project
* tsconfig.json : "allowImportingTsExtensions":true // allow to import ts related files from other files
* tsconfig.json : "noEmit":true //whenever im importing ts realted files, dont emit any js files, silently run the ts programes

## Creating the folder structure to maintaint the different components of fw

* commons : To maintain all the common methods related to ui,api,load,db,ai
* config : config.json // to maintains all the configuration related to ui,api,load,db,ai (URL's,db connection details,api base url's)
* testdata : To maintain the testdata
* utilities : excel,pdf,db
* Page Objects : To maintain the page wise locator,page wise common methods
* tests : To maintains the test executable tests
* .env : secret keys like api keys,credentials
* test-results,playwright-report : will be created automatically once the execution done


