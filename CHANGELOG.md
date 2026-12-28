# Change Log
## Vlocity/Salesforce Integration for VSCode

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.5.1](https://github.com/codeneos/vlocode/compare/v2.5.0...v2.5.1) (2026-12-28)

### Features

* **apex:** extend code structure with triggers, interfaces, enums and code usages ([#480](https://github.com/codeneos/vlocode/issues/480)) ([debcd16](https://github.com/codeneos/vlocode/commit/debcd16cf147a89aa5900b1b499e7f07c117f15a))

# [2.5.0](https://github.com/codeneos/vlocode/compare/v2.4.6...v2.5.0) (2026-11-26)

### Bug Fixes

* **core:** make FileSystem find reliable across file systems and Windows ([e1cc30c](https://github.com/codeneos/vlocode/commit/e1cc30c469ef57e1c5777f733bb54a8dd77b5c76))
* **core:** resolve inject.new dependencies per container ([6b5eaa4](https://github.com/codeneos/vlocode/commit/6b5eaa4ca0cc6597d5ca04593b1c1c003912909e))
* **deploy:** exclude LWC jest tests in workspaces inside hidden folders ([73f5b82](https://github.com/codeneos/vlocode/commit/73f5b829ae7b927061baea1ad79767388e3201c4))
* **deploy:** report missing datapack dependencies instead of hiding them as cascade failures ([dbb811c](https://github.com/codeneos/vlocode/commit/dbb811c368ac3ab9fdd07f5b53f6cdd28d6243b4))
* **editor:** assign missing Data Mapper global keys ([f4612f9](https://github.com/codeneos/vlocode/commit/f4612f95cc1acd4fcd1b8d59e395a19099d7e99d))
* **editor:** keep open datapack source documents stable when syncing from the designer ([f4dfa5e](https://github.com/codeneos/vlocode/commit/f4dfa5e91de5840abbe140a202771c42e5853bc4))
* **export:** keep case-renamed files and changed values in stable writes ([f5c7f2a](https://github.com/codeneos/vlocode/commit/f5c7f2a596e9eed9be82db6a5fcca719f4de4ea8))
* **export:** make record array ordering deterministic ([04ceee1](https://github.com/codeneos/vlocode/commit/04ceee1b3986be0a423a7d702a3c2f15447da2f5))
* **export:** match portable datapacks and omit blank script versions ([685d301](https://github.com/codeneos/vlocode/commit/685d30101b2167c7320aba63c7eb8dc13c53bf7e))
* **export:** preserve null Data Mapper header values ([60184ef](https://github.com/codeneos/vlocode/commit/60184efd966fab2a54cf6cc8f4756025abea80b4))
* **extension:** detect metadata files in workspaces inside hidden folders ([8196d78](https://github.com/codeneos/vlocode/commit/8196d786f4079e7e35756474bf082d468117fb5b))
* **extension:** recognize recreated files in context menus ([a8a0f55](https://github.com/codeneos/vlocode/commit/a8a0f55f7a397e80aedf0636d5f93e69f60480fe))
* **extension:** synchronize modern Salesforce org selections ([e38f7dd](https://github.com/codeneos/vlocode/commit/e38f7dd89e5ff77e3a46d019d2610d6a33f60849))
* **metadata:** remove obsolete SFDX retrieval warning ([f65f609](https://github.com/codeneos/vlocode/commit/f65f609ad17ab4e098fdbd5e768aabc9f931ce07))
* **metadata:** retrieve and refresh profiles and record types through readMetadata ([1ae6642](https://github.com/codeneos/vlocode/commit/1ae664292a8a60a703592d941547f394c08921ab))
* **refresh:** report missing records and empty export results ([7ec8f63](https://github.com/codeneos/vlocode/commit/7ec8f63cd6a828bcb51744d32685648481443277))
* **service:** handle OAuth token refresh failure with user notification ([6f90deb](https://github.com/codeneos/vlocode/commit/6f90deb8e4fafac616576213f1d609fa6249924b))
* **test:** use local vscode mock in job data provider test ([06b0afe](https://github.com/codeneos/vlocode/commit/06b0afe7a3290e737d27f467795cca20a213d6ec))
* **util:** enable PKCE for Salesforce web login ([b56d426](https://github.com/codeneos/vlocode/commit/b56d426c75b9f61bddbff54c021e24d2ae054ad7))

### Features

* **dplint:** add incremental workspace lint sessions ([262e80c](https://github.com/codeneos/vlocode/commit/262e80c040cfd0ff09fee5127cab305a137488d5))
* **export:** allow choosing direct or classic export mode ([e0bcab2](https://github.com/codeneos/vlocode/commit/e0bcab2178e58ca14855c49f7493ad5ad983e6e4))
* **export:** keep datapack files stable when saving and exporting ([c69b00b](https://github.com/codeneos/vlocode/commit/c69b00bdddc0f39419779dea0e17b582ee2b3dde))
* **export:** share job execution between CLI and VS Code ([660e077](https://github.com/codeneos/vlocode/commit/660e0772748df84f95601a85375101e364ba7643))
* **extension:** lint datapacks in a persistent background worker ([b164b0c](https://github.com/codeneos/vlocode/commit/b164b0c3a22751d7b78959965330509478a40ff3))
* make production deploy test level configurable ([#467](https://github.com/codeneos/vlocode/issues/467)) ([46457a1](https://github.com/codeneos/vlocode/commit/46457a1909e1d2fdd4a2dc479ecfe3786d8517d5))

## [2.4.6](https://github.com/codeneos/vlocode/compare/v2.4.5...v2.4.6) (2026-09-16)

### Bug Fixes

* **ci:** declare extension dplint dependency ([78b8047](https://github.com/codeneos/vlocode/commit/78b80473712701474d79c73714ead6990b48b683))
* **export:** Restore OmniStudio Build Tools output compatibility ([#477](https://github.com/codeneos/vlocode/issues/477)) ([fdc8d20](https://github.com/codeneos/vlocode/commit/fdc8d20d00ef579b639822e2fbcb4e9de276a0c5)), closes [#476](https://github.com/codeneos/vlocode/issues/476)
* remove redundant schema and metadata caches ([5a90e3c](https://github.com/codeneos/vlocode/commit/5a90e3c88b282b358b0fbe41beeec2aa7e758c39))

### Features

* add dplint package for linting Datapacks ([91f451c](https://github.com/codeneos/vlocode/commit/91f451cdf326dd7650422c10d6ace264859c6f2f))

## [2.4.5](https://github.com/codeneos/vlocode/compare/v2.4.4...v2.4.5) (2026-09-02)

### Bug Fixes

* **vlocity-deploy:** OmniProcess datapacks with a version number did not deploy as the script did not get deactivated ([47d752b](https://github.com/codeneos/vlocode/commit/47d752bbe667b6561657edd4eb1e69fcf803f955))

## [2.4.4](https://github.com/codeneos/vlocode/compare/v2.4.3...v2.4.4) (2026-09-02)

### Bug Fixes

* **datapackExpander:** simplify sorting logic by using utility function ([72166d3](https://github.com/codeneos/vlocode/commit/72166d31a5288cad98c095fb34668938f8b81b31))
* **vlocity-deploy:** restore CI validation ([ffbf74c](https://github.com/codeneos/vlocode/commit/ffbf74ce756b14fa1134c8d04c86d90190ab4faf))
* **vlocity-deploy:** use sortFields for embedded records ([8a1e60a](https://github.com/codeneos/vlocode/commit/8a1e60a608500c5aa691c1ab469352065a8a25b2))
* **vlocity:** update matching key fields and ignore fields in OmniStudio datapack definitions ([2f720a7](https://github.com/codeneos/vlocode/commit/2f720a7da101940c67a7403cf51c420f9a3cf787))
* **vlocity:** update matching key fields to use OmniProcessVersionNumber ([4d3b01a](https://github.com/codeneos/vlocode/commit/4d3b01a32346f9935477a05d36290dd6f212ac7b))

### Features

* **vlocity:** allow purging of just extra records during a deployment ([f2e20a7](https://github.com/codeneos/vlocode/commit/f2e20a77639f9a7a03506bdd1d94ce1836f48ec5))

## [2.4.3](https://github.com/codeneos/vlocode/compare/v2.4.2...v2.4.3) (2026-08-28)

### Bug Fixes

* **omniscript:** support singleton datapack elements ([2900df2](https://github.com/codeneos/vlocode/commit/2900df28113108ea1a472ff9c26085175169ada6))
* **salesforce:** generalize namespace handling ([911fee4](https://github.com/codeneos/vlocode/commit/911fee4e4cbfea437b1363f7400c2881ad236438))
* **salesforce:** honor RecordFactory proxy override ([6037a25](https://github.com/codeneos/vlocode/commit/6037a251cfe872fcc9d8a4e92b545b7914006c7e))
* update exportMode logic in DatapackDefinitionRegistry ([1bc77f1](https://github.com/codeneos/vlocode/commit/1bc77f1fad280e459754b77a900b4e89194c036e))
* **vlocity-deploy:** correct OmniStudio metadata conversion ([6aecadb](https://github.com/codeneos/vlocode/commit/6aecadb1f4117f022c7c9377d543950f8c5f187b))
* **vlocity-deploy:** resolve OmniStudio export definitions ([754dc8e](https://github.com/codeneos/vlocode/commit/754dc8eb9ea2ac9128b7ebbc3c03bffa391b2dee))
* **vlocity:** preserve Data Mapper metadata semantics ([de778a1](https://github.com/codeneos/vlocode/commit/de778a18c93b9138b5571383c283df24a75f435e))
* **vscode:** keep source-backed editors in sync ([4e6d844](https://github.com/codeneos/vlocode/commit/4e6d844acb28b95f473ff870e398d4b2be4d48ec))
* **vscode:** preserve datapack definition scope ([96a884a](https://github.com/codeneos/vlocode/commit/96a884aabeead88aefb5bfb72e77dd56d0a5fda7))
* **vscode:** save synchronized source documents ([4cf9ca8](https://github.com/codeneos/vlocode/commit/4cf9ca85255aa9b285705c9a2ad6676c8403cac9))

### Features

* **vscode:** show Integration Procedure loading state ([0ac35a9](https://github.com/codeneos/vlocode/commit/0ac35a9ef726be19a954a455fe69bddd292e4dab))

## [2.4.2](https://github.com/codeneos/vlocode/compare/v2.4.1...v2.4.2) (2026-08-24)

### Bug Fixes

* add exclude patterns for test files in TypeDoc configuration ([e02a138](https://github.com/codeneos/vlocode/commit/e02a138a93f9dea85982c404383fe2a81471eaf8))
* change socker pooling to lifo to avoid stale sockets on slow CI environments ([2415183](https://github.com/codeneos/vlocode/commit/2415183190a1806ce77367629e82944d46d46229))
* disable inferred matching keys for deployment records and update matching key context ([bf505c8](https://github.com/codeneos/vlocode/commit/bf505c80e5242171f8658a348fe17844bbaf30ec))
* export and refresh from UI ignore global and keyless defintiions from custom definition fules ([d486ddc](https://github.com/codeneos/vlocode/commit/d486ddcdbaf876cfeae066a66d6b196f213f283e))
* exporter doesn't properly sort records in datapacks ([8fb972b](https://github.com/codeneos/vlocode/commit/8fb972bcc622938952e8076bb9e311eb68e157ce))
* remove unnecessary matchingKeyFields and ignoreFields from OmniDataTransformItem ([7958f30](https://github.com/codeneos/vlocode/commit/7958f308dd7b2b3b267a9c5750cf458b82c3ccb9))
* simplify parent item linking in OmniDataTransformationSpec ([6650613](https://github.com/codeneos/vlocode/commit/6650613d6ca6204550c0a8e9c8046198a49301fa))

## [2.4.1](https://github.com/codeneos/vlocode/compare/v2.4.0...v2.4.1) (2026-08-05)

### Bug Fixes

* only add definitions in datapack explorer if they are confirmed available ([6dbdb93](https://github.com/codeneos/vlocode/commit/6dbdb935157851bba90f7f457a16fdd76a4f143e))
* open-in-org failed to use the correct query when multiple exist to find the SF Id ([0bc4505](https://github.com/codeneos/vlocode/commit/0bc4505cf087eb8092822039c7d54e40d844baeb))
* saving datapacks back doesn't properly expand them and can duplicate new folders as the datapack is saved into a different folder all together ([7e69dc1](https://github.com/codeneos/vlocode/commit/7e69dc1444a1effb3787e0f244c17fe873299be2))

### Features

* simplify datapack type resolution and remove unused parameters in loadJson and resolveValue methods ([b20050b](https://github.com/codeneos/vlocode/commit/b20050b797acd9dc30c354b8bee894e8f232f0a1))
* update default API version to 66.0 in SalesforceConnection ([155cab6](https://github.com/codeneos/vlocode/commit/155cab6c83dc0ac2d5de2dd2e8a444a63243ee97))

# [2.4.0](https://github.com/codeneos/vlocode/compare/v2.3.0...v2.4.0) (2026-08-03)

### Bug Fixes

* add default lifecycle policy to InjectableDecorator and improve export command definition reloading ([b6dd169](https://github.com/codeneos/vlocode/commit/b6dd169baeff710e067d7983c7e1fd4dbfd956c6))
* address datapack comparison review feedback ([897d017](https://github.com/codeneos/vlocode/commit/897d0173e9696a64162953b93b918a9fa3029776))
* avoid regex backtracking in file names ([fa1d939](https://github.com/codeneos/vlocode/commit/fa1d939ce821b60642be89f9cdcc869cc10bba6b))
* cancelling a deployment marked unprocessed records as failed or skipped ([9f3b8c9](https://github.com/codeneos/vlocode/commit/9f3b8c909268598f9d0ce07b90bf6bf7c4a6966d))
* do not retry record errors that are deterministic ([3908ee3](https://github.com/codeneos/vlocode/commit/3908ee36ec6081687fa04cb8c0e6354021f60015))
* embedded objects defined by relationshipName always failed with an empty filter ([7a76bbd](https://github.com/codeneos/vlocode/commit/7a76bbdb062a8728cce1b6359ca8f66ae5784124))
* enhance error handling for connection interruptions in HttpTransport ([1b7bb7e](https://github.com/codeneos/vlocode/commit/1b7bb7ec25d5763f2d470cf22ef67733b698f334))
* global key field detection never matched namespace-prefixed fields ([1a0b7f3](https://github.com/codeneos/vlocode/commit/1a0b7f38414f5ad77434784cdcf282267a4cf0fb))
* harden Salesforce field and query handling ([b890ead](https://github.com/codeneos/vlocode/commit/b890eadb9c7eced102cab8dd453b979b7e300f3d))
* inline css-tree JSON data in bundles ([63ede89](https://github.com/codeneos/vlocode/commit/63ede8907ad8fc55a3556ff7f8d7dbc417e439e1))
* lazily initialize OmniScript LWC compiler ([078de02](https://github.com/codeneos/vlocode/commit/078de02ab43fca9d91240b1a327889a7c5501b57))
* matching key regression on export ([dd67a95](https://github.com/codeneos/vlocode/commit/dd67a9513c2902cee454f9cd7d1523f01130c5c6))
* only verify datapack-set fields after deploy to avoid spurious global key updates ([df1867e](https://github.com/codeneos/vlocode/commit/df1867ebe5a8b349ef9981dbd9504c3e38ba0ba8))
* records skipped for unresolved internal dependencies not counted as skipped ([cdbe1b3](https://github.com/codeneos/vlocode/commit/cdbe1b3fa1f67084edc8abb05d42282c2751eaa2))
* render formula editor controls within modal ([0398265](https://github.com/codeneos/vlocode/commit/0398265ceced1b4d18c719893c94e37ffe7e1e15))
* throw on expanded datapack file name collisions instead of overwriting ([4210415](https://github.com/codeneos/vlocode/commit/4210415b6436530fb11698a9a5b854b1dcb84fa0))

### Features

* add bulk-extracted datapack comparer ([a26f72d](https://github.com/codeneos/vlocode/commit/a26f72d9c52bfb4d9f7755d0ae598b1f6b71ab49))
* add createStreamLogInterceptor for redirecting formatted console logs to a separate stream ([095c7bf](https://github.com/codeneos/vlocode/commit/095c7bf663436d350d0b0c5221aa10ae7cc84dcb))
* add cssTreePatch plugin for handling css-tree browser data modules ([2a174a6](https://github.com/codeneos/vlocode/commit/2a174a683f20e6382e5219548612f6317794be17))
* add datapack comparison CLI reports ([ce6c47f](https://github.com/codeneos/vlocode/commit/ce6c47f372261635e0874f3c6e4264946f077ed6))
* add embedded-aware datapack compare ([#469](https://github.com/codeneos/vlocode/issues/469)) ([e9ae652](https://github.com/codeneos/vlocode/commit/e9ae6523f4b35da6ef4ba52d048a3dc5a9a99d0a))
* add handling for records with missing parent references to report them as missing ([6765821](https://github.com/codeneos/vlocode/commit/676582196776876db4080a7c544ae0f2434ecf6e))
* enhance QueryFormatter to support namespace placeholders with optional namespace service ([e97178e](https://github.com/codeneos/vlocode/commit/e97178e00c8385ff82cbd2eebd397cd3ba876e5e))
* preserve in-sync embedded deployment records ([11bc505](https://github.com/codeneos/vlocode/commit/11bc505dfcd0ebde503de1452ee044c9f1d84b45))
* update TypeScriptCompilerPlugin to handle empty JS source cases ([4b1555c](https://github.com/codeneos/vlocode/commit/4b1555c2dde53298976284c0c82a2e8cb394ece8))

### Performance Improvements

* avoid quadratic record matching in lookupMultiple ([e7bb457](https://github.com/codeneos/vlocode/commit/e7bb457e2df41582695c97f8e8187d80d984ec54))
* memoize circular dependency detection ([2b8c6ec](https://github.com/codeneos/vlocode/commit/2b8c6ecbb7a66ebd8d0eda3132c3069995f6f146))
* parallelize chunked Salesforce lookups ([503abb9](https://github.com/codeneos/vlocode/commit/503abb949ef606793946e224d74c07438aacbce7))

# [2.3.0](https://github.com/codeneos/vlocode/compare/v2.2.1...v2.3.0) (2026-07-02)

### Bug Fixes

* address PR review feedback ([ef9de82](https://github.com/codeneos/vlocode/commit/ef9de828d8e216e6adf1c991369c046c1fd3db73))
* **datamapper:** warn instead of failing preview ([68cb098](https://github.com/codeneos/vlocode/commit/68cb098cc31109c2ed94ca01b6a0e58be136fc05))
* **datapack-exporter:** ensure CurrencyIsoCode is not ignored for PricebookEntry ([4afb725](https://github.com/codeneos/vlocode/commit/4afb725491cf5a19c241d0d996b78b67184554de))
* lookupIds drops the CancellationToken not allowing the lookup to cancel ([5d29aea](https://github.com/codeneos/vlocode/commit/5d29aeab4b4df7f9fa2360b5df68b07bbd93a927))
* **record-batch:** optimize addUpdate method to track unique IDs and prevent duplicates ([bf40a4c](https://github.com/codeneos/vlocode/commit/bf40a4cef805f285c81ab688ff639539f497f486))
* **util:** create missing sfdx config on org switch ([0c866fd](https://github.com/codeneos/vlocode/commit/0c866fd7384673ef0eaa1c9348397c23fbfc82b5))
* Vlocode CLI uses old API version ([a382df4](https://github.com/codeneos/vlocode/commit/a382df4a7c011bd59e890e8135280d37a82c9c26))
* **webviews:** bridge Monaco clipboard shortcuts ([832f7ff](https://github.com/codeneos/vlocode/commit/832f7ffa14c6fe9b4a85501b406f96155fb8cad9))
* **webviews:** polish designer layout styling ([8717229](https://github.com/codeneos/vlocode/commit/8717229daf8291c18e5d62d36faf1c73c47fae83))

### Features

* add new file wrirter for logging to a file as NDJSON ([6e2bb7d](https://github.com/codeneos/vlocode/commit/6e2bb7da7ae7ee59c65efba1c3f78636aa3d2080))
* beafify the export command console output when running in an interactive non-CI term context ([37d5f79](https://github.com/codeneos/vlocode/commit/37d5f79c9fd05a29ffb845b42bd7973436cac56d))
* **datapack-deployment:** optimize dependency handling with indexed lookups for improved performance ([4be3e03](https://github.com/codeneos/vlocode/commit/4be3e03a1c9c6b2356ff25f8763d8a1f2d51bcdc))
* **datapack-lookup:** optimize record matching with indexed lookups and normalized keys ([e7e5fd1](https://github.com/codeneos/vlocode/commit/e7e5fd1a96a78f398e6c1e0efba21205d9b28cbb))
* **datapack:** add cancellation support for dependency resolution ([0d591ac](https://github.com/codeneos/vlocode/commit/0d591ac30918cde660276f24bfd1268b98f19cd6))
* export and refresh commands use custom definitions ([83845f4](https://github.com/codeneos/vlocode/commit/83845f413cab334b1e8574bca88f6d1a4b22d3c8))
* **export:** reference-aware source keys, strict matching keys ([18134b4](https://github.com/codeneos/vlocode/commit/18134b4b2af10412562ff1e9de84667784837961))
* **http:** add request count for tracking HTTP requests across instances ([2b2b15b](https://github.com/codeneos/vlocode/commit/2b2b15be2d6ebdc8482b99cc98938441f48fb367))
* improve export command using progress bar ([f7ad6c9](https://github.com/codeneos/vlocode/commit/f7ad6c9d3a50ef1a4b93464b3b0783bfef415e93))
* **ip-editor:** open referenced mapper and class files ([d5b0daf](https://github.com/codeneos/vlocode/commit/d5b0daf98f5a7ee54f4d5959de852bb14e32108d))
* support complex filters in a multi lookup ([f202410](https://github.com/codeneos/vlocode/commit/f2024100fac88050d83b6660ad899f8de945610e))

### Performance Improvements

* **export:** batch embedded child lookups across the chunk ([8130115](https://github.com/codeneos/vlocode/commit/8130115ec6db2e6d0d527b55b21cbd84ec904bbd))

## [2.2.1](https://github.com/codeneos/vlocode/compare/v2.2.0...v2.2.1) (2026-06-12)

### Features

* deterministic datapack source keys on export ([#457](https://github.com/codeneos/vlocode/issues/457)) ([ab4802d](https://github.com/codeneos/vlocode/commit/ab4802d76524cd6007c10d1a4789fbb390970180))

# [2.2.0](https://github.com/codeneos/vlocode/compare/v2.1.3...v2.2.0) (2026-06-09)

### Bug Fixes

* **datapackExporter:** add sync fields as UNWRITABLE_FIELDS list ([161724b](https://github.com/codeneos/vlocode/commit/161724b079e830d3af979b8f17f441b3fe5eb911))
* **datapackRecordFactory:** handle null record types and improve field validation warnings ([8140bf6](https://github.com/codeneos/vlocode/commit/8140bf683e18298ec08412f41569dcc9b952031e))
* **datatpackExporter:** prioritize system unique matching key fields before name field for objects that do not have a matching key specified ([2c6b35c](https://github.com/codeneos/vlocode/commit/2c6b35ce6e0e71356010064bae600d6a17fe4bd4))
* **matchingFields:** update matching key field normalization to handle namespace placeholders ([e190ee7](https://github.com/codeneos/vlocode/commit/e190ee7824f00d4a3a20f64d45dbbb7b05dd9467))

### Features

* **metadata:** add support for exporting of child components such as field ([eb03251](https://github.com/codeneos/vlocode/commit/eb03251c0c6d7fb36fc0f5e14e6341f842f781d6))
* **metadata:** refactor outputDeployResult to simplify handling of deploy results and improve message retrieval ([e588b27](https://github.com/codeneos/vlocode/commit/e588b272d32a17e8625c2eb37094f162a81e4421))
* modularize designer UIs to improve maintenace and fix formula has unsupported functions ([bb9e154](https://github.com/codeneos/vlocode/commit/bb9e15437fe9e85ce4b2e55e080e972795ab0b47))
* **salesforce:** enhance handling of folder types metadata on export ([946ffe6](https://github.com/codeneos/vlocode/commit/946ffe63537d50c7700baac5c74726ef0b7d7bc3))

## [2.1.3](https://github.com/codeneos/vlocode/compare/v2.1.2...v2.1.3) (2026-05-20)

### Bug Fixes

* **datapackDeployment:** fix bug in retry logic for generic record errors causing only spec errors to be retried properly but falling outside the retry budget. ([5fd8f30](https://github.com/codeneos/vlocode/commit/5fd8f30b9b80b52526f96905502932810b25f065))
* **datapackExporter:** add ignoredObjects list to prevent processing of specific Salesforce objects such as RecordType, User and Group ([c0f98ca](https://github.com/codeneos/vlocode/commit/c0f98cad7bbcfb990cbbd879c96339cfc7c6c89c))
* include datapack-level deploy errors in messages ([7ec7ed9](https://github.com/codeneos/vlocode/commit/7ec7ed9897ac87d27c2d520edbe0f32bf6e3f502))
* pre-deploy spec errors causing a record to be set to failed are still attempt for a deployment ([35f7593](https://github.com/codeneos/vlocode/commit/35f75938231f83bcf9dfcf9f0bc347ed5107dcc4))

## [2.1.2](https://github.com/codeneos/vlocode/compare/v2.1.1...v2.1.2) (2026-05-19)

### Bug Fixes

* **datapackLoader:** validate JSON structure and enhance error handling in loadJson method ([0fe0d1b](https://github.com/codeneos/vlocode/commit/0fe0d1b255ca4caa24125551e93eda6234e640d4))
* **queryConditionBuilder:** correct operator check in fromObject method ([84b7b44](https://github.com/codeneos/vlocode/commit/84b7b44334737a7c91d816167bf00d9792461427))

## [2.1.1](https://github.com/codeneos/vlocode/compare/v2.1.0...v2.1.1) (2026-05-19)

### Bug Fixes

* **datapackDeployer:** check for Vlocity org before setting trigger state ([b82b195](https://github.com/codeneos/vlocode/commit/b82b195f406a74d9263d6e0bba997167081024bf))
* enhance message handling and add saved state in data mapper editor ([51c2eb3](https://github.com/codeneos/vlocode/commit/51c2eb3601fd028e44fb2d1e1ef77d0a9ef74788))

# [2.1.0](https://github.com/codeneos/vlocode/compare/v2.0.3...v2.1.0) (2026-05-19)

### Bug Fixes

* correct parameter order in constructor and normalize filter values ([658e58c](https://github.com/codeneos/vlocode/commit/658e58ceda0368c33df5fd57160f5faa9498834b))
* docs command fails in ci builds due to generate-export-definitions not running ([11f00ca](https://github.com/codeneos/vlocode/commit/11f00cae1ccae1e5a4a0b92cbdf2bf56cefaec57))
* JSDOM errors due bundling no including required changes ([6fb4104](https://github.com/codeneos/vlocode/commit/6fb41047272b71506933f6a8cf3d7e6af83beab1))
* packages on NPM for version 2 of vlocode are incorrectly packaged ([52395a4](https://github.com/codeneos/vlocode/commit/52395a4791aa2c73aed9ec95942fb98bbe62ff2f))
* **vlocity-deploy:** preserve per-request scope during datapack expansion ([7c71c8e](https://github.com/codeneos/vlocode/commit/7c71c8e69543dda046e22ac07044d9c6af55df68))
* **vlocityNamespaceService:** ensure initialization check is performed in constructor and updateNamespace method ([af20f6c](https://github.com/codeneos/vlocode/commit/af20f6c36587b3d19983dbce752465903bc3f971))
* vscode activity progress bar never exceeds 0 when total number of items exceeds 100 ([9e14664](https://github.com/codeneos/vlocode/commit/9e14664b0fd64bede989e86ec42ece9020be8ed8))

### Features

* add Integration Procedure editor for IPs and review styling for other editors allinging the integrated editor styles ([8aa6aec](https://github.com/codeneos/vlocode/commit/8aa6aec4a3b75d4bcb72249650ff2e692b53b63b))
* add support for displaying active flags for Flex Cards and Vlocity Card datapacks in the datapack explorer ([9132457](https://github.com/codeneos/vlocode/commit/91324571a0fe590d28b007e032f22b7d3ab68a8d))
* improve export performance when exporting multiple datapacks in direct export mode ([e0bb38f](https://github.com/codeneos/vlocode/commit/e0bb38fda0e7a01a64307cfd3e6e16b9195d1bde))
* improve Migration DataRaptor to export definition conversion logic ([14baae5](https://github.com/codeneos/vlocode/commit/14baae5b52d95972e1d970db605cdb90ceb099ba))
* update Node.js version to 24 in documentation workflow ([716e103](https://github.com/codeneos/vlocode/commit/716e103c3f6ad02123b5c3e920a7ae60229ad51a))

## [2.0.3](https://github.com/codeneos/vlocode/compare/v2.0.2...v2.0.3) (2026-05-14)

### Bug Fixes

* DataPack explorer incorrectly showed multiple root nodes with partially overlapping types this has been fixed ([5338f47](https://github.com/codeneos/vlocode/commit/5338f475c4e0e9d25f2d76873545bd17f00dcabb))
* DatapackConfigAccess doesn't preserve lookup proxy ([e0258b4](https://github.com/codeneos/vlocode/commit/e0258b47fe0b20384a5615283a63b61dffe1c173))
* enhance JSON editor options and import folding functionality in Monaco editor ([1a42ace](https://github.com/codeneos/vlocode/commit/1a42acecc04c289b8bef6a2b11870c911bfa2f44))
* enhance package namespace retrieval to handle multiple matches and exclude unmanaged packages ([a55e719](https://github.com/codeneos/vlocode/commit/a55e719fc2177641b352eeb5478981e6456f5894))
* honor extension of the file name when expanding ([00886dc](https://github.com/codeneos/vlocode/commit/00886dc4f28ce16426d56d503b2a9b1f99853ed2))
* improve error logging for DataPack configuration loading failure ([d7908ea](https://github.com/codeneos/vlocode/commit/d7908eaaf8862e44ca4f29c548492299dfd27e21))
* improve namespace initialization logic in VlocityNamespaceService to ensure proper handling of installed packages ([53a8455](https://github.com/codeneos/vlocode/commit/53a845524fa153c693c1303012667dd935c90688))
* improve Salesforce connectivity validation and handle missing username in datapack data provider ([e01c06e](https://github.com/codeneos/vlocode/commit/e01c06efd6713d9486ffd2c1c5856fa70ad0431c))
* missing replaceNamespace logic for Vlocity namespace ([bf381b5](https://github.com/codeneos/vlocode/commit/bf381b59fcb03f8642e9b00ffeeb4bd24867833d))
* update description in DatapackDefinitionRegistry and modify namespace handling in DatapackCategoryNode ([fe32252](https://github.com/codeneos/vlocode/commit/fe32252bf1ec9de6ff746c520396b15ec91a1dda))
* update task dependencies and commands for vscode-webviews ([660f2c8](https://github.com/codeneos/vlocode/commit/660f2c8d7ff90a5fec1a7211d9d399fccfb6c40e))

### Features

* add new Datapack Webview editor that allows editing of Datapacks through a simple SF like experience ([daf2a51](https://github.com/codeneos/vlocode/commit/daf2a5156ac18def396c7882ab7b9b7f3a2d836b))

## [2.0.2](https://github.com/codeneos/vlocode/compare/v2.0.1...v2.0.2) (2026-05-13)

### Bug Fixes

* when there are multiple Vlocity packages installed the code picked the first package even if that had no namespace. This fix changes the bevahior to only pickup packages that have a namespace (fixes [#449](https://github.com/codeneos/vlocode/issues/449)) ([c9f2a1f](https://github.com/codeneos/vlocode/commit/c9f2a1ff9f3cc0413f92a216c046e414bb4f98fb))

## [2.0.1](https://github.com/codeneos/vlocode/compare/v2.0.0...v2.0.1) (2026-05-13)

### Bug Fixes

* improve argument parsing in FormulaParser to handle parentheses and commas correctly ([eda98fd](https://github.com/codeneos/vlocode/commit/eda98fd8f7cb9cc402ff7dd666f295af7fec829e))
* prevent auto-generated matching keys from being processed in field matching ([9580201](https://github.com/codeneos/vlocode/commit/958020136e270af67d627e4a091068ac548ca241))
* prevent exporting related objects before fully resolving the local tree to avoid double exports ([44c44f1](https://github.com/codeneos/vlocode/commit/44c44f1b2ab5447efc443758f9e3411ec17722af))
* update API version examples and default value in package.json ([c2f824b](https://github.com/codeneos/vlocode/commit/c2f824bd38782aa36ee65f9f70625fd361543ae9))

### Features

* enhance export process by implementing export queue for async handling of object exports ([33fbdb4](https://github.com/codeneos/vlocode/commit/33fbdb4674f8c333cc11a4a3cda15b9c50065021))
* implement deferred lookup matching key expansion and enhance foreign key normalization ([5e9a57d](https://github.com/codeneos/vlocode/commit/5e9a57dd787142568a2606d0ba65940dec4f4f63))

# [2.0.0](https://github.com/codeneos/vlocode/compare/v1.42.0...v2.0.0) (2026-05-11)

### Bug Fixes

* add missing Monaco Editor CSS to styles in angular.json ([a11ff26](https://github.com/codeneos/vlocode/commit/a11ff26501383dce062412d512fc2692ee8a48a7))
* building the extension on windows does not patch Vlocity module properly for ESM compatibility ([74ec5e1](https://github.com/codeneos/vlocode/commit/74ec5e1dd8eafadaf4d597d1c8a5f45d0cf7a252))
* clean up tsconfig files by removing unnecessary options and ensuring path consistency ([d48525d](https://github.com/codeneos/vlocode/commit/d48525d3509fc07fc22d2528f9b45e1af56494b7))
* correct metadata id resolution and merge-field concat ([#447](https://github.com/codeneos/vlocode/issues/447)) ([4d10570](https://github.com/codeneos/vlocode/commit/4d10570b63b78a52bd76e34687b79dde308d118d))
* data mapper editor doesn't when files re in the OmniDataTransform folder ([3a77820](https://github.com/codeneos/vlocode/commit/3a778202e28affe4d5b073da58fc788717dd83d9))
* drop transform TS for LWC compiling as Node26 drops dupport for the transform option. Type srtipping is now the default mode. ([9e8716c](https://github.com/codeneos/vlocode/commit/9e8716c4c4ccfd7bb9c834542796da04f12831ad))
* enhance timeout handling in resumeOnce function and improve test cases for event resolution ([2518c07](https://github.com/codeneos/vlocode/commit/2518c0735e7b2ba7d69c93c4cae04c0a8f306e22))
* eslint parsing errors ([f2dee75](https://github.com/codeneos/vlocode/commit/f2dee753de094c5cc4e8702d488d3b2c3acc3266))
* improve cache lookup logic to handle missing records more efficiently ([10a4e51](https://github.com/codeneos/vlocode/commit/10a4e517c90cacfa02ef5575a9e5ba6a8949be80))
* improve robustness on windows of path related functions ([18f7e11](https://github.com/codeneos/vlocode/commit/18f7e118bc7087a35796f5f3aaa63f2dfc6782c8))
* normalize file paths for ignore pattern matching in SalesforcePackageBuilder ([8c26dd2](https://github.com/codeneos/vlocode/commit/8c26dd277a96cbe551036dff6a978953777eac57))
* resolve 4 bugs found in recent commits ([#444](https://github.com/codeneos/vlocode/issues/444)) ([1adf631](https://github.com/codeneos/vlocode/commit/1adf631c43547e29ad40be8b064141259f340061))
* restore build infrastructure and eliminate duplicate builds ([#445](https://github.com/codeneos/vlocode/issues/445)) ([34431fb](https://github.com/codeneos/vlocode/commit/34431fbda827f02ea001db8d72e4e75195d091bf))
* update CLI launch configurations to use .mjs files and enable source maps ([fa85ca9](https://github.com/codeneos/vlocode/commit/fa85ca9d17722284308c494c5dfe629c2dbeee4b))

### Features

* add angular compiler options for stricter template and injection checks ([5a67f74](https://github.com/codeneos/vlocode/commit/5a67f74e0602723e9eda74e3533ac6cdc397a7c7))
* add direct expansion support for VlocityDatapackService ([033d7a0](https://github.com/codeneos/vlocode/commit/033d7a00b95f34510e7db6dea2aea7bea35ee2a7))
* add OmniStudio formula language service and related components ([203bd0c](https://github.com/codeneos/vlocode/commit/203bd0cf520109745f6eb8571b1ff90cc5bf41e6))
* add support for parsing conditions and only displaying datapacks matching in the explorer ([3a868b5](https://github.com/codeneos/vlocode/commit/3a868b51bba75bbcef1b169dc12ccabfcafc039a))
* **datamapper:** add data mapper execution support running/previewing a data mapper ([da4f679](https://github.com/codeneos/vlocode/commit/da4f6791e15873ce6bb9749b7dd46ab64e2586ef))
* enable preview support for Extract and Transform data mappers from VSCode ([d505c26](https://github.com/codeneos/vlocode/commit/d505c260a29148083b925764b6eaa17da2adb641))
* enhance datapack export functionality and configuration ([ceb1a01](https://github.com/codeneos/vlocode/commit/ceb1a01ebabd8c4ed120f2c1f8d7be8a02894d13))
* enhance datapack export functionality and improve clear method in DatapackExportDefinitionStore ([d65dbf4](https://github.com/codeneos/vlocode/commit/d65dbf406f64a6c33d021254e72b11be8a30d4ba))
* enhance dependency injection with new constructor argument support and update export definitions schema ([adf31b3](https://github.com/codeneos/vlocode/commit/adf31b3f4e257ea5d218303fd699def51b870135))
* enhance direct export to handle multiple expanded results and write to filesystem ([d9433af](https://github.com/codeneos/vlocode/commit/d9433af516b4caf5130c12b7ee6455a03f329b6e))
* improve direct export functions to match standard datapack export ([110d966](https://github.com/codeneos/vlocode/commit/110d9668c1e94fda7dd735ca94c2d98802e3ab86))
* improve export performance by optimizing async processing of exports ([dad762b](https://github.com/codeneos/vlocode/commit/dad762bb21e2964ed8863ecc409c24f8b85e7ffc))
* initialize global scope in DatapackExportDefinitionStore and clean up export mode in DatapackDefinitionRegistry ([b761336](https://github.com/codeneos/vlocode/commit/b7613364f7278ce30f04d3792b61f868c4dfe7d1))
* integrate new export command in CLI with a job/export file support ([efa74ef](https://github.com/codeneos/vlocode/commit/efa74ef3ab6f082feb679711190e28952b6caf86))
* integrate vlocity package and enhance formula evaluation types ([8e4fdac](https://github.com/codeneos/vlocode/commit/8e4fdacb9aa284f765bddce4be54a8d0cef6ce1e))
* optimize export path using query cache ([8db8ef7](https://github.com/codeneos/vlocode/commit/8db8ef7f2bf468136bb0ffe0576b8146b466ab03))
* switch logging to only use the output panel as it performs better and now also has syntac highlighting support. This avoids poluting the terminal tabs and is much more inline with VSCode standards. ([bc77355](https://github.com/codeneos/vlocode/commit/bc77355f47a68cc2f39e819d9046beaec2b4324f))
* update custom datapack definition loading to include file scope in returned definitions ([4cad6cb](https://github.com/codeneos/vlocode/commit/4cad6cb8441de67b9810038b5908ac258df55fb0))
* update datapack definitions to refine matching key fields and add filters for integration procedures ([ec85b05](https://github.com/codeneos/vlocode/commit/ec85b0505aca3f955274fcab834e88ba7ae1c838))
* update problem matcher in tasks.json and add DataMapper XML conversion test ([577c3b9](https://github.com/codeneos/vlocode/commit/577c3b954d7ad2878be05d39c8d273b32a0b77c3))

# [1.42.0](https://github.com/codeneos/vlocode/compare/v1.41.2...v1.42.0) (2026-05-06)

### Bug Fixes

* enhance error handling for EXCEEDED_ID_LIMIT in getEntityDefinition method ([8cba50a](https://github.com/codeneos/vlocode/commit/8cba50ac50caf15f3f5063dfc8df0b9347b5639c))
* handle null values in datapack expansion logic ([f514d4f](https://github.com/codeneos/vlocode/commit/f514d4f88c3d440a7bc14b06c8b6fc71050522cc))
* npm package checks out wring ref ([3276450](https://github.com/codeneos/vlocode/commit/3276450a933665cb7ace0d08a3793115707b782d))
* **salesforce:** field matching case sensitivity ([c6bf17c](https://github.com/codeneos/vlocode/commit/c6bf17c0d80131c7f1f48be1a3d84ab78ecc0a4d))
* socket leak on 302 redriect responses (edge-case) ([e9c42c3](https://github.com/codeneos/vlocode/commit/e9c42c37149eaca2efb2f4a9b4ca2155638720bf))
* update import paths for ApexSourceStatus and adjust TypeScript version in package files ([20bf38b](https://github.com/codeneos/vlocode/commit/20bf38b114530f675b2f496463bbe867dfb3dae6))

### Features

* add method to retrieve final package components with optional filtering ([a050dfb](https://github.com/codeneos/vlocode/commit/a050dfb3a14575e25f77f6c3bf5953894c48555c))
* add new data mapper UI to edit data mappers from VS Code ([9c81874](https://github.com/codeneos/vlocode/commit/9c81874938721d532ba45fa346278c96a543bac4))
* add support for exporting data packs from OmniStudio orgs and using custom export definitions on non-vlocity orgs ([b67dbba](https://github.com/codeneos/vlocode/commit/b67dbba7d23ad7a1c1ece8f6b26d8d7ce8f6c742))
* add tests for DatapackExporter and DatapackExpander functionality ([6eb5a4b](https://github.com/codeneos/vlocode/commit/6eb5a4bd5db8ca80d04591b98cc6837d4c958109))
* enhance httpRequest method with retry logic for connection errors ([af79ea8](https://github.com/codeneos/vlocode/commit/af79ea863b54818c93944b1f3085a6a87d096ce2))
* enhance SalesforcePackageBuilder to support mixed content bundles like DigitalExperienceBundle ([#439](https://github.com/codeneos/vlocode/issues/439)) ([bf755b1](https://github.com/codeneos/vlocode/commit/bf755b104e42cff897a469b1c621efb4b95b2fd9))
* implement eager flushing of pending records to optimize memory usage ([71810eb](https://github.com/codeneos/vlocode/commit/71810ebc9b1b74a4c95fa92c6369be74737504e3))
* refactor datapack export logic to support non omnistudio orgs ([5bcf434](https://github.com/codeneos/vlocode/commit/5bcf434cb43c4eb82cbfb42b774dfade3a93cccf))
* **salesforce:** add namespace replace support to SalesforceService ([cfcbb33](https://github.com/codeneos/vlocode/commit/cfcbb3370b88598e980fd0c61b0872dc66f464f6))
* update RestClient methods to support Buffer type for request bodies ([9c37d47](https://github.com/codeneos/vlocode/commit/9c37d475ed9b87d9f93e649147a3d43ed9df010d))
* **util:** add object property aliasing and readonly modifiers ([e96410b](https://github.com/codeneos/vlocode/commit/e96410bd4a8999eefdc0afa344c2fd8f4bf8ebd4))
* **vlocity-deploy:** add support for legacy migration dataraptor conversion ([b98d329](https://github.com/codeneos/vlocode/commit/b98d329fdf8cfc66cd5e11f569bddf11a18c4ff7))
* **vlocity-deploy:** support complex filters and embedded lookups in datapack exporter ([c769627](https://github.com/codeneos/vlocode/commit/c7696277ffbc2d0a435eceac2469ba627463ea09))

### Performance Improvements

* **util:** accelerate salesforce namespace prefix removal ([cf79d5a](https://github.com/codeneos/vlocode/commit/cf79d5aff2dd104f1422d0ff6c414470ee348873))
* **util:** improve primitive comparison with direct char scanning ([98ebf7b](https://github.com/codeneos/vlocode/commit/98ebf7bfab217a468aca870230e4ffbe5d2177b1))
* **util:** optimize string utilities and format regex ([ec1cca7](https://github.com/codeneos/vlocode/commit/ec1cca7a5424279912b7231a545cc2caaecbbeba))

## [1.41.2](https://github.com/codeneos/vlocode/compare/v1.41.1...v1.41.2) (2026-02-26)

### Bug Fixes

* faulty publishConfig in package.json for sass module ([dae4286](https://github.com/codeneos/vlocode/commit/dae4286d882efccde0e9ae88ee4e9dc0c76a6f94))

## [1.41.1](https://github.com/codeneos/vlocode/compare/v1.41.0...v1.41.1) (2026-02-26)

### Bug Fixes

* lock file error ([986f168](https://github.com/codeneos/vlocode/commit/986f16898bcffe5f71be335f838ba9d0840fd036))
* when industries/vlocity is not installed avoid loading industries specific components and warn the user instead of throwing a hard error ([4b5f3e7](https://github.com/codeneos/vlocode/commit/4b5f3e79f2f1c0728bf7de41478ce532e608f514))

### Features

* support for connecting using OAuth2 Client Credentials when an ECA has been setup in the target org ([43f3180](https://github.com/codeneos/vlocode/commit/43f318095649677f5ef6879a845a60764e3b3bf8))

# [1.41.0](https://github.com/codeneos/vlocode/compare/v1.40.1-rc.0...v1.41.0) (2026-02-25)

**Note:** Version bump only for package vlocode-project

## [1.40.1-rc.0](https://github.com/codeneos/vlocode/compare/v1.40.0-beta-4...v1.40.1-rc.0) (2026-02-25)

### Bug Fixes

* add type definition for UserConfig in tsdown configuration ([97c8d91](https://github.com/codeneos/vlocode/commit/97c8d91492755a81538b4b81040103d3c23754fc))
* build failing due to tsdown upgrade ([29799b8](https://github.com/codeneos/vlocode/commit/29799b8b1c136e8b69c93cafdedfd233d419419c))
* do not report error when Vlocity package is missing to allow use of Vlocode without vlocity ([70a4f84](https://github.com/codeneos/vlocode/commit/70a4f847f405eb76e64c0e7ee0118431b19f477d))
* for longer deployments report errors during deployment instead of only at the end. ([f13346b](https://github.com/codeneos/vlocode/commit/f13346bcacecf05b209ecd4ff721aac3ba3213c6))
* omniScript access does to check for language when deploying scripts. When a script is both deployed as IP as well as an OmniScript it will only activate the IP or the OmniScript not both. ([3ff1bdb](https://github.com/codeneos/vlocode/commit/3ff1bdbc263189703c5594ab8805abaa9dbc26d2))
* package builder does not ignore common hidden files causing errors while deploying static resources ([688e492](https://github.com/codeneos/vlocode/commit/688e492712dc0ecd404b58063ff2279948d23b10))
* TokenReplacement plugin does not skip binary ([3fa2bb6](https://github.com/codeneos/vlocode/commit/3fa2bb6f528f4700f09240f07c9fa0d3fb1a9d22))
* typedoc fails to generate documentation ([50d103f](https://github.com/codeneos/vlocode/commit/50d103f5f4025d0e1d888566f3486c690e020945))
* typo in unit tests strings ([8fcf971](https://github.com/codeneos/vlocode/commit/8fcf971ea95079a4b169d500e9774538ced2613a))

### Features

* add new wrap decorator that can be used to wrap properties with decorators. It is not called decorate as there is an existing decorator which is used on classes ([b5430b6](https://github.com/codeneos/vlocode/commit/b5430b6e5cfa764c528c907c9dec5b275fba45de))
* add support for OpenVSX.org publishing into the pipeline (see [#427](https://github.com/codeneos/vlocode/issues/427)) ([12fa0a5](https://github.com/codeneos/vlocode/commit/12fa0a5cb9224275d28ceb4ee33e2360bc2a1f9a))
* allow creation of a retrieve package from a build package to allow conversion of source code ([cadc341](https://github.com/codeneos/vlocode/commit/cadc3419556d30672ad126928949cac318713910))
* optimize package builder to increase package building speed when dealing with manu decomposed metadata types ([f93318a](https://github.com/codeneos/vlocode/commit/f93318a608f4818c8285f3737cbe31ed4a397e24))
* support creating a SalesforcePackage from a zip file buffer. This allows loading of previously generated build artifacts for propegation for SOX compliant build pipelines ([e4c88ee](https://github.com/codeneos/vlocode/commit/e4c88ee1d7e098d30ec1a5f53bb74ad773344f1c))

# [1.40.0-rc.1](https://github.com/codeneos/vlocode/compare/v1.40.0-beta-4...v1.40.0-rc.1) (2026-02-23)

### Bug Fixes

* do not report error when Vlocity package is missing to allow use of Vlocode without vlocity ([70a4f84](https://github.com/codeneos/vlocode/commit/70a4f847f405eb76e64c0e7ee0118431b19f477d))
* for longer deployments report errors during deployment instead of only at the end. ([f13346b](https://github.com/codeneos/vlocode/commit/f13346bcacecf05b209ecd4ff721aac3ba3213c6))
* omniScript access does to check for language when deploying scripts. When a script is both deployed as IP as well as an OmniScript it will only activate the IP or the OmniScript not both. ([3ff1bdb](https://github.com/codeneos/vlocode/commit/3ff1bdbc263189703c5594ab8805abaa9dbc26d2))
* package builder does not ignore common hidden files causing errors while deploying static resources ([688e492](https://github.com/codeneos/vlocode/commit/688e492712dc0ecd404b58063ff2279948d23b10))
* TokenReplacement plugin does not skip binary ([3fa2bb6](https://github.com/codeneos/vlocode/commit/3fa2bb6f528f4700f09240f07c9fa0d3fb1a9d22))
* typedoc fails to generate documentation ([50d103f](https://github.com/codeneos/vlocode/commit/50d103f5f4025d0e1d888566f3486c690e020945))
* typo in unit tests strings ([8fcf971](https://github.com/codeneos/vlocode/commit/8fcf971ea95079a4b169d500e9774538ced2613a))

### Features

* add new wrap decorator that can be used to wrap properties with decorators. It is not called decorate as there is an existing decorator which is used on classes ([b5430b6](https://github.com/codeneos/vlocode/commit/b5430b6e5cfa764c528c907c9dec5b275fba45de))
* add support for OpenVSX.org publishing into the pipeline (see [#427](https://github.com/codeneos/vlocode/issues/427)) ([12fa0a5](https://github.com/codeneos/vlocode/commit/12fa0a5cb9224275d28ceb4ee33e2360bc2a1f9a))
* allow creation of a retrieve package from a build package to allow conversion of source code ([cadc341](https://github.com/codeneos/vlocode/commit/cadc3419556d30672ad126928949cac318713910))
* optimize package builder to increase package building speed when dealing with manu decomposed metadata types ([f93318a](https://github.com/codeneos/vlocode/commit/f93318a608f4818c8285f3737cbe31ed4a397e24))
* support creating a SalesforcePackage from a zip file buffer. This allows loading of previously generated build artifacts for propegation for SOX compliant build pipelines ([e4c88ee](https://github.com/codeneos/vlocode/commit/e4c88ee1d7e098d30ec1a5f53bb74ad773344f1c))

# [1.40.0-beta-4](https://github.com/codeneos/vlocode/compare/v1.40.0-beta-3...v1.40.0-beta-4) (2025-11-10)

### Bug Fixes

* batch service unavailable when packaged with ocx ([04e4b27](https://github.com/codeneos/vlocode/commit/04e4b27c7047c86682a5e0267f4e1754e0e1a0fa))
* omniScripts compiled for standard runtime do not correctly set language property ([db23e45](https://github.com/codeneos/vlocode/commit/db23e45c27bdd5662e554800e6cd6f945f34f8f8))
* update instance and base URL references to use class properties ([d1a411e](https://github.com/codeneos/vlocode/commit/d1a411ef9e600085bd6d247e76725b8f0ff8dffe))

# [1.40.0-beta-3](https://github.com/codeneos/vlocode/compare/v1.40.0-beta-2...v1.40.0-beta-3) (2025-10-11)

### Bug Fixes

* apply token replacements only on UTF8 or ASCII text entries ([9256eaf](https://github.com/codeneos/vlocode/commit/9256eaf3670fa94b032050c0caef55cb8fcab4a4))
* correct mapping for IsOmniScriptEmbeddable to use IsReusable ([b7fe62d](https://github.com/codeneos/vlocode/commit/b7fe62d8e90c5328f89462f6b126005bf45c65e1))
* ensure proper merging of metadata attributes in expandMetadataChildren ([6845c17](https://github.com/codeneos/vlocode/commit/6845c17626e385396e9aff15dc77802eebad239c))
* handle errors in query execution and return empty results for FlexCardDefinitionAccess ([1215f3a](https://github.com/codeneos/vlocode/commit/1215f3a563396a913f2e7637f38e62aea5cd5869))
* handle errors in query execution and return empty results for OmniProcess and OmniScript records ([44e3994](https://github.com/codeneos/vlocode/commit/44e399485e810be11dbf3984b95a75aede93a7ec))

# [1.40.0-beta-2](https://github.com/codeneos/vlocode/compare/v1.40.0-beta-1...v1.40.0-beta-2) (2025-10-02)

### Bug Fixes

* handle undefined data in getFileData and provide default for empty jsSource in TypeScriptCompilerPlugin ([188d12d](https://github.com/codeneos/vlocode/commit/188d12db176b3485cf827ba54e3c9cfc6e9b6b5a))

# [1.40.0-beta-1](https://github.com/codeneos/vlocode/compare/v1.32.0...v1.40.0-beta-1) (2025-09-29)

### Bug Fixes

* add dependency injection for inner file system in CachedFileSystemAdapter constructor ([ffb4fab](https://github.com/codeneos/vlocode/commit/ffb4fab242a6d23738489ef95c92b109912b0be8))
* change ILogger import to type import for better compatibility ([0ec27b7](https://github.com/codeneos/vlocode/commit/0ec27b79727ab1d0fb8be5d28558df1a11014448))
* change import of SalesforceConnectionOptions to type import for isolatedModules: true ([ee4ada3](https://github.com/codeneos/vlocode/commit/ee4ada3b22c7a8974cf2eab1bcb629d4385d92f5))
* correct file array construction in DeleteMetadataCommand to avoid unnecessary nesting ([33dbce7](https://github.com/codeneos/vlocode/commit/33dbce70d8a45490bb7868d3eede570a56821764))
* correct import paths for SalesforceApexContentProvider and VirtualContentProvider for proper module resolution with tsdown ([4337b03](https://github.com/codeneos/vlocode/commit/4337b033f36e4dc2f3f13520de1060a0289c0b8f))
* do not register NamespaceService as injectable as it is a base type ([15cdca2](https://github.com/codeneos/vlocode/commit/15cdca2c409339cfdaf25cb8130670a66876d171))
* ensure metadata expansion sets the XML namespace ([2e45c6b](https://github.com/codeneos/vlocode/commit/2e45c6b40c21b481353069dff3f0f4ec9ae59953))
* errors in build system due to tsdown migration ([77f4125](https://github.com/codeneos/vlocode/commit/77f4125ac379c000b17cdd00bcfc1b5fd222bf2d))
* logger.null dynamic inline class breaks when bundled by tsdown ([1454517](https://github.com/codeneos/vlocode/commit/1454517e6984ddf3460fb2e7852afdd92a357bfb))
* **package:** update files array in package.json and adjust sourcemap setting in tsdown.config.mts ([f504bd2](https://github.com/codeneos/vlocode/commit/f504bd26799faf8a9e9395caa5fd331c46702515))
* settingsKey is undefined error when exporting datapacks in strict mode ([6537c6e](https://github.com/codeneos/vlocode/commit/6537c6ee81b16eb6787a22995df62a4b60331f67))
* **sfdx:** improve error handling for SFDX logger memory logging setup ([910d747](https://github.com/codeneos/vlocode/commit/910d747713548f2459453ea127ca176dae4c23d7))
* source file re-assembly fails on mac tdue to missing `\` for absolute paths ([096bef0](https://github.com/codeneos/vlocode/commit/096bef0a0354038a9b7ee0ec994cbb40ba531fd0))
* **tests:** update fallback container test to use the correct container instance ([843e5bc](https://github.com/codeneos/vlocode/commit/843e5bc8a0bf7104b4a229de2ea844c33e3104fe))
* type only import fails with isolatedModules: true ([52a7274](https://github.com/codeneos/vlocode/commit/52a7274ae7a870b3391154e8528d4d572e33d7e8))
* update build script to use correct tsdown configuration file extension ([dae68ca](https://github.com/codeneos/vlocode/commit/dae68ca6c2bd4b9411061855f55cd609c7b9bb98))
* update devDependencies for @types/vscode and memfs ([7f9eda8](https://github.com/codeneos/vlocode/commit/7f9eda8df6afdb33c71ab680040237c38e6271bd))
* update environment variable setting for disabling SFDX log file ([a923378](https://github.com/codeneos/vlocode/commit/a923378d30138a3a5e29f7b88ceb8399431af555))
* update imports and add VlocityNamespaceService to container in DatapackExportQueries tests ([44d8e8c](https://github.com/codeneos/vlocode/commit/44d8e8ccbc2b0a16513cd34e6e70e32901c4ab67))
* update injectable decorator to use lifecycle policy and enhance type annotations in SfdxConfigManager ([00f43d5](https://github.com/codeneos/vlocode/commit/00f43d522f643820c48768e4e66dcfb7460efdbb))
* update output file paths to be relative to the workspace in LWC generation ([22710b9](https://github.com/codeneos/vlocode/commit/22710b97eb489c1a705c4e34911ac22f3b955c9c))
* update spec instance retrieval to use newDeferred for improved lazy loading of deployment specs (plugins) ([be1a6b1](https://github.com/codeneos/vlocode/commit/be1a6b10e82f581a7bbc65236864f0f41538a0c6))
* **vscode:** ensure table output appends an empty line by default ([75ae99e](https://github.com/codeneos/vlocode/commit/75ae99e946b2a82279bef3b99b5fa4e5d4ce7ba6))
* **vscode:** remove .vscodeignore file as it is no longer needed ([cbb8246](https://github.com/codeneos/vlocode/commit/cbb824607a46c6d8010388fef83ef704c202c40e))
* XML parser did not properly detect null values when using a custom attribute group node ([d36e478](https://github.com/codeneos/vlocode/commit/d36e4789b9edfeb0b504a5fad2450dc3330689ed))
* YAML imported into none ECMA modules returned `default` instead ([2b591ab](https://github.com/codeneos/vlocode/commit/2b591ab1b1e0990ecdd572576c674f2a850e6142))

### Features

* add dynamic token replacements in deploy package for build date, instance URL, user email, name, and org ID ([6c7d2db](https://github.com/codeneos/vlocode/commit/6c7d2db42c258215ba3f03e2ad1ecf9403944ea4))
* add folder selection dialog for target folder in CreateMetadataCommand ([cb42d15](https://github.com/codeneos/vlocode/commit/cb42d155a820092f82ca368c30aea096d29765be))
* add Symbol.dispose and Symbol.asyncDispose methods to AwaitableAsyncGenerator ([192b38e](https://github.com/codeneos/vlocode/commit/192b38eec7c3bd1afc5cd02a50e864fbba75866f))
* add tests for removeInstance and container injection behavior ([e4632ca](https://github.com/codeneos/vlocode/commit/e4632ca693aa4df1320dd00c129b2a278b1e87e0))
* enable isolatedModules and strict mode by default for all packages ([fe057b8](https://github.com/codeneos/vlocode/commit/fe057b8b19c86a53c8b3a0058120599420e31c09))
* **flexcard:** make FlexCardDesigner configurable and lazy-init LWC generator resources ([b7ee5be](https://github.com/codeneos/vlocode/commit/b7ee5beec885cd7855059ed711c6a128fa58b05e))
* **fs:** use directoryName helper and posix join for FileSystem operations ([a7eeb08](https://github.com/codeneos/vlocode/commit/a7eeb085b909e255285070cd6e506e9ebe82700e))
* implement lightweight event emitter with listener management ([7415660](https://github.com/codeneos/vlocode/commit/741566090f5cd21748fef89c9c65d3fa093cef6a))
* implement plugin architecture for Salesforce package builder with token replacement and TypeScript compilation capabilities ([5fd3571](https://github.com/codeneos/vlocode/commit/5fd3571fcfeb4960637c8c0be6b62d7ffa616b51))
* introduce new ApexSourceStatus class for managing Apex class synchronization status with an org allowing for a more object oriented approach for class checks in Vlocode extension ([80811d7](https://github.com/codeneos/vlocode/commit/80811d7c87820e93bac022701898625c6329c251))
* migrate sass-compiler to rolldown ([180c035](https://github.com/codeneos/vlocode/commit/180c035816f07a5404d636aca4e425aa636ba594))
* migrate Vlocode extension build system to tsdown/rolldown ([493cc51](https://github.com/codeneos/vlocode/commit/493cc51ac3b0e50989843fcc8ab5924303bd4ec8))
* support for beta releases ([0ff03a1](https://github.com/codeneos/vlocode/commit/0ff03a1d26ad430e090f3a58d90eec77fd4758f6))
* **tests:** add test for TypeScript class transpilation with constructor properties ([e6ca849](https://github.com/codeneos/vlocode/commit/e6ca849ee5a080733512907b34b09c0be21b527e))
* **tests:** enhance OmniScript definition tests with schema data integration ([c8e8cac](https://github.com/codeneos/vlocode/commit/c8e8cac5f6e78e961608a86628c7dd5d2dee48a6))

# [1.32.0](https://github.com/codeneos/vlocode/compare/v1.31.10...v1.32.0) (2025-08-16)

### Bug Fixes

* atob function from window namespace is not stubbed in FlexCardDesigner ([f8267a3](https://github.com/codeneos/vlocode/commit/f8267a3c4a1a357076cc831fcf70032ecaebcbf3))
* FlexCard compilation error when StylingConfiguration was defined as empty string ([9318034](https://github.com/codeneos/vlocode/commit/9318034d4d73ff15149ea2da19dd5f3692d878e1))
* FlexCards public properties were not getting exposed through the Meta XML causing deployment errors for components (flexi-pages) that would try to set public properties ([aba0d26](https://github.com/codeneos/vlocode/commit/aba0d260c87cfd430eb5b1823cf600708576900b))
* indent is ignored when passed in as option through XML.stringify ([bfbaee4](https://github.com/codeneos/vlocode/commit/bfbaee4f6949746edbdd9da77df9f0d11e0e5681))
* labels in MultiLanguage OmniScript are not added properly to the OmniScript definition ([83f9ea8](https://github.com/codeneos/vlocode/commit/83f9ea81ee050fd31d229afef971e6f6812d8ae9))
* OmniScript doesn't open in correct editor when using open-in-org command ([61ae903](https://github.com/codeneos/vlocode/commit/61ae9036cf60b28faeaceef6a74978f1e32bfef1))

### Features

* add new prettify function to reformat XML as pretty printed output ([889aefd](https://github.com/codeneos/vlocode/commit/889aefdaed2a9ec9b8fb3b3fdd2a71256bea8e65))
* enhanced support for metadata refresh and export in decomposed source format ([5daeb09](https://github.com/codeneos/vlocode/commit/5daeb0977ee4418415ca61ae5847d38bcb0416f5))
* expand static resources with the proper file extension based on the contents mime type ([e2ff339](https://github.com/codeneos/vlocode/commit/e2ff339cece4bd3ef118e5ad52511d075e14c5ef))
* extend documentation of attribute parsing and support setting attributeNode while reading XML ([08f607f](https://github.com/codeneos/vlocode/commit/08f607fa52e0af66b8e375fe779890e21404a3f3))
* support refreshing Salesforce metadata in SF(DX) format ([b2309c1](https://github.com/codeneos/vlocode/commit/b2309c1cfd6a7a155b4261d3169f2359d1f3489e))

## [1.31.10](https://github.com/codeneos/vlocode/compare/v1.31.9...v1.31.10) (2025-07-28)

### Bug Fixes

* metadata isn't refreshed in the correct path and is missing -meta.xml. Also fix refresh of metadata doesn't include -meta.xml ([fa1589b](https://github.com/codeneos/vlocode/commit/fa1589b11381f67f05390d9ec59a1fca88f112bd))

## [1.31.9](https://github.com/codeneos/vlocode/compare/v1.31.8...v1.31.9) (2025-07-24)

### Bug Fixes

* skip picklist value length check as (standard) picklist fields can store longer values ([6b4cd86](https://github.com/codeneos/vlocode/commit/6b4cd86bf4133537a54a2ed01afd0653c499c3ba))

## [1.31.8](https://github.com/codeneos/vlocode/compare/v1.31.7...v1.31.8) (2025-07-23)

### Bug Fixes

* API 64.0 does not properly print deployment results ([c436e81](https://github.com/codeneos/vlocode/commit/c436e813134db6ede43574ab2f5432b082e5d1c6))
* execute REST API does not return failed API responses properly ([0deb817](https://github.com/codeneos/vlocode/commit/0deb817d1da89d59fff22b3f34526bb8b933bda0))
* increase max cell width for error display in deployment results ([2d22ff6](https://github.com/codeneos/vlocode/commit/2d22ff66c4015db6a4eb1dea476c8eb192acc7a6))
* spread component messages into allComponentMessages for proper aggregation ([f1a674b](https://github.com/codeneos/vlocode/commit/f1a674bffe44783cab1cb2149d0c2b43957bec98))
* vlocode doesn't update sf extension username ([aab9f12](https://github.com/codeneos/vlocode/commit/aab9f12066371b3115686354d3e419e4129ea64e))

## [1.31.7](https://github.com/codeneos/vlocode/compare/v1.31.6...v1.31.7) (2025-07-17)

### Bug Fixes

* update URI parsing in SalesforceApexContentProvider tests to remove file extension ([6894cff](https://github.com/codeneos/vlocode/commit/6894cffea31fcb1a2af785e3d8005a98a4891de8))

### Features

* update grammar for sfhttp to support better color coding including of XML or JSON POST bodies ([277ad5c](https://github.com/codeneos/vlocode/commit/277ad5ce948ecd98546e0c3aa080f697892fc86d))
* when opening API response or DebugLog's don't create temporary files but open them as virtual content instead ([b177453](https://github.com/codeneos/vlocode/commit/b1774535a0e9eecb16f045ec644bfb3744e70ed1))

## [1.31.6](https://github.com/codeneos/vlocode/compare/v1.31.5...v1.31.6) (2025-07-11)

### Bug Fixes

* open datapack in org incorrectly uses field list instead of matching key fields when building a matching condition ([be1d8b3](https://github.com/codeneos/vlocode/commit/be1d8b3d50c6be00eac4516576e68bf7c0fdcad5))

### Features

* always set a Global key for ContentVersion's when deploying in industries context even when missing from the datapack ([7d1a134](https://github.com/codeneos/vlocode/commit/7d1a1349253f6143b56d16116b9c31397f61f440))
* load override matching keys from `matching-keys.json` when present. Matching keys defined in this file always overrule matching keys defined in the org. ([ccd80b0](https://github.com/codeneos/vlocode/commit/ccd80b054936f9e71202110a814794b84824dd09))
* segregate DocumentTemplates and DocumentTemplate datapacks based on the CLM or SFC being used ([b6f99ed](https://github.com/codeneos/vlocode/commit/b6f99edbc40dacf412fdee2ca56c760db542e12f))
* support deployment of DocumentTemplate SFC objects and auto activate them after deployment ([c898952](https://github.com/codeneos/vlocode/commit/c898952a5916550c563507aa70f81aa5d50e8d49))

## [1.31.5](https://github.com/codeneos/vlocode/compare/v1.31.4...v1.31.5) (2025-07-08)

### Bug Fixes

* clear cache of test coverage when running the command explicitly ([b9b8177](https://github.com/codeneos/vlocode/commit/b9b8177ccb981ef41e3efc672f5b204869f56c59))
* webpack doesn't properly pickup files with absolute path ([982adf8](https://github.com/codeneos/vlocode/commit/982adf803cd891e6e0ec2c6503268c64f5da145c))

### Features

* support for a new code lens that shows the status of an APEX class file compared to the org and allows to show the diff with the file in the org ([c1593ff](https://github.com/codeneos/vlocode/commit/c1593ff4b3402007dd32f6dc14654766f8c85cc0))

## [1.31.4](https://github.com/codeneos/vlocode/compare/v1.31.3...v1.31.4) (2025-07-03)

### Bug Fixes

* deploying an APEX class or Metadata file with unsaved changes causes it to deploy the version of the metadata before the changes are saved. ([e907c68](https://github.com/codeneos/vlocode/commit/e907c688320a09e40a81ddc4226855dbd9bec18f))

## [1.31.3](https://github.com/codeneos/vlocode/compare/v1.31.2...v1.31.3) (2025-06-27)

### Bug Fixes

* do not report invalid `datapack configuration` as error but instead as warning ([2099f10](https://github.com/codeneos/vlocode/commit/2099f109a859ded8a0432984e29b390339719f56))

### Features

* remove Salesforce username from VSCode configuration and use username from SFDX project file instead ([953ab28](https://github.com/codeneos/vlocode/commit/953ab286d51fba07cfe55632d89d2306838341aa))

* update display name and description in package.json; add deprecation messages for SFDX username and HTTP proxy settings ([3eae998](https://github.com/codeneos/vlocode/commit/3eae998f44833ced5447b2a7789d5ca09d4c2f95))

* update extension icons with thew SF industries sub-icon ([5eb138c](https://github.com/codeneos/vlocode/commit/5eb138c66e03dfeb4e45a702979065dfaab920f5))

## [1.31.2](https://github.com/codeneos/vlocode/compare/v1.31.1...v1.31.2) (2025-06-18)

### Bug Fixes

* ensure deployment specs do not live longer then the deployment process and that each deployment re-instantiates the spec. ([0e60a07](https://github.com/codeneos/vlocode/commit/0e60a0765beda771bc2808302e3804ea080ed9db))

### Features

* allow setting of IDs on PickLists and other text like field types ([439be52](https://github.com/codeneos/vlocode/commit/439be52e6c3f40612876e0c1cb0815227cdf6dce))

* support deploying document clause set from Salesforce Contracts ([4a1ee0d](https://github.com/codeneos/vlocode/commit/4a1ee0d0735ccc60eb199c580fa933e34188ec97))

## [1.31.1](https://github.com/codeneos/vlocode/compare/v1.31.0...v1.31.1) (2025-06-17)

### Bug Fixes

* inconsistent imports causing build errors in 1.31.0 ([db05d9a](https://github.com/codeneos/vlocode/commit/db05d9a72fc73936023ed52685ee204dd5e5ad0d))

# [1.31.0](https://github.com/codeneos/vlocode/compare/v1.30.0...v1.31.0) (2025-06-17)

### Bug Fixes

* add missing rollup config ([f65d2a9](https://github.com/codeneos/vlocode/commit/f65d2a97bfe8eaec270a13e3853c9544fe793cda))

* CLI does not build ([9c65c2d](https://github.com/codeneos/vlocode/commit/9c65c2d164215b1cc4dcff1d632546c3a6aa832a))

* do not fail when external sass compiler can't be loaded, instead fallback to local compiler ([635270b](https://github.com/codeneos/vlocode/commit/635270bfa9ac746986a06003a48f6f9e25a2a587))

### Features

* drop vscode FS interface and instead use native `fs` module ([4c2a7ff](https://github.com/codeneos/vlocode/commit/4c2a7ff06a5f010c91d69d9cbb0acc9024ca5466))

* segregate sass transpilation into stand alone module allowing for better isolation of functions ([9a23972](https://github.com/codeneos/vlocode/commit/9a239727a7f60e3c1206d56540b0430f09574c7c))

* support for loading default matching keys from `matching-keys.json` file when present ([4e06d75](https://github.com/codeneos/vlocode/commit/4e06d7583e57f8cfed5cff6205b95884f9e2dcf4))

# [1.30.0](https://github.com/codeneos/vlocode/compare/v1.29.5...v1.30.0) (2025-06-14)

### Bug Fixes

* add type annotations for imports in cachedFileSystem and logging modules ([a7d85c8](https://github.com/codeneos/vlocode/commit/a7d85c874d30766edb131a8ffe94bd532c6533fb))

* correct typo in tsconfig include path for webpack ([61b0f6b](https://github.com/codeneos/vlocode/commit/61b0f6b7e52f580fc6d0d3cff4cbaa325331e664))

* do not print object label lists or describe details when not in verbose mode ([a1226b4](https://github.com/codeneos/vlocode/commit/a1226b45c9237b24163b8f7e3a14cc33d785f387))

* improve type definition for ArrayElement to allow non-readonly arrays ([d317530](https://github.com/codeneos/vlocode/commit/d317530eae772373f417429885d0599503c7e18c))

* make getPackageMetadata backward compatible to resolve build errors ([150489d](https://github.com/codeneos/vlocode/commit/150489db2f10fdee09b4752017c7c6fb23c67ba9))

* update test cases to use getPackage() instead of build() for file retrieval ([182e0b9](https://github.com/codeneos/vlocode/commit/182e0b9c393665f510101c7cc8b6297f1345b454))

### Features

* add new profile manipulation service which can persist profiles changes as delta ([7334499](https://github.com/codeneos/vlocode/commit/7334499fd30bcb6deba25d872c400207d0974bde))

* automatically add missing record type assignments during deployment ([627b2b2](https://github.com/codeneos/vlocode/commit/627b2b2f95b926b6afb0b660cb03995480a4a654))

* refactor logging to output channel to avoid issues with line breaks ([6e085fe](https://github.com/codeneos/vlocode/commit/6e085fe1d0b69b64e7003df046aeef2d2ba2ee55))

* support for specific error handling in datapack specs ([67e2423](https://github.com/codeneos/vlocode/commit/67e2423a965b5257b454caecccab06b82ff1faa9))

* support token replacement after adding files to a package ([53d9f7a](https://github.com/codeneos/vlocode/commit/53d9f7a078ff0a4fe48a0953c62673b34f201f46))

## [1.29.5](https://github.com/codeneos/vlocode/compare/v1.29.4...v1.29.5) (2025-05-26)

### Bug Fixes

* typo in CLI webpack build ([910fb70](https://github.com/codeneos/vlocode/commit/910fb70402d84bbb4743ead2dd90616e4fe56993))

## [1.29.4](https://github.com/codeneos/vlocode/compare/v1.29.3...v1.29.4) (2025-05-26)

### Bug Fixes

* JSON files missing in NPM packages ([5f61f62](https://github.com/codeneos/vlocode/commit/5f61f62d42e4d473f2eabfafdaced5748eb9afc6))

## [1.29.3](https://github.com/codeneos/vlocode/compare/v1.29.2...v1.29.3) (2025-05-26)

### Bug Fixes

* revert ESM changes with ESBuild as ESBuild does not emit proper decorator data for use IoC framework ([a80f136](https://github.com/codeneos/vlocode/commit/a80f13675e0fcb7e90bcccbfaedb089aeda07930))

## [1.29.2](https://github.com/codeneos/vlocode/compare/v1.29.1...v1.29.2) (2025-05-26)

**Note:** Version bump only for package vlocode-project

## [1.29.1](https://github.com/codeneos/vlocode/compare/v1.29.0...v1.29.1) (2025-05-26)

**Note:** Version bump only for package vlocode-project

# [1.29.0](https://github.com/codeneos/vlocode/compare/v1.28.2...v1.29.0) (2025-05-25)

### Bug Fixes

* CLI builds using tsc instead of webpack causing build error ([ef613b3](https://github.com/codeneos/vlocode/commit/ef613b3a5f652cf453a0338040d1565d80f1c1ed))

### Features

* upgrade all packages to publish in ESM format as well as CommonJS ([5c77946](https://github.com/codeneos/vlocode/commit/5c779467497cba0940b5a6934febe7f1b631edb8))

## [1.28.2](https://github.com/codeneos/vlocode/compare/v1.28.1...v1.28.2) (2025-05-22)

### Features

* enhance XML string conversion options and deprecate global settings ([ac4d957](https://github.com/codeneos/vlocode/commit/ac4d9574a9470dc7130ce5946b60168d2bb17a4b))

## [1.28.1](https://github.com/codeneos/vlocode/compare/v1.28.0...v1.28.1) (2025-05-21)

### Bug Fixes

* update pnpm version in workflow and use frozen lockfile for dependency installation ([23a124e](https://github.com/codeneos/vlocode/commit/23a124ebeadde410da7d414e4a30fa5421c0d6bb))

* upgrade build images and pnpm to resolve corepack error ([cf99049](https://github.com/codeneos/vlocode/commit/cf990495df5e7eb8c5f8d9326c9244770036d8cc))

# [1.28.0](https://github.com/codeneos/vlocode/compare/v1.27.7...v1.28.0) (2025-05-21)

### Bug Fixes

* add early return for empty data in outputTable method ([2aadb8c](https://github.com/codeneos/vlocode/commit/2aadb8cf2668e02c40686b2153a10c4c110ddb67))

* add missing command definition to package.json ([dbe49be](https://github.com/codeneos/vlocode/commit/dbe49be450b76d684f184f8408f2ba72de105d46))

* alias is not saved fro newly authenticated orgs ([c671d42](https://github.com/codeneos/vlocode/commit/c671d428222becda2938ce0dbe37d0c9704036dd))

* build error due to `headerFile` being optional for datapacks ([a20f6f1](https://github.com/codeneos/vlocode/commit/a20f6f1aaa3f587235c5042f8a52c6d6f2178572))

* cast flattened array to correct type in flatten function ([ae03e6d](https://github.com/codeneos/vlocode/commit/ae03e6deea7c0cc542238d5e1084b1efba8d93f9))

* CLI fails to build due to upgrade of glob module ([ac8cc9c](https://github.com/codeneos/vlocode/commit/ac8cc9c6583d4b571db7c7094df1dbd973157000))

* getMetadataInfo doesn't detect namespaces for CustomApplication metadata ([e6da44a](https://github.com/codeneos/vlocode/commit/e6da44a8772d3b1ade02b4e9ce09b83ab47e522b))

* injectable sub methods singleton and transient should omit lifecycle from options ([d753ee1](https://github.com/codeneos/vlocode/commit/d753ee12235cdf02dc48aae380307868a7979133))

* OmniProcess does not activate ([514cad8](https://github.com/codeneos/vlocode/commit/514cad80d1d7ab849c09fedd1316c0fc2d2764d9))

* record proxy field mapping not store in cache ([628c121](https://github.com/codeneos/vlocode/commit/628c121964f39cd482e2f08a94bf4ce35d1ac31f))

* remove activation events to exclude command and view triggers ([fe1be2b](https://github.com/codeneos/vlocode/commit/fe1be2b3768b627a42e028665e4976c1b05e8bbf))

* set default compression level to 4 in getBuffer method ([4e5e81c](https://github.com/codeneos/vlocode/commit/4e5e81cb6efea62a4a3952d38fe68a52fd4d5441))

* standard runtime global key fields are not checked for integrity after deploymeny ([e9ae852](https://github.com/codeneos/vlocode/commit/e9ae85298bf02ccbec447369ab80d8834285d16b))

* throw error when an object has no matching keys in Datapack Export from VSCode ([c8592bd](https://github.com/codeneos/vlocode/commit/c8592bd392c7a648f0f6190973974a8e347cb885))

* update antlr4ng dependency versions and improve type definitions in icon path handling ([3bc215a](https://github.com/codeneos/vlocode/commit/3bc215a3472984eb7ae65768b467c0739125db81))

* update glob import to use named import syntax ([a130bab](https://github.com/codeneos/vlocode/commit/a130bab69fc5c85a3a761854ac84ace8c657f00a))

* update path splitting regex to support both forward and backward slashes ([b2e496e](https://github.com/codeneos/vlocode/commit/b2e496e6fb043a6f39d14dad4aa26264453db52f))

### Features

* add ActivationField constants for OmniProcess and OmniScript records ([cfc1d2d](https://github.com/codeneos/vlocode/commit/cfc1d2d55b28d14b94b3c33b1bbbfdfe371eaea8))

* add AwaitableAsyncGenerator class for iterable and awaitable async generators ([a54df41](https://github.com/codeneos/vlocode/commit/a54df41c7c5e06ec17fa093aceb5d71edec39987))

* add case-insensitive property access fn for target objects using a proxy ([bb9dffd](https://github.com/codeneos/vlocode/commit/bb9dffdf8d6f1c6a34ea740734b3b4e8a6ae152a))

* add CustomApplication metadata URL with tooling strategy ([13e36d3](https://github.com/codeneos/vlocode/commit/13e36d37beebfaa661e21fd77e8fda4565d9300e))

* add filterIds method to filter Salesforce IDs by SObject type ([27bc4c7](https://github.com/codeneos/vlocode/commit/27bc4c7ffb7df5c69b7187182d125b712e1ac77b))

* add function to retrieve elements by tag name from XML string ([149da7b](https://github.com/codeneos/vlocode/commit/149da7b3fd07465e6965c013ba72354460e0c9d6))

* add functions to deploy recent validations ([33a340c](https://github.com/codeneos/vlocode/commit/33a340c226fb86ddfb9cd71e1123b91d465c0ce4))

* add getNameField method to schema service to get name field of an object ([560b0b6](https://github.com/codeneos/vlocode/commit/560b0b66194000b75e3fa387d57a3160edcb1225))

* add import multipack command to enhance datapack management ([e69ec9e](https://github.com/codeneos/vlocode/commit/e69ec9e2210a885b210addf9aef6e6777a53913f))

* add isSelected method to QueryBuilder for field selection checking ([3a94596](https://github.com/codeneos/vlocode/commit/3a945963ec84c05e557cfc696df768229435ad6e))

* add new spec files for OmniProcess and OmniUiCard components ([08facfd](https://github.com/codeneos/vlocode/commit/08facfd6ada59e1776754de52e260f2046a03762))

* add new VScCode commands to convert managed package datapacks to standard runtime datapacks for OmniScript to OmniProcess and VlocityCard to OmniUiCard ([40fddfe](https://github.com/codeneos/vlocode/commit/40fddfe7e6eebf8d1c53c7a856f47bc9632e8a12))

* add OmniProcess support with query and grouping enhancements ([cf5f521](https://github.com/codeneos/vlocode/commit/cf5f5211f0bcadf05afe5ba669fca1608562cea4))

* add static method to create SalesforceDeployment instance from existing deployment ID ([744c44c](https://github.com/codeneos/vlocode/commit/744c44c9fb7a81ffa10139fdf267d13cfc7a1553))

* add substringBetween function to extract substring between specified needles ([ea2d924](https://github.com/codeneos/vlocode/commit/ea2d924b14d33d3801296e0ad999e8e069a39e0c))

* add support for DataMapper deployment and update specs for OmniStudio components ([2113651](https://github.com/codeneos/vlocode/commit/21136517c247d54c78efe9c540891a5aa5b6dc76))

* add support for DataRaptor to standard runtime conversion ([8500435](https://github.com/codeneos/vlocode/commit/8500435f4f662a69c53e88c011d8a8b0777e5f9e))

* add support for runtime conversion of Integration Procedures and DataRaptors ([1d96f64](https://github.com/codeneos/vlocode/commit/1d96f64bfeba992a0e28044222912c2eeb3fafd0))

* add supprto for activating OmniStudio OmniScripts ([b919563](https://github.com/codeneos/vlocode/commit/b9195630eb24d4becfc13005594cb41bc4b70111))

* add timeout function to wrap promises with a timeout mechanism ([a9d62c4](https://github.com/codeneos/vlocode/commit/a9d62c4a370a28f5edbc334bb768b6b1a0cca61c))

* add Vlocode command to deploy a recent validation ([2c245e0](https://github.com/codeneos/vlocode/commit/2c245e08af5fd604def461594577270ec94163f5))

* add writeToFile method to write SF package to a file ([67a7d0a](https://github.com/codeneos/vlocode/commit/67a7d0a4f590d82c44d0451353eef4a1aaa187de))

* automaticly generate standard and managed package LWC components during FlexCard deployment ([c495a4b](https://github.com/codeneos/vlocode/commit/c495a4b85b5627a0727e0aa8a47a3c00a97dfca3))

* enhance command output formatting with customizable labels and improved data mapping ([ca14e27](https://github.com/codeneos/vlocode/commit/ca14e276081f81788bd71abcbe4761137cf257c1))

* enhance datapack deployment with error reporting on datapack loading errors which were previously not reported when continueOnError was set to true ([1aa6136](https://github.com/codeneos/vlocode/commit/1aa61367ed7bc1f9fab3de19a354ca1495c1b5f6))

* enhance OmniScript activation with detailed results and improved output formatting ([a7b11c7](https://github.com/codeneos/vlocode/commit/a7b11c70f34b122dc2618c248657e40efbed681f))

* enhance OmniStudio conversion with VlocityCard support ([fa2b4e8](https://github.com/codeneos/vlocode/commit/fa2b4e802e6c07adf8efe698d80eb6e9da5086e1))

* enhance pluralize function to handle object counts and improve pluralization logic ([d4b397b](https://github.com/codeneos/vlocode/commit/d4b397b787476aadcf4db1c981c12267937ae38e))

* enhance QueryBuilder select and sort functions ([de40433](https://github.com/codeneos/vlocode/commit/de40433481329059522d9979f376cc539eb6ca22))

* generate and compile and deploy LWC component when activating a flex card ([7e79a83](https://github.com/codeneos/vlocode/commit/7e79a83eeb0e4d22d1e3e841222d95bfea9d3746))

* improve command output formatting for tables ([97f69d5](https://github.com/codeneos/vlocode/commit/97f69d5a7774f8feb11d392956f41d879698dd3f))

* improve mapping for standard OmniStudio runtime components ([69d68a0](https://github.com/codeneos/vlocode/commit/69d68a0eb681de104f6015e0aec7c2e7c4c5aa86))

* list recent validations with quick deploy functionality ([0660abe](https://github.com/codeneos/vlocode/commit/0660abe518622bab25fea07e087a813e3b9afaff))

* optimize datapack loading by caching the file directory during the loading process ([f84e3b2](https://github.com/codeneos/vlocode/commit/f84e3b2c528e4bd0d15cb5173e490c72387dd460))

* output deployment results in a normalized fromat for both deployment strategies ([67e408c](https://github.com/codeneos/vlocode/commit/67e408c34aa1d341c29de4d009e203c8ce2e79cb))

* print datapack deployment as table in output instead of console log ([7462a47](https://github.com/codeneos/vlocode/commit/7462a47fdacc1f033ed4a40ebed09b5a3399849c))

* refactor query handling and enhance iterable operations in Salesforce connection and deployment services ([f3de249](https://github.com/codeneos/vlocode/commit/f3de24973bd4c19dfdf41e5f3313289c95419d8e))

* support building definitions and activation of OmniStudio OmniScripts stored as OmniProcess in standard and managed package runtime ([3fe9eb3](https://github.com/codeneos/vlocode/commit/3fe9eb3d5175e822634712b4cfaec2f96e1d3d4c))

* support for FlexCard activation from VSCode incl. LWC component generation ([fb61d6d](https://github.com/codeneos/vlocode/commit/fb61d6ddcae675cab1407f38f806dd12b89e6e35))

* support for using labels in OmniScript deployment. Currently uses the default language of the label and not the translations. ([e4aa309](https://github.com/codeneos/vlocode/commit/e4aa3096dbba646ec76f76e652b0163c34a273d6))

* support generation of LWCs from OmniStudio Datapacks without deploying ([fa4c421](https://github.com/codeneos/vlocode/commit/fa4c421d1c95592c6a590ec8ad73a0257bf4d277))

* support more deployment config options ([00da3ce](https://github.com/codeneos/vlocode/commit/00da3ce0b751fd7e81b6463327c8f490f5927bd3))

* support progress logging with incremental progress instead of absolute ([aa0deba](https://github.com/codeneos/vlocode/commit/aa0deba792c7597654550b01f5d281316820288a))

## [1.27.7](https://github.com/codeneos/vlocode/compare/v1.27.6...v1.27.7) (2025-01-28)

**Note:** Version bump only for package vlocode-project

## [1.27.6](https://github.com/codeneos/vlocode/compare/v1.27.5...v1.27.6) (2025-01-28)

### Bug Fixes

* update glob dependency and improve file search logic in FileSystem class ([763b906](https://github.com/codeneos/vlocode/commit/763b9062c552a0d08b3bdb04e89581a3293a1c20))

## [1.27.5](https://github.com/codeneos/vlocode/compare/v1.27.4...v1.27.5) (2024-09-02)

### Bug Fixes

* datapack records with indentical lookup values get incorrectly marked as duplicates ([ef1a01b](https://github.com/codeneos/vlocode/commit/ef1a01b3bea9db79883d655c3fd621e2444bdcfb))

* error and warning report for Vlocode CLI deploy action is not consistent ([36a52c9](https://github.com/codeneos/vlocode/commit/36a52c9bebafe5be845b6a8a9bbb4e37fe1e2309))

* errors do not get stored when using just updateStatus to fail a record deployment ([2e497b1](https://github.com/codeneos/vlocode/commit/2e497b15cf90be51691710fd401ab04965877cf4))

* record activation for matrices and calculation procedures ([dc5fe73](https://github.com/codeneos/vlocode/commit/dc5fe735fee6474238f4e7c4e12a7df70a249399))

* specs do not use local container causing spec errors ([733c02f](https://github.com/codeneos/vlocode/commit/733c02ffa0e3b04fb25a992e49ba2666938f0627))

* timeout calculation for httpRequest ([cb6449c](https://github.com/codeneos/vlocode/commit/cb6449cbdddf07200a3d774d25dfe3c421877560))

### Features

* add more flexible partition function to replace segregate ([f21eb2b](https://github.com/codeneos/vlocode/commit/f21eb2b643927f0d4d47c58cd70494bd278c1c04))

## [1.27.4](https://github.com/codeneos/vlocode/compare/v1.27.3...v1.27.4) (2024-08-28)

### Bug Fixes

* update datapackExpander.ts to normalize file names the same way as tools library does ([2b251f9](https://github.com/codeneos/vlocode/commit/2b251f9eeee935cb0f22c0df1ee66f2ae059083c))

## [1.27.3](https://github.com/codeneos/vlocode/compare/v1.27.2...v1.27.3) (2024-08-22)

**Note:** Version bump only for package vlocode-project

## [1.27.2](https://github.com/codeneos/vlocode/compare/v1.27.1...v1.27.2) (2024-08-22)

**Note:** Version bump only for package vlocode-project

## [1.27.1](https://github.com/codeneos/vlocode/compare/v1.27.0...v1.27.1) (2024-08-21)

**Note:** Version bump only for package vlocode-project

# [1.27.0](https://github.com/codeneos/vlocode/compare/v1.26.2...v1.27.0) (2024-08-21)

### Bug Fixes

* datapack expander file and folder formats ([38e843f](https://github.com/codeneos/vlocode/commit/38e843ff11a9585e6ca4d3b9974b007ad3ff62a5))

* datapack filenames should not contain path seperators ([ec7b6d2](https://github.com/codeneos/vlocode/commit/ec7b6d25e2f47bbd961ff62e7bbb747ee1e32b9f))

* expanded datapacks inner file references are missing prefix ([ca9c483](https://github.com/codeneos/vlocode/commit/ca9c4835957ca883db462c6d9dfa7708b221774b))

* line ending differences in text files can cause delta compare to fail ([595ccb9](https://github.com/codeneos/vlocode/commit/595ccb984616ed32dceb98087994cdae2b710b01))

* order of arguments in isPackageNewer function ([4850446](https://github.com/codeneos/vlocode/commit/4850446a640d776a6f502f87c79ad5c7f62dee93))

### Features

* add replacement token support to deployment package builder ([467c586](https://github.com/codeneos/vlocode/commit/467c586d67f6ec3947fd80570ec0655cbfa777a9))

* add support for replacement tokens ([2332df5](https://github.com/codeneos/vlocode/commit/2332df56e04de89b89f6c020de00bc0c4ae212b5))

* make it easier to create distinct loggers ([a826577](https://github.com/codeneos/vlocode/commit/a8265776c6c2daa9e4c6e448f82a5716f1a7f202))

* support --query argument for export of datapacks from CLI ([f7e2eee](https://github.com/codeneos/vlocode/commit/f7e2eeee2114cf60caa23d8b83fdf315d2a21e40))

* support setting export query for vlocode CLI export command ([b15cc93](https://github.com/codeneos/vlocode/commit/b15cc938678c1b131d0a1da1568bc63786c51757))

## [1.26.2](https://github.com/codeneos/vlocode/compare/v1.26.1...v1.26.2) (2024-08-15)

### Bug Fixes

* installed packages fail to deploy ([a198601](https://github.com/codeneos/vlocode/commit/a198601acb06ace0b45d66e42f61c9e7d6973ac9))

## [1.26.1](https://github.com/codeneos/vlocode/compare/v1.26.0...v1.26.1) (2024-08-14)

**Note:** Version bump only for package vlocode-project

# [1.26.0](https://github.com/codeneos/vlocode/compare/v1.25.0...v1.26.0) (2024-08-13)

### Bug Fixes

* unit test for compare object to match new behavior ([d9687e9](https://github.com/codeneos/vlocode/commit/d9687e92e0315627fcb1319ac4e50d3ebd081441))

* Update evalExpr function to allow undefined values in context ([d225281](https://github.com/codeneos/vlocode/commit/d225281b7552afd1ca8205866836e2311bdf6373))

* Update objectEquals function to ignore extra elements in arrays ([25fecdb](https://github.com/codeneos/vlocode/commit/25fecdbd19e4b877fea4c6d100b53fd4af76f75d))

### Features

* add folder and file expansion support ([a908273](https://github.com/codeneos/vlocode/commit/a908273dd0b9b0166a4afb9a9284511ef4a7f23a))

* distribute JSON schema for DatapackExportDefinition object ([55e1d50](https://github.com/codeneos/vlocode/commit/55e1d500da73b92cf98d3e932d1a3ea234f9bbc6))

# [1.25.0](https://github.com/codeneos/vlocode/compare/v1.24.11...v1.25.0) (2024-08-07)

### Bug Fixes

* container and eval unit-test errors ([3762d16](https://github.com/codeneos/vlocode/commit/3762d1667555acb320ec8ba29acdce4fafd5029b))

* string eval functions do not work properly due to compiler changes ([cc5ade8](https://github.com/codeneos/vlocode/commit/cc5ade8de8e79b6c77580246015c0a7b7bd84a57))

* switching orgs causes developer logs panel to misbehave ([9ea7261](https://github.com/codeneos/vlocode/commit/9ea7261f0c349711c9eae16634e9fa002803f2a5))

* Update Compiler class to use object type for context parameter ([c3d73c2](https://github.com/codeneos/vlocode/commit/c3d73c27e172c9fff1673d8b56dd4ef0b5aecb4e))

### Features

* add support for adding alias to existing users and delete org configuration ([29c135e](https://github.com/codeneos/vlocode/commit/29c135e09f10de7aaacf8c63f08d078e79af21b0))

* fail records with circular dependencies before deployment starts ([f7c1580](https://github.com/codeneos/vlocode/commit/f7c15807fb45afb9453005b2c6742b313f02f600))

* improve extension start-up performance by not pre loading tooling API object data ([9be0283](https://github.com/codeneos/vlocode/commit/9be028385d334602210e4666eed7fcd00bda5da3))

* support datapack export based on configuration definitions in a YAML definitions file ([c2edd7c](https://github.com/codeneos/vlocode/commit/c2edd7c7537a3d28312befa7ac5d7269140b5276))

* when switching org also preserve trace-flags ([b17565e](https://github.com/codeneos/vlocode/commit/b17565e8a946e2128697e0a774b01b4bd24e84c2))

## [1.24.11](https://github.com/codeneos/vlocode/compare/v1.24.10...v1.24.11) (2024-06-27)

### Bug Fixes

* update webpack.prod.ts to disable code minimization ([83fb1de](https://github.com/codeneos/vlocode/commit/83fb1de70807b8cfb8aa2b5320b1905d467f38f8))

### Features

* add metadataUrls for Flow, ValidationRule, RecordType, and CompactLayout ([d890a75](https://github.com/codeneos/vlocode/commit/d890a751ea1d4bbfd2f456d3dd9f8d073d385ce5))

## [1.24.10](https://github.com/codeneos/vlocode/compare/v1.24.9...v1.24.10) (2024-06-24)

### Bug Fixes

* small typo in vlocodeService class ([6c0f796](https://github.com/codeneos/vlocode/commit/6c0f796495001ff5bf5ce99c29aa3ebc918ae094))

* switching org, API version or user didn't fully reset cached data causing issues during deployment, viewing developer logs, etc ([34d1c06](https://github.com/codeneos/vlocode/commit/34d1c068f4b0aeb862f5e404002948f7d7674175))

## [1.24.9](https://github.com/codeneos/vlocode/compare/v1.24.8...v1.24.9) (2024-06-24)

### Bug Fixes

* remove empty metadata members from package manifest ([c04653d](https://github.com/codeneos/vlocode/commit/c04653d86c1edf787a10a3587db51594fec2fd9d))

* update deployMetadataCommand to show information message when no changes to deploy ([4f5b5de](https://github.com/codeneos/vlocode/commit/4f5b5de808a79aedd0678113033b17a1b8505abd))

* update manifest.remove() to use componentName instead of componentType ([841c40c](https://github.com/codeneos/vlocode/commit/841c40cbdd84c34dd39f9d5dea5558e14a85831e))

## [1.24.8](https://github.com/codeneos/vlocode/compare/v1.24.7...v1.24.8) (2024-06-24)

### Bug Fixes

* delta deploy doesn't uses binary compare for certain meta.xml files causing it to incorrectly mark objects as changed ([ad3b757](https://github.com/codeneos/vlocode/commit/ad3b757eb504bc8cfaee733ebb6eb44190d15ae4))

* only consider extra properties of installed package when versions match ([53f1988](https://github.com/codeneos/vlocode/commit/53f19881cc78d80fafdc1c1be1ab9d4dae801b31))

* view in Salesforce on metadata fails due to incorrect arguments ([2317efc](https://github.com/codeneos/vlocode/commit/2317efc085fb288a2fd887d12d1a67f325b713e4))

### Features

* add support for removing components from metadata package ([789eeee](https://github.com/codeneos/vlocode/commit/789eeee9c547fd8372a9a9316656d57af19e4f9b))

* log metadata deploy outcome in separate output channel ([79bcfea](https://github.com/codeneos/vlocode/commit/79bcfea7285e0e8456e141f5efb6764d57ddc104))

* skip deploy installed package if newer is installed in org ([0a8a26c](https://github.com/codeneos/vlocode/commit/0a8a26c5680f159aa1bb3e379178e31950c8cdff))

## [1.24.7](https://github.com/codeneos/vlocode/compare/v1.24.6...v1.24.7) (2024-06-21)

### Bug Fixes

* instance URL changes during token refresh do not update transport layer URL ([00e649a](https://github.com/codeneos/vlocode/commit/00e649a092dc0677e5eab1731e96ac613265b3d0))

* OAuath2 incorrect URLs causes token refresh errors ([ab96a3d](https://github.com/codeneos/vlocode/commit/ab96a3d94f5685e3588c8eed3e864959f3c9f32b))

* remove scopes from introspect request ([a35cddb](https://github.com/codeneos/vlocode/commit/a35cddbaef23def3a29dfd480ac8cd2ef9a0435a))

## [1.24.6](https://github.com/codeneos/vlocode/compare/v1.24.5...v1.24.6) (2024-06-12)

### Bug Fixes

* once method not overloaded with proper event types for bulk job V2 ([458b1e9](https://github.com/codeneos/vlocode/commit/458b1e9873beb64704968bcd432912dee5345bbc))

* stack overflow when loading more then 3 million records due to array spreading ([75dba0a](https://github.com/codeneos/vlocode/commit/75dba0a46273fb13ad544952b4bd3c0e4c721b81))

## [1.24.5](https://github.com/codeneos/vlocode/compare/v1.24.4...v1.24.5) (2024-06-12)

### Features

* improve bulk API v2 client with event emitters and record count aggregation ([1994486](https://github.com/codeneos/vlocode/commit/1994486818e7da77fe98d8d2badf9ea637f248ba))

## [1.24.4](https://github.com/codeneos/vlocode/compare/v1.24.3...v1.24.4) (2024-05-27)

### Bug Fixes

* update isSalesforceId to work for new id-format ([990eb5d](https://github.com/codeneos/vlocode/commit/990eb5d926dbcf8133df8536983070b24f4bc27b))

## [1.24.3](https://github.com/codeneos/vlocode/compare/v1.24.2...v1.24.3) (2024-05-27)

### Bug Fixes

* check reserved bits are equal to 0 for more accurate SF ID matching ([1543d9c](https://github.com/codeneos/vlocode/commit/1543d9cf8f75ffe79af5a50615ec5eeffb1465b4))

## [1.24.2](https://github.com/codeneos/vlocode/compare/v1.24.1...v1.24.2) (2024-05-27)

### Bug Fixes

* deployments incorrectly match 1 record records ([374461d](https://github.com/codeneos/vlocode/commit/374461d755218da1a25b5c5e1aae440bc22c6ae3))

## [1.24.1](https://github.com/codeneos/vlocode/compare/v1.24.0...v1.24.1) (2024-05-10)

### Features

* Update VlocityAdminCommand with new commands and details ([b5213f3](https://github.com/codeneos/vlocode/commit/b5213f33045137f853cc191abb31d1b801f2d4f7))

# [1.24.0](https://github.com/codeneos/vlocode/compare/v1.23.0...v1.24.0) (2024-05-09)

### Bug Fixes

* build error in CLI ([4c3f481](https://github.com/codeneos/vlocode/commit/4c3f481653d60ca309413853bb2927ed93b5d547))

* sonarqube doesn't run on validate command ([626997c](https://github.com/codeneos/vlocode/commit/626997c1ca995cd8fed1cb080e300693b557126e))

### Features

* document and expect DatapackReference object ([741cf0d](https://github.com/codeneos/vlocode/commit/741cf0dd0f17c41f4c8ad8028a3131cc9010b35b))

* improve support for datapack deployment in strict mode with circular datapack references ([fce234d](https://github.com/codeneos/vlocode/commit/fce234d4da2ca3bc7880c83d2e30110348b4bc2b))

# [1.23.0](https://github.com/codeneos/vlocode/compare/v1.22.2...v1.23.0) (2024-04-29)

### Bug Fixes

* batch service does not correctly include properties to report batch status ([e331d01](https://github.com/codeneos/vlocode/commit/e331d014b2fac1318dd45d15e925cfa014710532))

* on certain rare SF errors metadata deployment errors would not be caught expiring the promise ([a473b26](https://github.com/codeneos/vlocode/commit/a473b26aa84c5f67b6c6fa20b70c6fc31ae1f9b0))

### Features

* improve handling of connection errors ([758de02](https://github.com/codeneos/vlocode/commit/758de02856e484914d5f207d82ff8033bb585a24))

* suppress cascade failure reporting during deployment ([6fe07d2](https://github.com/codeneos/vlocode/commit/6fe07d25e4749917c59458d2f0a7c5794ef62eec))

* switch to direct mode as standard for all Datapack deployments ([3366aac](https://github.com/codeneos/vlocode/commit/3366aac061aa4fe82a49035f06761b5cf400ab1f))

## [1.22.2](https://github.com/codeneos/vlocode/compare/v1.22.1...v1.22.2) (2024-04-11)

### Bug Fixes

* document templates are not shared with all users after deployment ([0ad9f86](https://github.com/codeneos/vlocode/commit/0ad9f86b09e7ec1e8eb92b4c89cd3d2c431b15b0))

* unit test build error due to wrong references ([939e2ef](https://github.com/codeneos/vlocode/commit/939e2ef4f9232a82ae37d71e1380b27bd1831d92))

## [1.22.1](https://github.com/codeneos/vlocode/compare/v1.22.0...v1.22.1) (2024-03-27)

### Bug Fixes

* [@vlocode](https://github.com/vlocode)\apes doesn't export TestIdentifier ([a449662](https://github.com/codeneos/vlocode/commit/a4496624e45b47a81850723de0e69d610259c836))

# [1.22.0](https://github.com/codeneos/vlocode/compare/v0.21.7...v1.22.0) (2024-03-27)

**Note:** Version bump only for package vlocode-project

## [0.21.7](https://github.com/codeneos/vlocode/compare/v0.21.6...v0.21.7) (2024-03-12)

### Bug Fixes

* do not sort profiles when adding new fields ([5969851](https://github.com/codeneos/vlocode/commit/5969851ea2b545d37e82bd0858a99519d1578e29))

* reduce test coverage cache to increase usefulness ([eb630b9](https://github.com/codeneos/vlocode/commit/eb630b9cb3665b863ee15976d6d05c79652c856a))

### Features

* avoid logging duplicate "Dependent class is invalid" errors ([0ce1d12](https://github.com/codeneos/vlocode/commit/0ce1d12c5457a41bac5e5442f7fbb29bee192df4))

## [0.21.6](https://github.com/codeneos/vlocode/compare/v0.21.5...v0.21.6) (2024-02-15)

### Bug Fixes

* view-in-org command does not work for most metadata types ([d892590](https://github.com/codeneos/vlocode/commit/d89259046161e0a37a83ae70d0c3b254f3a14732))

### Features

* use shared agent and for all SF connections for more efficient socket pooling Increase timeout values so that larger deploy requests using POST REST do not cause a timeout, allow changing and overwriting the shared agent to increase socket pool or strategy ([a2961ff](https://github.com/codeneos/vlocode/commit/a2961ff9bb34fea78c7959b2fe60d072166c7ed1))

## [0.21.5](https://github.com/codeneos/vlocode/compare/v0.21.4...v0.21.5) (2024-01-25)

### Bug Fixes

* quickPick does not close when an item is selected ([af4be29](https://github.com/codeneos/vlocode/commit/af4be29a663b13170ffb91ac9f6927ee989179c4))

* test coverage lens shows "NaN%" ([67e229d](https://github.com/codeneos/vlocode/commit/67e229da792574380c6dd5c262644fcda8e5fdb9))

## [0.21.4](https://github.com/codeneos/vlocode/compare/v0.21.3...v0.21.4) (2024-01-24)

### Features

* include coverage % in toggle coverage code lems ([7c8b5a2](https://github.com/codeneos/vlocode/commit/7c8b5a2a6a0b395338bff3da7c0dfe7405361bf8))

## [0.21.3](https://github.com/codeneos/vlocode/compare/v0.21.2...v0.21.3) (2024-01-23)

### Bug Fixes

* code coverage it checked on every file change ([354589d](https://github.com/codeneos/vlocode/commit/354589de458139be3e8a4925298c85839d0f9cb0))

* logging is not injected with correct name for injected commands ([b2f665c](https://github.com/codeneos/vlocode/commit/b2f665c5a812cf961d2ec0f2913ea96dd652a571))

### Features

* option for showing test coverage in VSCode using lens ([eb90406](https://github.com/codeneos/vlocode/commit/eb9040601ab551168881683488ce86564a80e20f))

## [0.21.2](https://github.com/codeneos/vlocode/compare/v0.21.1...v0.21.2) (2024-01-22)

### Bug Fixes

* metadata folder types get packaged incorrectly ([e2ac4f6](https://github.com/codeneos/vlocode/commit/e2ac4f649ebe9aac6243bcf3d64d5a17700b5111))

## [0.21.1](https://github.com/codeneos/vlocode/compare/v0.21.0...v0.21.1) (2024-01-08)

### Bug Fixes

* bulk jobs incorrectly set LineEnding to CRLF instead of LF when not defined ([3703f65](https://github.com/codeneos/vlocode/commit/3703f657cc6f171e26674659d3bb1c90bf951a57))

* delay file detection by 1 sec when running on MacOS to improve startup performance on MacOS ([48db006](https://github.com/codeneos/vlocode/commit/48db00608e82d48f5a688f777bd4f9f49f2126de))

* ingest job doesn't properly validate `chunkDataSize` causing it to exceeds the API limit ([074dfe2](https://github.com/codeneos/vlocode/commit/074dfe2e7e7a0f2f6e5af7bc79e585a7c610eaf8))

# [0.21.0](https://github.com/codeneos/vlocode/compare/v0.20.12...v0.21.0) (2023-12-22)

### Bug Fixes

* debugger statement in wrong place ([80fe6e5](https://github.com/codeneos/vlocode/commit/80fe6e5e06c41498e1d2557eb7f7a8f6ee045348))

* SF API version selection does not display latest org supported API versions ([7e7463d](https://github.com/codeneos/vlocode/commit/7e7463d9909e4f14fb6aa7ecea5a1a92bac0a192))

* sfdx.getOrgDetails does only matches the first alias of an org ([3c6a3d6](https://github.com/codeneos/vlocode/commit/3c6a3d64396f7cbe1d2d8baa7c3b70f594c198b1))

### Features

* add context menu in editor and explorer for executing API requests ([4edace6](https://github.com/codeneos/vlocode/commit/4edace6cb1436171669d9bce903f97ef6f53e7d2))

* enhance existing Execute REST API command to remember last used APIs ([e24bdf5](https://github.com/codeneos/vlocode/commit/e24bdf503fe02860af5b37124fdfb669e686f75e))

* enhance org selection and displaying all more org details ([cfab40e](https://github.com/codeneos/vlocode/commit/cfab40e7a81c482947d793f9dcf5d92cec43ec5e))

* expose context to commands and introduce new recent items store ([d20a722](https://github.com/codeneos/vlocode/commit/d20a7229bf426b0820c1434ce14f638bc82e675b))

* open documents in side columns without focus when applicable ([c44fc1e](https://github.com/codeneos/vlocode/commit/c44fc1e154e781c286c223a6a70ee63dc2fd32c4))

* support extended quick pick item buttons for API requests ([c5dee89](https://github.com/codeneos/vlocode/commit/c5dee896ffa7ab2c745ac80c80146ec3a8bac482))

* support new execute API from codelens ([2deeaff](https://github.com/codeneos/vlocode/commit/2deeaffb47751043f3e60211bc27765679cc90ee))

* update status bar item tooltips to be more clear ([b8210b4](https://github.com/codeneos/vlocode/commit/b8210b44248190d059a13f0861011347eafbe794))

## [0.20.12](https://github.com/codeneos/vlocode/compare/v0.20.11...v0.20.12) (2023-12-15)

### Bug Fixes

* include build date in vlocode version command ([fdf4ed8](https://github.com/codeneos/vlocode/commit/fdf4ed8b0ebb5e93f6deb49dd1abb8ddd58e74b3))

### Features

* update bulk API v2 ingest job to support large imports (100mb+) ([c6846bb](https://github.com/codeneos/vlocode/commit/c6846bb0f150cebb56be80657ca5491118b1b01d))

## [0.20.11](https://github.com/codeneos/vlocode/compare/v0.20.10...v0.20.11) (2023-12-14)

### Bug Fixes

* `IngestJobInfo.getFailedRecords` returns wrong type ([2a27930](https://github.com/codeneos/vlocode/commit/2a2793080649869d38510a2b77fe8d4b2de86d08))

* uploadData logs results of `put` to debug console ([3bf8942](https://github.com/codeneos/vlocode/commit/3bf89428bd820ff0a87470e9a22ca1ef4c4cde10))

## [0.20.10](https://github.com/codeneos/vlocode/compare/v0.20.9...v0.20.10) (2023-12-03)

### Features

* add device flow support for authorizing a new org ([57326c1](https://github.com/codeneos/vlocode/commit/57326c10a53c4aa67390dde12a57a00a2b04a5c4))

## [0.20.9](https://github.com/codeneos/vlocode/compare/v0.20.8...v0.20.9) (2023-10-27)

### Features

* add view meta XML command to switch quickly to the related meta file ([6c2e688](https://github.com/codeneos/vlocode/commit/6c2e688f71b146a876cf5b0cc8116d6cecc4885d))

## [0.20.8](https://github.com/codeneos/vlocode/compare/v0.20.7...v0.20.8) (2023-10-18)

### Bug Fixes

* V2 bulk job ctor fails when compiled with ES2019 ([46a1276](https://github.com/codeneos/vlocode/commit/46a1276bb02a16d2aa91e2fa4e2c8f7ae27dc829))

## [0.20.7](https://github.com/codeneos/vlocode/compare/v0.20.6...v0.20.7) (2023-09-29)

**Note:** Version bump only for package vlocode-project

## [0.20.6](https://github.com/codeneos/vlocode/compare/v0.20.5...v0.20.6) (2023-09-25)

### Bug Fixes

* `RecordFactory.useRecordProxy` static is incorrectly marked as readonly ([9efb07f](https://github.com/codeneos/vlocode/commit/9efb07f39240d71ab8ca758d995b78c0d9648869))

## [0.20.5](https://github.com/codeneos/vlocode/compare/v0.20.4...v0.20.5) (2023-09-06)

### Bug Fixes

* CustomObjectTranslations are not deployable ([3dbd9ed](https://github.com/codeneos/vlocode/commit/3dbd9ed2b0c74221e44fcbb4e627ea9b0cfdcc6b))

* deployment command does not clear errors after they are resolved and fails to save source files before starting a deployment ([02b75c7](https://github.com/codeneos/vlocode/commit/02b75c7c031cb8db48dde575171957051e027c62))

* deployment command does not restart when after pausing and saving multiple files at once can causes multiple parallel deployments ([030c13d](https://github.com/codeneos/vlocode/commit/030c13d539a21127e2c9eba31a9ea8b0a83b4afd))

* destructive changes are not added during delta deployment ([898fe76](https://github.com/codeneos/vlocode/commit/898fe76184e1c751a9e8a25202ba25c531b61114))

* unaddressed child metadata child does not include parent ([1deb30a](https://github.com/codeneos/vlocode/commit/1deb30a856e5650c26d980b9d12f598ab8ee4d8d))

* VlocityInterfaceInvoker is not serializing input correctly ([8f02b91](https://github.com/codeneos/vlocode/commit/8f02b914bba3dc0b6b31380cbe425fe9c4307e12))

### Features

* improve detection differences by ignoring extra properties in metadata files retrieved from org ([44b7332](https://github.com/codeneos/vlocode/commit/44b733223458f0088286870a606b386589b05641))

## [0.20.4](https://github.com/codeneos/vlocode/compare/v0.20.3...v0.20.4) (2023-08-24)

### Bug Fixes

* incorrect icon path for log-terminal ([eed61ab](https://github.com/codeneos/vlocode/commit/eed61ab23ac2365c0a79f008854dca8180214778))

## [0.20.3](https://github.com/codeneos/vlocode/compare/v0.20.2...v0.20.3) (2023-08-24)

### Bug Fixes

* switch FS interface to VSCode as it performs better on MacOS compared to the native FS interface ([80498ee](https://github.com/codeneos/vlocode/commit/80498eeadb155e2aba6b7de72c8d100ba6044134))

* XML-like metadata header does not deploy ([016cd9d](https://github.com/codeneos/vlocode/commit/016cd9d54f373141203f62c31b26d5d50d1bf3ae))

## [0.20.2](https://github.com/codeneos/vlocode/compare/v0.20.1...v0.20.2) (2023-08-23)

### Bug Fixes

* delta deploy strategy does not correctly fallback to default comparison when attempting XML compare on none XML file ([d17cf6e](https://github.com/codeneos/vlocode/commit/d17cf6e557e8d6b7d952d88f14379641698c8c06))

### Features

* when doing a delta deploy do mark a component as changed when the managed package version is missing from the Class meta file ([f9c8cf3](https://github.com/codeneos/vlocode/commit/f9c8cf3f0b3f48ccbb409ec6bb51d37162f6285b))

## [0.20.1](https://github.com/codeneos/vlocode/compare/v0.20.1-next.0...v0.20.1) (2023-08-23)

**Note:** Version bump only for package vlocode-project

## [0.20.1-next.0](https://github.com/codeneos/vlocode/compare/v0.20.0-alpha.1...v0.20.1-next.0) (2023-08-20)

### Bug Fixes

* datapack rename and close causes name duplication when the old name is present in the old name; rename and clone now also take into account other global keys such on product2 datapacks. ([fbd723d](https://github.com/codeneos/vlocode/commit/fbd723da3fcdae3625808e31cf62f70ef10cde39))

* decomposed metadata fragments do are not deploy without a parent ([a2e187c](https://github.com/codeneos/vlocode/commit/a2e187cd0bd451dc4c71ce6023ff8c52d7148d3f))

* readFileAsString causes circular reference in VSCodeFileSystemAdapter ([dadd47f](https://github.com/codeneos/vlocode/commit/dadd47f90013bcdcd04519e83eea2a6e4ffe8ce6))

* refreshing developer logs does not await refresh causing errors to not be reported back if any occurred ([376f6ef](https://github.com/codeneos/vlocode/commit/376f6ef84d86dd76b1d89648414f2bd8f9418409))

* salesforce core tries to load messages that do not exists in a bundled context ([852893f](https://github.com/codeneos/vlocode/commit/852893ff52183989056954198551026f700defce))

* when a record groups only has skipped records it is incorrectly reported as failed ([dba71f4](https://github.com/codeneos/vlocode/commit/dba71f4421c4fd2c5b7cc15bb19afa13e37cbfbb))

### Features

* accurately measure extension startup performance ([87d7e88](https://github.com/codeneos/vlocode/commit/87d7e88ef290660da24301c387fd97e9c9f19fea))

* add deploy difference command which only pushes changed metadata files to the org ([ed21dad](https://github.com/codeneos/vlocode/commit/ed21dad82f93f822ddb6f6c72d397cd35b15a36e))

* determining the differences between the deployed and retrieved data used to depend on the order of the elements in the XML; now the order is only considered relevant for layouts and flexipages which use the order of the elements in the XML as order of the elements on the screen. ([0dd7048](https://github.com/codeneos/vlocode/commit/0dd70482e36b9e70e19c75c8ff0a30dbd8572ebe))

* improve build system and reduce load time of extension on startup by 40% ([692de00](https://github.com/codeneos/vlocode/commit/692de003c677516ed13064fb4d7011be2f090225))

* support generation of LWCs components from OmniScripts ([a885d52](https://github.com/codeneos/vlocode/commit/a885d52079721417677034371f839be5f161c06f))

# [0.20.0-alpha.1](https://github.com/codeneos/vlocode/compare/v0.20.0-alpha.0...v0.20.0-alpha.1) (2023-08-14)

**Note:** Version bump only for package vlocode-project

# [0.20.0-alpha.0](https://github.com/codeneos/vlocode/compare/v0.19.21...v0.20.0-alpha.0) (2023-08-12)

### Bug Fixes

* access token is not updated on refresh on SFDX store due to syntax mismatch ([a017ad6](https://github.com/codeneos/vlocode/commit/a017ad6cc940e61f7a3e9252f527a3ceca2d56ab))

* connection.request is not backward compatible with JSForce ([600aeaa](https://github.com/codeneos/vlocode/commit/600aeaab5a7a87181cc804d0958e71500a22d83a))

* deploy metadata does not resume when resume button is clicked ([49481a5](https://github.com/codeneos/vlocode/commit/49481a568dcdf007d38a5e4502cbaa276b7fed15))

* error code not mapped correctly in transport layer ([9cf22f0](https://github.com/codeneos/vlocode/commit/9cf22f03816866383db146a8edb12c2004a32d46))

* managed package layouts do not export ([6cad8d4](https://github.com/codeneos/vlocode/commit/6cad8d406908cdee59866345b3a1ce098190ab3c))

* open in org does not work for Vlocity Cards without a version ([738b2c9](https://github.com/codeneos/vlocode/commit/738b2c9a3006a5615071272d6ee5680af28324e7))

* retrieve metadata command does work ([4e57901](https://github.com/codeneos/vlocode/commit/4e57901898fdc254c6bfbcbcd309e4dfa046987b))

* support thenCall on promise returned by request for backward compatibility ([9cd3afc](https://github.com/codeneos/vlocode/commit/9cd3afcd3ff761dabef38a5578f92bad88a33583))

* when trace flags are remove outside of VSCode an error is thrown during trace flags refresh ([6cd7abc](https://github.com/codeneos/vlocode/commit/6cd7abcc2b952e5c7a0295049d6c3e223124e341))

### Features

* report progress when deploying datapacks in direct deploy mode for datapacks ([3890ec1](https://github.com/codeneos/vlocode/commit/3890ec19d2514820502efc013fb4fc45f8d8b5bc))

* support instances of delta strategy ([414e328](https://github.com/codeneos/vlocode/commit/414e328eaf3c3c01162975a692c9e3f1a4882e8d))

* support new metadata types for deployment ([f5a7139](https://github.com/codeneos/vlocode/commit/f5a7139b30e4bd43d2d2423150c41eb6ed38429e))

* sync selected SFDX username to Vlocode and vice-versa. ([095386d](https://github.com/codeneos/vlocode/commit/095386dd6dced940e558602677dfd68f512165a8))

## [0.19.21](https://github.com/codeneos/vlocode/compare/v0.19.20...v0.19.21) (2023-08-02)

### Bug Fixes

* HTTP transport does not handle timeout properly ([ac36631](https://github.com/codeneos/vlocode/commit/ac3663147e105d1bdb2efa6e55b280fffec217cb))

### Features

* handle expired refresh tokens properly and reset the connection when the Access token updates; should also address issues [#405](https://github.com/codeneos/vlocode/issues/405) and [#401](https://github.com/codeneos/vlocode/issues/401) ([f3184c3](https://github.com/codeneos/vlocode/commit/f3184c3961dfc627921f2f4d9db699c075be751a))

* re-implement OAuth2 authentication ([a344767](https://github.com/codeneos/vlocode/commit/a344767d341641c10b2e6964a9193a812db714f4))

* support sprintf style logging when the a string contains %s, %i or %d tokens ([a431d8d](https://github.com/codeneos/vlocode/commit/a431d8d70b144d80378d4f41010c305eeace0085))

## [0.19.20](https://github.com/codeneos/vlocode/compare/v0.19.19...v0.19.20) (2023-08-01)

### Bug Fixes

* XML metadata with boolean attributes is not deployed correctly ([7389674](https://github.com/codeneos/vlocode/commit/738967418225ff1abcd02cedebb88fc611bbd66b))

## [0.19.19](https://github.com/codeneos/vlocode/compare/v0.19.18...v0.19.19) (2023-07-30)

### Features

* report invalid matching key configuration and fail deployment when trying to update the same record twice in the same batch ([c0c0031](https://github.com/codeneos/vlocode/commit/c0c00316ed56312a4d9b5fda57256ec5fa620391))

* support passing list of folders for deployment instead of a single folder ([cdc6e43](https://github.com/codeneos/vlocode/commit/cdc6e430801118740fbe296160d2b7f8e1427ec9))

## [0.19.18](https://github.com/codeneos/vlocode/compare/v0.19.17...v0.19.18) (2023-07-27)

### Bug Fixes

* destructive changes do not get added to deployment package ([5bf3603](https://github.com/codeneos/vlocode/commit/5bf3603a6fe8f47da3091c99cd2ac153e1d40593))

## [0.19.17](https://github.com/codeneos/vlocode/compare/v0.19.16...v0.19.17) (2023-07-26)

### Features

* allow switching between VSCode file system methods and NodeJS native's fs-module ([7baa139](https://github.com/codeneos/vlocode/commit/7baa1394b336dbb9b1ece215746aafdd6bef68bd))

## [0.19.16](https://github.com/codeneos/vlocode/compare/v0.19.15...v0.19.16) (2023-07-25)

### Bug Fixes

* CLI exits with 1 instead of printing the error when passing an unknown flag or command ([f756e3c](https://github.com/codeneos/vlocode/commit/f756e3ce1e658b6b1e2cc0303d7127f4365e3b79))

* errors duplicate the word "Error" when printing to the console ([367d404](https://github.com/codeneos/vlocode/commit/367d40412835c8c57315fe855c195a616ef2f219))

* fileSystem outputFile creates folders instead of file causing error ([e2a04d7](https://github.com/codeneos/vlocode/commit/e2a04d71cbf959aede981ca660fe2a7566bc9851))

* getTestClasses doesn't return test classes due to new data structure of Salesforce package ([db526dc](https://github.com/codeneos/vlocode/commit/db526dc6080dbceae9ca5f7a1f98dd2649deedf2))

* recordBatch is verbose about it's actions when logging level is set to info ([f77b887](https://github.com/codeneos/vlocode/commit/f77b887be925221c46241bd1dfa300c8a72d4e94))

### Features

* add option to dump before and after script definition for debugging purpose using the `debug-activation` flag ([aaa95c1](https://github.com/codeneos/vlocode/commit/aaa95c11eefef1b276adb38cf8966051305512b2))

* check script element validity to avoid activation of fault scripts ([692583a](https://github.com/codeneos/vlocode/commit/692583af5cf40d2c121480b87dc0066e09318f85))

* improve Salesforce log view to more accurately refresh ([3b0d708](https://github.com/codeneos/vlocode/commit/3b0d708d39aa2a4288de9e43bf56c32a18da2d0b))

* support LWC geneation ([5f0107e](https://github.com/codeneos/vlocode/commit/5f0107e6fe4e002809ee3b43245fff5ce7f8e6fe))

* update output type for extension to es2022 modules ([75fbca5](https://github.com/codeneos/vlocode/commit/75fbca5370f912ef21d2035d0cef196ce0340aec))

* update to typescript to version 5 and update required dependencies to match ([ccbda5c](https://github.com/codeneos/vlocode/commit/ccbda5c228850fc91e7c605de30c202178ef55da))

* upgrade vscode dependency to 1.80 and fix breakpoints not binding under vscode 1.74+ ([5c359aa](https://github.com/codeneos/vlocode/commit/5c359aa90335e4c56514df411f814e369d250c22))

* upgrade XML functions to use FXPv4 ([63c0ba9](https://github.com/codeneos/vlocode/commit/63c0ba91989e7a87fbad5b64ee40c6672260509d))

## [0.19.15](https://github.com/codeneos/vlocode/compare/v0.19.14...v0.19.15) (2023-07-12)

### Bug Fixes

* unable to update token if refreshed before loading org details ([778a163](https://github.com/codeneos/vlocode/commit/778a1630ff8de7817bd40c3ccdabb3b5b529f215))

### Features

* support more specific filtering in the batch service to limit the jobs picked up ([acfc3e9](https://github.com/codeneos/vlocode/commit/acfc3e96a8ff8f5605af213652ce57fc2041fe3f))

## [0.19.14](https://github.com/codeneos/vlocode/compare/v0.19.13...v0.19.14) (2023-07-10)

### Bug Fixes

* "add to profile" command command does not work properly ([2e27e1e](https://github.com/codeneos/vlocode/commit/2e27e1e55f46b807b9bb8545c1135715e5d18c77))

* deployment fails to deploy child item overrides since v0.19.11 ([0125289](https://github.com/codeneos/vlocode/commit/0125289b9faf9c1134f7df3aa1ea31cb39896fe9))

* HTTP Transport should not log features at info log level ([a58f779](https://github.com/codeneos/vlocode/commit/a58f779380b788e1708722fd68e5dffa3343ebd9))

* refresh token is updated twice on due to double refresh event being emitted ([0eefe60](https://github.com/codeneos/vlocode/commit/0eefe60c7a8a38f1b6e13e077610b4715d7f6029))

* unable to use openInOrg on MDT fields profiles, roles and certain custom fields. ([75c3060](https://github.com/codeneos/vlocode/commit/75c3060b28651319c443456880fbbe37a6402369))

* when the access token fails to update in SFDX retry up to 3 times before failing ([da71552](https://github.com/codeneos/vlocode/commit/da71552cc94915bc3082e50405647ce0662cdda6))

### Features

* add new object property sort to util library ([e313b5f](https://github.com/codeneos/vlocode/commit/e313b5fb8ccaa2be1a6556fe2aa65ccd645c206a))

* add retryable decorator to retry async operations x times before failing ([2fb2242](https://github.com/codeneos/vlocode/commit/2fb22423ba4c7986ad2a9a6ec4f481cb0799ac06))

* **breaking:** rename `strictDependencies` to `strictOrder` to better explain what the option does ([1de5352](https://github.com/codeneos/vlocode/commit/1de5352d195d7f6c513d9cc4302ff5660af22e17))

* do not deploy records for which a dependency did not deploy unless `allowUnresolvedDependencies` is set ([1f52fae](https://github.com/codeneos/vlocode/commit/1f52fae9424fa258a8028557ee78fa1f358ac855))

* improve reporting when using direct deploy mode from VSCode ([5f40128](https://github.com/codeneos/vlocode/commit/5f40128180729898bfa12289d167630939fee7d7))

* show warning message when refresh token is expired and open browser to re-authenticate ([bf4859a](https://github.com/codeneos/vlocode/commit/bf4859a25a35f480558f3d9d220f753f8ce3975c))

## [0.19.13](https://github.com/codeneos/vlocode/compare/v0.19.12...v0.19.13) (2023-07-05)

### Bug Fixes

* Error "Unable to determine owner of instance" on metadata deployment ([c523f8d](https://github.com/codeneos/vlocode/commit/c523f8dad307a0a8f5f0d0e8342f2735726ec578))

## [0.19.12](https://github.com/codeneos/vlocode/compare/v0.19.10...v0.19.12) (2023-07-04)

### Bug Fixes

* soap client does not log due to null logger being used ([4f0f5f4](https://github.com/codeneos/vlocode/commit/4f0f5f4987cf030f76e86a933c9844ed83b18545))

* support `getDeltaPackage` with out having to create the strategy from the container, instead the builder will create the strategy ([2d50461](https://github.com/codeneos/vlocode/commit/2d50461b15aaf46446b3800da8922ceae7bb3b5b))

* support `getDeltaPackage` with out having to create the strategy from the container, instead the builder will create the strategy ([5fbc313](https://github.com/codeneos/vlocode/commit/5fbc313ad36b8979280db860841fbeb2880a3904))

* update package.json ([652b967](https://github.com/codeneos/vlocode/commit/652b9676ff8c25e445aff5df5d507b44c6e922e6))

### Features

* add forEach function to iterable ([ffc6bed](https://github.com/codeneos/vlocode/commit/ffc6bed9bf552056e36f3457e748412ef1a5719a))

* add package builder logging to understand why some data is marked as changed ([8dc215b](https://github.com/codeneos/vlocode/commit/8dc215bd397704ca94333b745f598959f50cb273))

* add XML text range and node utility functions ([ee80736](https://github.com/codeneos/vlocode/commit/ee80736f3c9855c81f19bfb7d0666b4694c43a1f))

* added new dedicated ignore case string compare ([822eb02](https://github.com/codeneos/vlocode/commit/822eb020ce62ca7a55f13849bf14675a402b1036))

* extend object comparison to allow comparing of objects with unequal array element order. ([46a24c7](https://github.com/codeneos/vlocode/commit/46a24c77193a522ed687a789f532df4d1379948a))

* provide more clear warning when deploying to production instances ([f886216](https://github.com/codeneos/vlocode/commit/f886216776493db4ed78aaf773854754eef98d95))

* support creation of PackageManifest from XML ([779df29](https://github.com/codeneos/vlocode/commit/779df29bb6e6c4f7fa77c9ab4208080920ca9ca0))

* support detecting changed in object metadata when using retrieve strategy ([a31d170](https://github.com/codeneos/vlocode/commit/a31d170757108ce76ff7ff7344eff704a294420a))

## [0.19.11](https://github.com/codeneos/vlocode/compare/v0.19.10...v0.19.11) (2023-06-27)

### Bug Fixes

* soap client does not log due to null logger being used ([3b69d7d](https://github.com/codeneos/vlocode/commit/3b69d7d5af65be0ace2620676d84a0046295a0a6))

### Features

* add forEach function to iterable ([b7cc28c](https://github.com/codeneos/vlocode/commit/b7cc28c5da9cf6680abdfadf6b96e14fd93ac388))

* add package builder logging to understand why some data is marked as changed ([7e0eddb](https://github.com/codeneos/vlocode/commit/7e0eddbe136482f81dfb0d077428fe2a7f5fee28))

* added new dedicated ignore case string compare ([f84ecf0](https://github.com/codeneos/vlocode/commit/f84ecf04042be6d10927b263125d3fb214a0948c))

* extend object comparison to allow comparing of objects with unequal array element order. ([d28f898](https://github.com/codeneos/vlocode/commit/d28f898fd6dcae70b169651d5dd0b3bf570a657b))

* support creation of PackageManifest from XML ([eaf7830](https://github.com/codeneos/vlocode/commit/eaf7830b4b69b954bf1fb7229d913be03ac8a3d5))

* support detecting changed in object metadata when using retrieve strategy ([87aa5d4](https://github.com/codeneos/vlocode/commit/87aa5d42de4545c28ef7e8ed70b7247018ad8781))

## [0.19.10](https://github.com/codeneos/vlocode/compare/v0.19.9...v0.19.10) (2023-06-21)

### Bug Fixes

* issues with parsing destructive changes containing a single component ([3dbe9b3](https://github.com/codeneos/vlocode/commit/3dbe9b320713dbd27179021956ffc2bc67e5b375))

### Features

* support deploying of destructive changes to an org ([d229035](https://github.com/codeneos/vlocode/commit/d229035f2cf9a5eaabaaa4771d5abfa17c83ac6d))

## [0.19.9](https://github.com/codeneos/vlocode/compare/v0.19.8...v0.19.9) (2023-06-21)

### Bug Fixes

* datapackLookupService does not allow namespace-less lookup fields ([eed26c4](https://github.com/codeneos/vlocode/commit/eed26c4c26513208f42ed8223734e5ce2dc979d9))

* deepClone does not clone date objects as they are immutable ([e133380](https://github.com/codeneos/vlocode/commit/e1333802c24f4f4f880a8bcf6553601536acad4a))

* do not cause deployment loop when changing the same metadata then t=what is being deployed ([f1fa238](https://github.com/codeneos/vlocode/commit/f1fa238435d79901bbb7f3fc5647e0bd6a208619))

* error stacks are not logged when in debug mode ([1db79cd](https://github.com/codeneos/vlocode/commit/1db79cd8eedf139672c423fb0caa97d6bd580012))

* LWC and Aura bundles are detected as metadata folders ([0fab3e2](https://github.com/codeneos/vlocode/commit/0fab3e2c65204a7f415492ee0675e146855f3522))

* metadata API read command can return undefined records when there are no records matching the full names ([236912a](https://github.com/codeneos/vlocode/commit/236912a933309da6150fbde073ee6ebf3bf5088f))

* queryService.test.ts test fails due to DST adjustments ([fe729ca](https://github.com/codeneos/vlocode/commit/fe729caea3c17969ea30f0339294c2f05dbf8f1c))

* when deploying a Product2 datapack for the first time a duplicate Root PCI record is created when running with triggers enabled ([3461618](https://github.com/codeneos/vlocode/commit/346161840c89e9baa10369b511d22a1a6c47c3fe))

## [0.19.8](https://github.com/codeneos/vlocode/compare/v0.19.7...v0.19.8) (2023-05-08)

### Bug Fixes

* do not invoke controller picklist command when optionSource is not a valid controller method ([a8c5ac4](https://github.com/codeneos/vlocode/commit/a8c5ac45be7d6f06110503916428a7b175519ef5))

* improve performance of fs code ([0e8aeb9](https://github.com/codeneos/vlocode/commit/0e8aeb918439a3fea5cfefce94700cf59970fe92))

* lookup service fails when looking objects with date-time values stored as Date like object ([e0c6828](https://github.com/codeneos/vlocode/commit/e0c6828233d896c4027268272fa1407335113d11))

### Features

* improve consistency of `formatFieldValue` for queryService to better handle date and number types ([f27e913](https://github.com/codeneos/vlocode/commit/f27e91323ca4068ea748a06088114924fd9227e7))

* speed up activate command by not reactivating dependencies when running for all scripts ([2be0ec5](https://github.com/codeneos/vlocode/commit/2be0ec53e1a9d771eec38d071bfca0bd7bcecf52))

## [0.19.7](https://github.com/codeneos/vlocode/compare/v0.19.6...v0.19.7) (2023-04-25)

### Bug Fixes

* seed values of embedded scripts are not included in parent script ([cb09cf9](https://github.com/codeneos/vlocode/commit/cb09cf9f305fcfb79a8e4de44da703a7b6206879))

## [0.19.6](https://github.com/codeneos/vlocode/compare/v0.19.5...v0.19.6) (2023-04-24)

### Bug Fixes

* type ahead blocks are not working when activated with Vlocode ([f775f6d](https://github.com/codeneos/vlocode/commit/f775f6da727e8588087e10e9b3be3edafecbbf41))

## [0.19.5](https://github.com/codeneos/vlocode/compare/v0.19.4...v0.19.5) (2023-04-18)

### Bug Fixes

* reduce order warnings for script elements ([09085ad](https://github.com/codeneos/vlocode/commit/09085adfe8e45abafb74d74071a6533ce6a48459))

## [0.19.4](https://github.com/codeneos/vlocode/compare/v0.19.3...v0.19.4) (2023-04-18)

### Bug Fixes

* datapack deployment does not delete not updatable child records (i.e; matrix rows) ([15b5776](https://github.com/codeneos/vlocode/commit/15b5776a40963668e6d5f93b5829bddf46356f36))

## [0.19.3](https://github.com/codeneos/vlocode/compare/v0.19.2...v0.19.3) (2023-04-17)

### Bug Fixes

* binary data (docx etc) not properly exposed in proxy ([e7afe72](https://github.com/codeneos/vlocode/commit/e7afe72172899ed006e60d8679ee2554287cd600))

* disable verbose logging of HTTP transport class ([09c8e0b](https://github.com/codeneos/vlocode/commit/09c8e0bfc4e86275d5b0cd14d5dce286562734b1))

* do not use query cache during deployment to avoid issues caused by a stale cache ([cbb45fa](https://github.com/codeneos/vlocode/commit/cbb45fa59a13f48dd4bfae2bcdb77ed3636484e7))

* script builder does not properly generate options for picklists with custom source ([3e2aeb2](https://github.com/codeneos/vlocode/commit/3e2aeb22ea4e513fc745da149f3dad839b3f5d34))

* update xml2js 0.5.0 to address CVE-2023-0842 ([85bda4e](https://github.com/codeneos/vlocode/commit/85bda4ee84fdeba2d9f35243eb245ae65986544e))

* versionable datapacks are not sorted by version when using export command ([757783d](https://github.com/codeneos/vlocode/commit/757783d9a8ab9aea3a64672c6aee5e2ab2436c23))

## [0.19.2](https://github.com/codeneos/vlocode/compare/v0.19.1...v0.19.2) (2023-04-04)

### Bug Fixes

* datapack type for integration procedures is set to OmniScript ([9c32b75](https://github.com/codeneos/vlocode/commit/9c32b757dca4a6ee3a0c960100f7925265ac2a11))

## [0.19.1](https://github.com/codeneos/vlocode/compare/v0.18.18...v0.19.1) (2023-04-03)

### Bug Fixes

* activate integration procedures using remote APEX ([3f79191](https://github.com/codeneos/vlocode/commit/3f79191d7b6ae2b48b4b5f6eb29fdbd4c1d25e37))

* add unit test for proxy transformer ([4a3d1c9](https://github.com/codeneos/vlocode/commit/4a3d1c91b2773a02d3f3483e870458ae937cba5a))

* additional validation on OmniScript templates to avoid linking templates that are not strings ([0d66200](https://github.com/codeneos/vlocode/commit/0d66200594de340065334a67aae3cd95e8590d07))

* before and after deploy specs do no respect record filter ([299eb4c](https://github.com/codeneos/vlocode/commit/299eb4c5ea5450bd04914167da6e0b28dd621611))

* bug in schema normalization not working properly for arrays ([44cec8f](https://github.com/codeneos/vlocode/commit/44cec8f29f44a12b70cde1c8a90b3ac20b517660))

* bulk queriy results do not include related object details ([6fd7e4f](https://github.com/codeneos/vlocode/commit/6fd7e4f5e1c6050ff5a0057da16f5c8f48e0c53e))

* bulkJob compiler error due to `info` being readonly type ([c32f014](https://github.com/codeneos/vlocode/commit/c32f014bc6136266795cf0940e1d31b333a4aefe))

* calculateHash does incorrectly references `this` from a static context ([0575fd3](https://github.com/codeneos/vlocode/commit/0575fd36bdb190010e5346bc5bd4d667562c96f1))

* compile issue due to breaking change in SfdxConnectionProvider arguments ([ac3efc8](https://github.com/codeneos/vlocode/commit/ac3efc835ec4736dfaec24aa40f64ad858ac4b2c))

* connection hook fails to attach due to connection not always being a promise ([2ef12cb](https://github.com/codeneos/vlocode/commit/2ef12cb8a532e458dcef1998acace956d9d19b21))

* datapack deployment tries to delete matching key records that can be updated in exceptional cases ([43b1ce4](https://github.com/codeneos/vlocode/commit/43b1ce43c94b5646b2e3840ef53d0af8f2476332))

* datapack explorer does not list certain datapacks due to query parser error ([d031866](https://github.com/codeneos/vlocode/commit/d031866ac9b39d91cc02e0ae80009dcb6f67b17b))

* datapackLookupService does not update the namespace of the filter when comparing field values causing a bugcheck ([826205f](https://github.com/codeneos/vlocode/commit/826205f277757fbb1f48ac719a3a17bc2cdc8bfb))

* definition builder for OmniScripts concatenates templates in a different order then APEX activation. ([5abf833](https://github.com/codeneos/vlocode/commit/5abf833fae1e1568837b1f594b32921fe36a7c19))

* deploy command does not await init on super class ([97596a1](https://github.com/codeneos/vlocode/commit/97596a199ecbc706b9ba88dcf7cd79b9d7aaea30))

* deployed OmniScript using local activation does not get updated to activated after deploying the definition and LWC ([4051b81](https://github.com/codeneos/vlocode/commit/4051b819c869df22fc47d98116481c69e0b37cbf))

* display warning for omniscript datapacks without elements instead of an error ([62f2398](https://github.com/codeneos/vlocode/commit/62f2398aa2730fe0c838adee29aab12db87aa605))

* do not dump old and new script definitions during activation ([81f9a17](https://github.com/codeneos/vlocode/commit/81f9a17b83b14753635a7b96bbb062ee78991cfe))

* do not exit when async interator has 0 results ([71ed265](https://github.com/codeneos/vlocode/commit/71ed2653e29a681d71f17c69fa22f1e51159b59f))

* drop `uuid` package in favor of browser and node native `randomUUID` from `node:ctypto` ([78e954c](https://github.com/codeneos/vlocode/commit/78e954c8cac5773962f76ea42827ab0475231ad9))

* encodeRFC3986URI does not encode `&` character causing queries with an & to fail ([029b607](https://github.com/codeneos/vlocode/commit/029b6079d6a8a871a20ceb44841a5ccfd036f09c))

* ensure that script activation does not delete the old definitions before ensuring the new version can be activated (only when activating a new version) ([0e6631a](https://github.com/codeneos/vlocode/commit/0e6631ad5bddf7f062185fca8f38e46040f7e920))

* exclude datapacks that are not loaded properly due to spec-function errors from the deployment and properly log and attach spec function errors to the respective datapack that causes them ([c4c7fb1](https://github.com/codeneos/vlocode/commit/c4c7fb10cdfe3129c8ab31543e3925fa0fc053bf))

* fix QueryService test mocks `query` operation instead of underlying transport ([5e33d7b](https://github.com/codeneos/vlocode/commit/5e33d7bc8a0160e69a8b0e9bf84abaa6cc57dd23))

* fix several script generation errors ([eff0ef0](https://github.com/codeneos/vlocode/commit/eff0ef01e4fc72ff2917f5250e9b879ee8f437ca))

* getErrorMessage does not use defaults when set ([00868ec](https://github.com/codeneos/vlocode/commit/00868ecbc8be149232a6afc06f63577a6f00f5db))

* incorrectly mapping version to sub type  for script definition generation ([e6ff15a](https://github.com/codeneos/vlocode/commit/e6ff15acc7ae0a6797a2ee0f3a913276e8429376))

* IPs with single elements crashed updateElementOrder due to that expecting elements to always be an array ([ae66a4a](https://github.com/codeneos/vlocode/commit/ae66a4a332ac250b0769581b4121cbb3fccb1403))

* lookup service does not report script name/id in lookup error ([8021d97](https://github.com/codeneos/vlocode/commit/8021d97094b3d3f89c22f19928f5dc552345882f))

* LWC compiler throws error when the tooling record is not updated as Salesforce returns a 204 status code with no body ([64e4eaf](https://github.com/codeneos/vlocode/commit/64e4eaf319321a39317ca81bf669428827224ade))

* LWC enabled scripts with embedded scripts did not render elements inside of blocks ([d0c9b9c](https://github.com/codeneos/vlocode/commit/d0c9b9c18e41650771579370adb0842a8b052ce9))

* mapGetOrCreate does not play nice with sync-initializers ([d06d5cf](https://github.com/codeneos/vlocode/commit/d06d5cfb52fdcb3ce3901ff06ad6408d8f79f9f4))

* normalizeSalesforceName transforms uppercase acronyms to `xML` instead of `xml` ([8f3df44](https://github.com/codeneos/vlocode/commit/8f3df44f8e55bab1a82c93ba1fbc80b1b479d443))

* only run tests for test and spec files in __tests__ folder ([65fb3a9](https://github.com/codeneos/vlocode/commit/65fb3a975cc291fbb37b4dc04eea9afe97605924))

* only update order and level when not set in the datapack. ([a26f6e3](https://github.com/codeneos/vlocode/commit/a26f6e3151cbb4409e8afe089c2d4185957b85f5))

* QueryService resolves namespace from base container ([e07b578](https://github.com/codeneos/vlocode/commit/e07b578b136207a1903999515a47d751a0d65d54))

* re-ordering of elements should start counting at 1 for element order instead of 0 ([1bdc38c](https://github.com/codeneos/vlocode/commit/1bdc38c05474571a2991394e6dec6be934da04fa))

* relationship incorrectly cast to arrays in iterator ([e9a5e03](https://github.com/codeneos/vlocode/commit/e9a5e03a05934c7569f5612ab621fd9a69e8bebf))

* rename sass folder to scss to avoid conflicts with sass nodejs module ([41dd5cf](https://github.com/codeneos/vlocode/commit/41dd5cf26856ceeeaac2f1bc4d80ba6b0f6c8e0b))

* retrieveMetadata command does not request zip file causing no files from being refreshed ([e137dfd](https://github.com/codeneos/vlocode/commit/e137dfd253fc8bd2e46920f2ad42f945eaac99a3))

* script gen crashed on invalid picklist configuration for a choice element ([89ec371](https://github.com/codeneos/vlocode/commit/89ec3715e3337b9c2707ccb07333aa2aa050eade))

* toolingApiSchemaAccess transforms nested results which are already processed by query2 ([825a0b6](https://github.com/codeneos/vlocode/commit/825a0b61da7fc1b33b0b3846ae8dffc70113ee36))

* transform proxy does not transform array methods properly ([e7be106](https://github.com/codeneos/vlocode/commit/e7be1064c77f93fc0806a9607354ca094693adec))

* UI layouts are incorrectly linked to UI templates ([7b949fc](https://github.com/codeneos/vlocode/commit/7b949fc47d4d065185acba18ce36ca577352a691))

* update order and level of OmniScript elements before deployment (issue [#396](https://github.com/codeneos/vlocode/issues/396)) ([c9c08f1](https://github.com/codeneos/vlocode/commit/c9c08f1774fec7cda1c157fbf03c8e9e5fba8768))

* use getSObjectType in query cache to avoid errors when caching complex queries not yet supported by the parser ([57aea51](https://github.com/codeneos/vlocode/commit/57aea5194c0e83899fd6717b6b0136e5b7711842))

* vlocode ignores tooling API flag and always uses Metadata API for uploading LWC OmniScrips ([707b6bf](https://github.com/codeneos/vlocode/commit/707b6bf6dcba033669a14f8c0ccb28d83dc17574))

* when building multiple definitions they re-use the same objects instead of deepCloning them ([24fe045](https://github.com/codeneos/vlocode/commit/24fe0451221818b321be92ff779a453dcdbd6188))

### Features

* activate scripts in accordance to their dependency graph ([1295364](https://github.com/codeneos/vlocode/commit/129536420f8e5956eeb973654093f370fda48dda))

* add new activation command to activate OmniScripts and deploy LWC components already deployed in the org. ([c045bca](https://github.com/codeneos/vlocode/commit/c045bca095663400b99e493c8802641d8ad868a6))

* add new mapBy function to easily map arrays by key ([23083b6](https://github.com/codeneos/vlocode/commit/23083b683253fb4ab73a20c830b1438f08408878))

* add support for reactivating dependent scripts ([2a8a42c](https://github.com/codeneos/vlocode/commit/2a8a42c6725ca83905462e0c0038dc4ed7ee6b42))

* always regenerate the LWC id when building the script definitions ([2f57fc0](https://github.com/codeneos/vlocode/commit/2f57fc06231be1969b2237150831f83e51b71e89))

* automatically reactivate dependent scripts ([c92c5ea](https://github.com/codeneos/vlocode/commit/c92c5ea3544f129f44f35e120a11626efab36148))

* change getErrorMessage signature to accept options and allow default options to be set easily ([f1e8d46](https://github.com/codeneos/vlocode/commit/f1e8d46132403672c3b3c87ed0bb39106a2c34bf))

* expose `--continue-on-error` for vlocode CLI deployment command ([dcc014a](https://github.com/codeneos/vlocode/commit/dcc014af539d2eff2bd1e55390e858b2456e05c6))

* expose job info on bulk/bulkJob.ts as readonly object from the job ([0b777be](https://github.com/codeneos/vlocode/commit/0b777bec0bdb4c1e13655aa58dca073b699c53cf))

* improve query parser correctness by enforcing keyword order on SOQL syntax parser ([04dc796](https://github.com/codeneos/vlocode/commit/04dc796445cbb3ec538837066e53199ee5cf6f65))

* include logging of queries in debug mode ([296395a](https://github.com/codeneos/vlocode/commit/296395ab06d3eb019daab957d340efc3aa711cd5))

* introduce new uniform query API for data and tooling objects; update query service to use new query API. ([775ca10](https://github.com/codeneos/vlocode/commit/775ca100f41cc72c73387f1b46da3681831a72b3))

* local OmniScript activation now updates the isActive flag to `true` and deactivates the old active version of the same script ([08092e4](https://github.com/codeneos/vlocode/commit/08092e4f1f51927414a2810590c3a091b17559da))

* open LWC OmniScripts in LWC editor and classic in Angular designer ([e016d3f](https://github.com/codeneos/vlocode/commit/e016d3f45ad1ec7ef218ce37d52bc879961c2f8e))

* report stack trace for datapack loading errors during datapack deployment while debugging ([b282180](https://github.com/codeneos/vlocode/commit/b282180dd286116ba5bf7f55f96f8c46459218c5))

* support correctly parsing datapacks that are not in a parent folder ([ae261c2](https://github.com/codeneos/vlocode/commit/ae261c2727d5fcc40afc78b471929a7162408d1f))

* support local OmniScript definition generation instead of using remote APEX. This speeds up OmniScript activation and avoids govern limit issue when activating large scripts. ([5bbd304](https://github.com/codeneos/vlocode/commit/5bbd30462101d0918de34dfed7badee88d5e2dd9))

* support more datapack types in datapack explorer ([3a19411](https://github.com/codeneos/vlocode/commit/3a1941197250a8b747cb1ae8774511ec4c4d22a9))

* support more lookup configurations for OmniScripts ([6ea32b4](https://github.com/codeneos/vlocode/commit/6ea32b4528f9302b91765b9bba7beb5d6d679501))

* support unary operators, with condition and braces for query parsing and generation ([87d56c8](https://github.com/codeneos/vlocode/commit/87d56c86fcd2f7faf0677bacef391f1e2f4cba94))

* support unlimited re-usable OmniScript embedding; allows more then 1 level deep embedding of scripts ([bb23f67](https://github.com/codeneos/vlocode/commit/bb23f677ee8e74a0ae43a067e17ed1f0b1d21bdb))

* switch from sass.js to sass-dart for scss compilation; sass.js is not unmaintained and not being updated anymore ([807e45c](https://github.com/codeneos/vlocode/commit/807e45c593061b509309db849f66dc7188e7238a))

* update calculateHash to also work on strings for convenience ([b5fd2c1](https://github.com/codeneos/vlocode/commit/b5fd2c1e4e089cf9b63dce40286214f3e7785632))

## [0.18.18](https://github.com/codeneos/vlocode/compare/v0.18.17...v0.18.18) (2023-03-01)

### Bug Fixes

* createMetadata incorrectly sends metadata as tag in payload ([8ea0aa2](https://github.com/codeneos/vlocode/commit/8ea0aa25deee6ba2479cb87a2cae1bc45f7ef63f))

## [0.18.17](https://github.com/codeneos/vlocode/compare/v0.18.16...v0.18.17) (2023-02-23)

### Bug Fixes

* ensure xsi:type is set for all metadata operations ([1a63abb](https://github.com/codeneos/vlocode/commit/1a63abbd8b237b610c7055f58ce7cf7c82542c9e))

## [0.18.16](https://github.com/codeneos/vlocode/compare/v0.18.15...v0.18.16) (2023-02-20)

### Bug Fixes

* fix change managed package detection to use both readMetadata instead of only listMetadata ([60ef988](https://github.com/codeneos/vlocode/commit/60ef988bb6486018962cb1afaedf44a94853f098))

* linking of schemas overrides default field types ([6d9c783](https://github.com/codeneos/vlocode/commit/6d9c7838ccc7391f787477bb1ad200de9ce4a891))

### Features

* add chunkArray and chunkAsyncParallel helper functions to chunk work into smaller chunks and process the chunks in parallel ([3f13eab](https://github.com/codeneos/vlocode/commit/3f13eabe304415eb6cf8f036a5819ddb8d06ac8d))

* force defaults for SOAP items according to the schema ([2fce17e](https://github.com/codeneos/vlocode/commit/2fce17e3742e62419fc6c0d10d1c40ef6f0cdcf1))

* support reading more then 10 metadata records and all metadata from a certain type (readAll) ([87f4045](https://github.com/codeneos/vlocode/commit/87f404596b3a8a16a72d015d8dc5e2173afcecb5))

## [0.18.15](https://github.com/codeneos/vlocode/compare/v0.18.14...v0.18.15) (2023-02-20)

### Bug Fixes

* do not ignore SFDX entries without an orgId; derive orgId from access token instead ([44baded](https://github.com/codeneos/vlocode/commit/44baded238999881ebc41075407eae0311cc6bc4))

* metadata API calls do not return response body when response path undefined ([44cc277](https://github.com/codeneos/vlocode/commit/44cc2777f078fdac890734f9931ab66ab7e471cf))

### Features

* expose more properties the bulk jobs ([5ae1f1a](https://github.com/codeneos/vlocode/commit/5ae1f1a309cab99119a13175775af4f1ccf727ec))

* strongly typed metadata API and metadata API Schema validations ([dd1022f](https://github.com/codeneos/vlocode/commit/dd1022ff94e47d6e3a896283fa3657896bb5697f))

* support composite requests and dynamic API versions on connection ([4036718](https://github.com/codeneos/vlocode/commit/4036718b06ca2c2c70af9f9e6e1ea16cb5d6c939))

## [0.18.14](https://github.com/codeneos/vlocode/compare/v0.18.13...v0.18.14) (2023-02-14)

### Bug Fixes

* getRootTagName also detects root tags in files that have XML like strings ([4dcbd72](https://github.com/codeneos/vlocode/commit/4dcbd72eb2871244cb1917d79bf0ef184cabbcbe))

## [0.18.13](https://github.com/codeneos/vlocode/compare/v0.18.12...v0.18.13) (2023-02-14)

### Bug Fixes

* refresh access token on connection does not emit event ([37098dd](https://github.com/codeneos/vlocode/commit/37098ddddef1056d878ec9ad340c272dfe46dccc))

* soap client does not detect access token expiry causing error when token is expired instead of issuing a token refresh ([2cb1b2f](https://github.com/codeneos/vlocode/commit/2cb1b2f76834de22b418d09755b0c22652c16ecf))

* updateAccessToken stores updated access tokens under alias instead of under username ([7410ed4](https://github.com/codeneos/vlocode/commit/7410ed4844c66fa3edf219c11e3bd082b350433a))

* visitObject does not visit properties that have object values ([a140204](https://github.com/codeneos/vlocode/commit/a14020413a8d7076298a43ad15d561feb3bada44))

* xml type nill is not parsed as null value ([6617c88](https://github.com/codeneos/vlocode/commit/6617c8840f2fd3d5b545c76c08a045a3bf9912b7))

### Features

* adjust deployment options for production deployments and prevent deployments with incorrect configuration from starting ([ade5fe9](https://github.com/codeneos/vlocode/commit/ade5fe90988e2faf59896ab7be4604dab2ff19a2))

* do not bundle jsforce anymore; jsforce patches have been incorperated into Salesforce connection ([718e89d](https://github.com/codeneos/vlocode/commit/718e89d5ac19973c3f972bb5662d2e1c54052d10))

* enable response and request logging for http-transport using static transport flag ([56116ca](https://github.com/codeneos/vlocode/commit/56116ca9792eff50fd03eaa2163578800a87bb52))

* implement support bulk API 2.0 ([cd0c346](https://github.com/codeneos/vlocode/commit/cd0c3461c4915397c2fef18aed57e84c3113a8c9))

* support both metadata REST and SOAP APIs for deployment ([5846c2e](https://github.com/codeneos/vlocode/commit/5846c2e1c448493888b1e1d7996626716277cf20))

* support replacement tokens in URL ([9e359a9](https://github.com/codeneos/vlocode/commit/9e359a9c121195705b62a470641abc8cb7505dce))

## [0.18.12](https://github.com/codeneos/vlocode/compare/v0.18.11...v0.18.12) (2023-01-27)

### Bug Fixes

* deployment command hangs due to error in async result locator ([bc2f164](https://github.com/codeneos/vlocode/commit/bc2f16409308620f4150a39434f1e6f04b9efa6c))

* do not display record selection when refreshing a single datapack ([f29647a](https://github.com/codeneos/vlocode/commit/f29647a04edb52d2f607bfc43fa7cdfcf05c71b0))

* error while refreshing custom datapack types ([8877c01](https://github.com/codeneos/vlocode/commit/8877c01c5baddb1b70f51390ec490347d16fc9a3))

## [0.18.11](https://github.com/codeneos/vlocode/compare/v0.18.9...v0.18.11) (2023-01-26)

### Bug Fixes

* avoid sfdx.log file locks by disabling file logging for the SFDX root logger ([c799ca9](https://github.com/codeneos/vlocode/commit/c799ca96c7a404d31af9cef0b0fc9aee57b86532))

* extension no publishing due to outdated badge URL ([9112cf2](https://github.com/codeneos/vlocode/commit/9112cf2949f187c7c9f79ab4b4c948655ea59e7c))

* metadata API commands hand indefinitely due to jsforce post-processing of SOAP responses ([44c6291](https://github.com/codeneos/vlocode/commit/44c62914ad39a3d9e754be1a9d35260f0635f094))

## [0.18.10](https://github.com/codeneos/vlocode/compare/v0.18.9...v0.18.10) (2023-01-25)

### Bug Fixes

* avoid sfdx.log file locks by disabling file logging for the SFDX root logger ([c799ca9](https://github.com/codeneos/vlocode/commit/c799ca96c7a404d31af9cef0b0fc9aee57b86532))

* extension no publishing due to outdated badge URL ([9112cf2](https://github.com/codeneos/vlocode/commit/9112cf2949f187c7c9f79ab4b4c948655ea59e7c))

**Note:** Version bump only for package vlocode-project

## [0.18.8](https://github.com/codeneos/vlocode/compare/v0.18.7...v0.18.8) (2023-01-25)

### Bug Fixes

* the refreshFn cannot be set when refresh delegates is undefined ([9d5222a](https://github.com/codeneos/vlocode/commit/9d5222a91ecb1caa910d261fec7a3a2b60542512))

### Features

* improve custom transport so it can be used with OAuth flow and stores refreshed tokens in SFDX to avoid refreshing tokens every time vlocode connects to a SFDX org with an outdated access token ([7bd75e5](https://github.com/codeneos/vlocode/commit/7bd75e582f5cf196b1d32272ab5c1d3bba81d283))

* support refreshing OAuth tokens and prefilling the username on the refresh tokens action ([b31a419](https://github.com/codeneos/vlocode/commit/b31a4198044a4dd701adbe0aacdb15c157af75f8))

## [0.18.7](https://github.com/codeneos/vlocode/compare/v0.18.6...v0.18.7) (2023-01-24)

### Bug Fixes

* "spec function failed to execute" error on action activation ([84617cf](https://github.com/codeneos/vlocode/commit/84617cf5070caa0b1581ce41525adb018433e6e7))

* container returned classes do not pass instance-of test due to wrong prototype ([f7554c5](https://github.com/codeneos/vlocode/commit/f7554c54d1fb071aef7523ce69642c1ccade1670))

* deferred promise does not allow resolving with a promise ([e3d670b](https://github.com/codeneos/vlocode/commit/e3d670b94db268bb5f04c722c2d09a8ca6b9fa9c))

* fractions reported as 'SS' due to invalid fraction format in loggers (due to luxon migration) ([2675a46](https://github.com/codeneos/vlocode/commit/2675a46c4ac72a81d66a61bc7baafbc65be9e2a5))

* http transport does not support deflate properly ([5e6ca2f](https://github.com/codeneos/vlocode/commit/5e6ca2feaee36b31f83b28a46fd7d7e934a21207))

* missing comma causing build error ([1a3ab25](https://github.com/codeneos/vlocode/commit/1a3ab25b0302987327c816791d2eea7b88e552ca))

* not passing client id to salesforce connection ([4c5e458](https://github.com/codeneos/vlocode/commit/4c5e458426f503c5e73eb5727deeeb46a3a18578))

### Features

* add custom HTTP transport for Salesforce connection with support for keep-alive, socket pooling, gzip, cookies and automatic retry in-case of a hung-up socket ([0ae47a9](https://github.com/codeneos/vlocode/commit/0ae47a925eabbc8184413372282accd3a510bf01))

* ensure correct deployment order for Vlocity cards ([7758438](https://github.com/codeneos/vlocode/commit/77584386c74375fa870bfa83a4f2acb43937a04c))

* ensure layouts are only activated after templates and cards are deployed and activated ([96ab0ce](https://github.com/codeneos/vlocode/commit/96ab0cedd60098031d57742ec184b756cdb21f46))

## [0.18.6](https://github.com/codeneos/vlocode/compare/v0.18.5...v0.18.6) (2022-12-12)

### Bug Fixes

* excess spaces ([e6bf37d](https://github.com/codeneos/vlocode/commit/e6bf37d0cd5babe6d4e763eb98d28a0e16b2a0ea))

* no jobs visible in jobs explorer ([47c49b7](https://github.com/codeneos/vlocode/commit/47c49b78baf8b7cf84a3c91507a6254290a3b2b8))

### Features

* add `useInstanceProxies` setting controlling if the container always returns proxies or only when required to resolve circular references ([2a9ff46](https://github.com/codeneos/vlocode/commit/2a9ff46dea9e50a24e28f89807d920b9463a65f7))

* support deployment of field map config with custom spec file ([44d6368](https://github.com/codeneos/vlocode/commit/44d636845435859bbcc2fecfdd0d77650e3a81e3))

## [0.18.5](https://github.com/codeneos/vlocode/compare/v0.18.4...v0.18.5) (2022-11-23)

### Bug Fixes

* wrong date-time format ([669cf27](https://github.com/codeneos/vlocode/commit/669cf27340da39d2258feb76e47d98253ca264c8))

## [0.18.4](https://github.com/codeneos/vlocode/compare/v0.18.3...v0.18.4) (2022-11-23)

### Bug Fixes

* crypto module not imported ([370dde6](https://github.com/codeneos/vlocode/commit/370dde6e90aadcd7c12e6ac5574db1c5fa804494))

* lookup service returns incorrectly matched records in edge case (to strings ending with `-1` are considered equal due to quirks in the js-Date class) ([23fc498](https://github.com/codeneos/vlocode/commit/23fc498cf9ee3c8ee49ed82d0472aa6df1c40130))

* only a single spec function executes for mixed deployments causing templates, scripts and other components from not being activated ([3a7f8af](https://github.com/codeneos/vlocode/commit/3a7f8afb7b3626f6cd1bd35a6175784d86cb8c40))

* references returned as boolean values in record factory ([8ac959e](https://github.com/codeneos/vlocode/commit/8ac959ea9e89d782c377bb83bc163b3c4a93f74c))

* using old moment date formats with luxon ([4f99eb3](https://github.com/codeneos/vlocode/commit/4f99eb3984fddca44b221b281c72e28312647582))

### Features

* improve resolution speed by not comparing all fields of an object but exit once a single field mismatches in lookup service ([ceb32ac](https://github.com/codeneos/vlocode/commit/ceb32aca0fbb7e90b5990a7d1df049f90a71e0c4))

## [0.18.3](https://github.com/codeneos/vlocode/compare/v0.18.2...v0.18.3) (2022-11-22)

### Bug Fixes

* incorrectly report sandboxes as production orgs blocking Salesforce deployments ([0efcc8c](https://github.com/codeneos/vlocode/commit/0efcc8c951d01926010f53454ed1fdb3903bb9c2))

### Features

* add support for purging object field maps before new-ones are deployed ([48f327c](https://github.com/codeneos/vlocode/commit/48f327c08b846219e3cc79459404cf9b1c0facba))

## [0.18.2](https://github.com/codeneos/vlocode/compare/v0.18.1...v0.18.2) (2022-11-22)

### Bug Fixes

* do not bundle @salesforce/core in util library ([4d0cbc4](https://github.com/codeneos/vlocode/commit/4d0cbc4a63284aa579d2fbd909c6cac9ccd8cfdc))

## [0.18.1](https://github.com/codeneos/vlocode/compare/v0.18.0...v0.18.1) (2022-11-21)

### Bug Fixes

* clear debug logs commands does not complete ([2ae7d6c](https://github.com/codeneos/vlocode/commit/2ae7d6c20fa70cf7e1816f359d9a04d6ee3d81ea))

* debug log viewer file names do not use proper date format ([de76b2a](https://github.com/codeneos/vlocode/commit/de76b2a43e68acebf21ff34c7f8f1933cf183318))

### Features

* support reusing and storing custom debug levels defined through Vlocode ([58d89dc](https://github.com/codeneos/vlocode/commit/58d89dcbee273b5db0eaadea515e986dd1c33133))

# [0.18.0](https://github.com/codeneos/vlocode/compare/v0.17.12...v0.18.0) (2022-11-21)

### Bug Fixes

* add more unit tests for filterApplicableRecords and evalFilter ([f1d71cb](https://github.com/codeneos/vlocode/commit/f1d71cb187ee6c3bd2027bcbc3376c56e854744b))

* allow to pass this argument to work queue improving type detection ([20f095d](https://github.com/codeneos/vlocode/commit/20f095dcb60402f582e5fcd682a9c376d7d1ca51))

* container injection for vlocode standalone does not always use internal container ([a5e1ce7](https://github.com/codeneos/vlocode/commit/a5e1ce7f9242b22cd254034316243c6e584b7cfd))

* content versions create new content documents during deployment instead of attaching to the existing content document as new version ([f7bc2b8](https://github.com/codeneos/vlocode/commit/f7bc2b81ea9f901e41480eded09a563fbfa47323))

* datapackDeploy register queryservice from root container into child container without a valid namespace provider ([f4d11f9](https://github.com/codeneos/vlocode/commit/f4d11f9b1b5335a6006d5e3bb1486c2f5928077d))

* deployment specs are not re-used but recreated for every spec call causing local state of specs to be lost as well as reducing performance ([866a443](https://github.com/codeneos/vlocode/commit/866a44337512950c0bb4cba37570fa2abece5e23))

* deployOnSave setting for Vlocity datapacks is ignored ([4381d29](https://github.com/codeneos/vlocode/commit/4381d29f198a26ec5eadb1339b6a24e6218bc017))

* do not mark string as iterable to avoid unintended behavior. ([db32e48](https://github.com/codeneos/vlocode/commit/db32e48be0027203a52b44c0cd1683ec73d5e480))

* improve groupBy and mapGetOrCreate types ([24ff881](https://github.com/codeneos/vlocode/commit/24ff881f196f241069a3921ee2e734954278d582))

* improve startup performance by avoiding explicit source map loading ([178f6d5](https://github.com/codeneos/vlocode/commit/178f6d5ddc09303efada7c2ab4bf7af9bcfb9eaf))

* init command not awaited causing vlocode deploy to create duplicate dependencies ([534b5e1](https://github.com/codeneos/vlocode/commit/534b5e1891028cb8759e7bc7b6f76eb3845fb211))

* lazy does not properly return type of initializer ([f960e08](https://github.com/codeneos/vlocode/commit/f960e08040b124a2ef8e2a535499d9490af7dacf))

* LWC compiler doesn't work on vlocity Winter '23 release ([d9618d1](https://github.com/codeneos/vlocode/commit/d9618d1e30db9f68807e81b2a2d41a3fd40efd1e))

* minor textual changes for activities ([22f0dcc](https://github.com/codeneos/vlocode/commit/22f0dcc74c0e83cd465f91bfc494d075445e4e84))

* oath token doesn't refresh in rare circumstances ([44722fd](https://github.com/codeneos/vlocode/commit/44722fdf46df87dd9c0baf0193783e2ca62c7356))

* omniscript activator references vlocity_cmt namespace instead of the namespace placeholder ([b99e32e](https://github.com/codeneos/vlocode/commit/b99e32e03947533323a20e29fc74de154d9dc3f1))

* OmniScript spec doesn't always execute ([97b42c2](https://github.com/codeneos/vlocode/commit/97b42c2a9ea856be8130cde76618e273fc464997))

* override definitions are not correctly updated causing them to break ([b10e7f0](https://github.com/codeneos/vlocode/commit/b10e7f0c428efe8ab2f9d5cd62834b4914e7667a))

* pause/resume icon missing due to command router not running init function ([6dae67d](https://github.com/codeneos/vlocode/commit/6dae67d6d3452d33b4161e77c417bc1e60ee8efe))

* remove debug statement from queryBuilder ([7e7ee17](https://github.com/codeneos/vlocode/commit/7e7ee175398a1ba117c36cb56e9b7c6fdfdb6bb8))

* set log level to debug when running with `--debug` flag as true ([59483c8](https://github.com/codeneos/vlocode/commit/59483c8d1877eb345f7b4e9d74f88e568b01d742))

* update all spec filters to filter on RecordType instead of on Datapack Type; Datapack type is not always reliable and depends on headers being placed in correct folders. As vlocode doesn't require datapacks to be placed in the correct folder structure having specs only trigger on datapack type is unreliable. ([6bf1a04](https://github.com/codeneos/vlocode/commit/6bf1a0488f1f9f25a6ace6db032c32befea56dde))

* use record defined lookup keys instead of general matching keys to allow specs to modify lookupk keys on a per record level ([8370707](https://github.com/codeneos/vlocode/commit/8370707d0cabb9aa128b8e798797b2f9ab51ee55))

* validate datapack dependency/reference integrity ([ff98a55](https://github.com/codeneos/vlocode/commit/ff98a553404f2e066e2929e38b853cd5db9afdc0))

* vlocode can hang during initialization or org-switching ([7c95c2c](https://github.com/codeneos/vlocode/commit/7c95c2c6259e94e8c951e9f069473ddf8ad94fea))

* vlocode crashes on start-up when packed with webpack ([bcd177f](https://github.com/codeneos/vlocode/commit/bcd177f930b28c300370f97c0e8c53b99cc058f3))

### Features

* add container name to logs in debug mode ([8f61318](https://github.com/codeneos/vlocode/commit/8f61318f58ab39219d5a4ca49e78c668ffb3966f))

* add objectEquals utility method for comparing objects ([819c97f](https://github.com/codeneos/vlocode/commit/819c97fbae04bab3febf6b9ae512bfc7eb2a9251))

* automatically create ContentDocumentLinks post deployment to make document templates available post-deployment without manual actions ([0c7e23c](https://github.com/codeneos/vlocode/commit/0c7e23cc73c9396452c05827d361c29585b79b0f))

* await batch classes executed by Vlocity Admin commands and report their progress in vscode ([16453df](https://github.com/codeneos/vlocode/commit/16453df7eaee34805e63c51a2f101daf2f0296da))

* cache Vlocity namespace prefix by org ([3978bff](https://github.com/codeneos/vlocode/commit/3978bff73727ff90a03c6422603e46db317aa643))

* combine layout and card deployment actions ([b565f6c](https://github.com/codeneos/vlocode/commit/b565f6c67df47c5d6807b8392d691afabc578dce))

* do not update ContentVersion when the version data is unchanged ([e998a86](https://github.com/codeneos/vlocode/commit/e998a8648c097bc87e5c71366a1e78a65788be88))

* do not use sfdx connection and upgrade to @salesforce/core@3 ([be6add4](https://github.com/codeneos/vlocode/commit/be6add401f29131e4769feb8f9b7a59787285edf))

* improve support for cancellation signaling during datapack deploymen ([e356132](https://github.com/codeneos/vlocode/commit/e3561320f48c2b22c3efd5361e1d13676380a929))

* log deployment object details when running with `debug` log level ([ba7f9b1](https://github.com/codeneos/vlocode/commit/ba7f9b125f794fd6018a0a9ea1aeff83003b722b))

* remove irrelevant activities from the Activities overview and only show relevant past activities ([d0d3b9c](https://github.com/codeneos/vlocode/commit/d0d3b9c6aa0c2943e21ed8124bcd0b8dc010fbf9))

* report progress of developer logs deletion in vscode progress dialog ([f522a7a](https://github.com/codeneos/vlocode/commit/f522a7ac9a9b5203376083b9a7843617088b71a3))

* store global cache as global and improve cache clear command ([ebd0e6d](https://github.com/codeneos/vlocode/commit/ebd0e6dd62dad1c0301e56615ab97b9a2fa87f3e))

* support checking a class is decorated with `[@injectable](https://github.com/injectable)` ([918639e](https://github.com/codeneos/vlocode/commit/918639ee37c88f9617cb660d291426db3901029d))

* support IoC container injecting it self as dependency ([70bc709](https://github.com/codeneos/vlocode/commit/70bc709dc2a77988bb1695f5fc439f587e8b7cc2))

* support printing timer duration in multiple formats ([a010e9d](https://github.com/codeneos/vlocode/commit/a010e9db35ba7775355063b60e07114c255822e6))

* support queryTooling through queryService ([9f599ef](https://github.com/codeneos/vlocode/commit/9f599efd62f2123d67ad574efe388b188a3d63c3))

* update TemplateContentDocumentId__c field when deploying templates with the latest content version ([325ebb6](https://github.com/codeneos/vlocode/commit/325ebb6c2a43ada18f63e6a6955b9e01b58c524a))

* update Vlocity datapack deployment hooks (specs) to allow them to run on record level and support for changing deployment action from a spec ([06b2500](https://github.com/codeneos/vlocode/commit/06b25000ad47cdce83bd00468e5ecaabf8bba596))

* use standard vscode icons for activities and support hiding of activities in the activity overview ([eacc4b9](https://github.com/codeneos/vlocode/commit/eacc4b9dd49daff3e78c31444c6083fbe29de0fc))

## [0.17.12](https://github.com/codeneos/vlocode/compare/v0.17.11...v0.17.12) (2022-10-19)

### Bug Fixes

* invalid tree item (issue [#389](https://github.com/codeneos/vlocode/issues/389)) which occurs for some datapacks in the datapack explorer in-combination with the latest release of vscode ([51c673f](https://github.com/codeneos/vlocode/commit/51c673f265e1a027d2beea74ee6802759230c07b))

## [0.17.11](https://github.com/codeneos/vlocode/compare/v0.17.10...v0.17.11) (2022-10-11)

### Bug Fixes

* ensure consistent behavior for `SalesforceSchemaService` with the new `CompositeSchemaAccess` that can throws Errors ([4aa5cb7](https://github.com/codeneos/vlocode/commit/4aa5cb7a7d4511f76d0b6c91618bd99db1548c04))

* metadata files for APEX classes and triggers are formatted without line-breaks or spaces ([3bba919](https://github.com/codeneos/vlocode/commit/3bba919ced9e0630b6efa8c5a8763702b642fb20))

* set options for Vlocode deploy to purge child items which helps deleting stale PCIs ([710b992](https://github.com/codeneos/vlocode/commit/710b99202b187c0cc6c7f22508187de9766c1790))

* suggestion for Vlocode deploy mode doesn't show ([abbe65f](https://github.com/codeneos/vlocode/commit/abbe65f082c55d3e9306e111ee4d7179efbc5efe))

## [0.17.10](https://github.com/codeneos/vlocode/compare/v0.17.9...v0.17.10) (2022-09-30)

### Bug Fixes

* OmniScript activation errors are logged as `[object object]` error ([451ae6f](https://github.com/codeneos/vlocode/commit/451ae6f7b8649e251174899f47246142a7e12995))

### Features

* add --skipLwc as CLI command line option; to skip LWC activation and deployment ([8f0cbfb](https://github.com/codeneos/vlocode/commit/8f0cbfb0c3d15211d2c2d6eb3a3ae521081b733c))

* dynamically add OmniScript template and script dependencies to ensure a correct deployment order ([cb8df9f](https://github.com/codeneos/vlocode/commit/cb8df9fbbcdab8c64ce45d50512817aacb066b09))

* use tooling API instead of metadata API for LWC omniscript deployment by default ([c7ba72c](https://github.com/codeneos/vlocode/commit/c7ba72c2c69e6d16d3894400a155dd1603b61320))

## [0.17.9](https://github.com/codeneos/vlocode/compare/v0.17.8...v0.17.9) (2022-09-29)

### Bug Fixes

* not using latest API version for SFDX ([42f703a](https://github.com/codeneos/vlocode/commit/42f703a6200ff35ffc6924b7b1a3a75748f13ffe))

* vscode extension fails to start due to canvas dependency being incorrectly required by jsdom ([4b8d281](https://github.com/codeneos/vlocode/commit/4b8d28103d5845016f5fcc031101e20eb1aab843))

### Features

* support tooling API for deployment of LWC components ([8c6a031](https://github.com/codeneos/vlocode/commit/8c6a031bd4930f76e7fe0076389e11b3dfd7c573))

## [0.17.8](https://github.com/codeneos/vlocode/compare/v0.17.7...v0.17.8) (2022-09-27)

### Bug Fixes

* stand alone vlocode does not correctly assume the API version of the connection ([eb757f8](https://github.com/codeneos/vlocode/commit/eb757f834c2438389ea27392f0a0191aec0b21ad))

* when not using an SFDX connection the content headers are not set by JSON by default ([8e95c14](https://github.com/codeneos/vlocode/commit/8e95c149d0023a649514f5e6ba2bd8bb24bce36a))

* with `strictDependencies` enabled records of external dependencies are not correctly deployed ([cfc6e92](https://github.com/codeneos/vlocode/commit/cfc6e9261c7c7b27339d28838bdd980a658f4245))

## [0.17.7](https://github.com/codeneos/vlocode/compare/v0.17.6...v0.17.7) (2022-09-27)

### Bug Fixes

* [@cache](https://github.com/cache) does not handle arrays and object-like parameters properly causing incorrect cached entries to be returned ([a2fcaea](https://github.com/codeneos/vlocode/commit/a2fcaea57e8f1ce7e98c89752026060cc43b4a11))

* `transfrom` was renamed to `mapKeys` in core package but not updated in salesforce package ([8098fe0](https://github.com/codeneos/vlocode/commit/8098fe06d953c332c4e8f154f7e4797e69774d50))

* double tooling desicribes ([9434936](https://github.com/codeneos/vlocode/commit/9434936dc25c0d0692b3b4b1bcb0d18b72e2bf37))

* service overrides not logged properly ([cec6a55](https://github.com/codeneos/vlocode/commit/cec6a552c5dd0943a7cb8258f4cd1cb522b238f6))

### Features

* add object walk and set properties methods ([69dd5f8](https://github.com/codeneos/vlocode/commit/69dd5f86ca3df0095c539f07b80994bfec3e26a7))

* add options to skip OmniScript LWC deployment ([a86d227](https://github.com/codeneos/vlocode/commit/a86d2279324e82912b7ab2b259c8b61f6c2feff7))

* expose `deploy` as separate function making it easier to invoke from external libraries ([37312d8](https://github.com/codeneos/vlocode/commit/37312d8216c301007e17ca6800338e97987e2158))

* integrate omniscript LWC compiler and activation ([8c5bfaf](https://github.com/codeneos/vlocode/commit/8c5bfaf6755358275997376c9d83ee169be10986))

## [0.17.6](https://github.com/codeneos/vlocode/compare/v0.17.5...v0.17.6) (2022-08-31)

### Bug Fixes

* await service initialization to avoid exceptions when running commands or accessing the datapack explorer before all core services have been created ([6179944](https://github.com/codeneos/vlocode/commit/6179944806afc52b522e06339dcc4f4e022fc00a))

* don't use string.replaceAll with a RegExp as ms-python.python replaces replaceAll with a method not supporting a RegExp as sub-string ([e966bbf](https://github.com/codeneos/vlocode/commit/e966bbf637aa2c3613d574be71891ae1ed6ca377))

* multiple parallel connection tests executed on reconnect instead a single one ([572b7dd](https://github.com/codeneos/vlocode/commit/572b7dd1f7b55fb53fa6a3cce590497d81497e36))

### Features

* change poll to not return an error when the callback time's out and allow throwing a custom error message on rejection ([242f5d0](https://github.com/codeneos/vlocode/commit/242f5d085e2dd8aa68b76b286776ab9eee2b82d1))

* support custom deployment specs for datapack deployment ([fed3743](https://github.com/codeneos/vlocode/commit/fed3743e70f7b7d251d441036b6b94b56425e9a3))

## [0.17.5](https://github.com/codeneos/vlocode/compare/v0.17.6...v0.17.5) (2022-08-19)

### Bug Fixes

* lerna version scripts pass invalid parameter ([23894fb](https://github.com/codeneos/vlocode/commit/23894fb08320f6492b009194f897198a52db0dda))

## [0.17.4](https://github.com/codeneos/vlocode/compare/v0.17.3...v0.17.4) (2022-08-16)

### Bug Fixes

* missing .nojekyll file causing documentation pages prefixed with _ to not render ([e854e0f](https://github.com/codeneos/vlocode/commit/e854e0f8e21dd45243fca084499a201faafc5833))

* timestamps with seconds were incorrectly converted to milliseconds and milliseconds were ignored ([18f421b](https://github.com/codeneos/vlocode/commit/18f421b21512413d3c00c2215bda3d810cd09b2c))

## [0.17.3](https://github.com/codeneos/vlocode/compare/v0.17.2...v0.17.3) (2022-08-15)

### Bug Fixes

* datapacks are not deployed due to commented out line ([0c59fea](https://github.com/codeneos/vlocode/commit/0c59feafc12fcf9a68f435952f1b22ea1d2aec40))

## [0.17.2](https://github.com/codeneos/vlocode/compare/v0.16.22...v0.17.2) (2022-08-12)

### Bug Fixes

* build issue due to tsconfig mis configuration for core package ([7956281](https://github.com/codeneos/vlocode/commit/79562814f341a5f8b8a79db0c13f1735131887e0))

* datapack explorer throws an error when expanding an empty node twice ([8265f45](https://github.com/codeneos/vlocode/commit/8265f451015382db85bb4cb9a535df14318dcdba))

* datapacks with binary data are always loaded properly due to an error in the regex detection the external file types ([8d3384f](https://github.com/codeneos/vlocode/commit/8d3384fc5f41ea9d6b5213409344c0c7003d8b9d))

* do not register command on tree-view-item when there is no click handler ([b8b2083](https://github.com/codeneos/vlocode/commit/b8b2083935def2c270e9f04726493785a2096b4c))

* duplicate fields in query generation and not replacing namespaces for query formater ([951a2eb](https://github.com/codeneos/vlocode/commit/951a2eb960d95712781fa6912b4b037aa191aa78))

* focus all writers when calling log.focus instead of only the first writer that has a focus method. ([970f5fc](https://github.com/codeneos/vlocode/commit/970f5fc96228d8aaa815640907eee78130ea7e56))

* improve code coverage of IoC container class. ([9a76f57](https://github.com/codeneos/vlocode/commit/9a76f5755e7326e51a70aaa1428d1514e8b3f0ba))

* incorrectly detect sandbox orgs as production instance (v0.17.x issue) ([4e01648](https://github.com/codeneos/vlocode/commit/4e0164880fc9455908a5c8ff310dd236ba5208ea))

* issue datapack record factory fails to convert JSON objects into strings ([5570c39](https://github.com/codeneos/vlocode/commit/5570c3974fca48ce2bc8def9ba9aea7b4dbf87bd))

* js sandbox compiler class mutation of context fails due to proxy not trapping `getOwnPropertyDescriptor` and `getkeys` properly ([debeed8](https://github.com/codeneos/vlocode/commit/debeed8db4df22764f228a07ffc4ca86b23d5a55))

* json files are not included NPM packages ([f67a75d](https://github.com/codeneos/vlocode/commit/f67a75de03a008dd6f6825c948489f375c2ab35c))

* performance of datapack detection using cache and yielding the event loop to avoid creating an unresponsive extension host ([ba6207a](https://github.com/codeneos/vlocode/commit/ba6207a165be3db372fccbce87c9fbc3ef0b72a6))

* properly report failed records in the log when using the record batch for deployment ([29c1424](https://github.com/codeneos/vlocode/commit/29c1424d622221cc36942408b6d6dd3c81da7f1f))

### Features

* **[Datta Kale](https://github.com/dattakale86)** added step to capture alias while authorizing org ([cca5596](https://github.com/codeneos/vlocode/commit/cca55962984f34a5a4dc23d2da03908576bee125))

* +refresh+ and +open+ datapack now asks you which version to pull from the target org if the datapack has multiple versions such as OmniScripts ([3fd32bf](https://github.com/codeneos/vlocode/commit/3fd32bfd23d0247d3ff60e8ff248fca594588069))

* add icon to terminal window ([f4b9466](https://github.com/codeneos/vlocode/commit/f4b9466e70866eb2737f6d37898760052266fc76))

* add query parser to manipulate and analyze SOQL queries ([3f1a922](https://github.com/codeneos/vlocode/commit/3f1a922d9394398a30cdd55595d2b6c2ab674ff9))

* add strictDependencies option when deploying datapacks ([d884b1d](https://github.com/codeneos/vlocode/commit/d884b1d5b9793825c8e1279b08886c08b656c535))

* core IoC container should also consider shapes inherited from it's parent ([f4f9109](https://github.com/codeneos/vlocode/commit/f4f9109c525d9dfa2f252234c6b52e578cef1dcb))

* focus terminal log on certain commands ([63aeb61](https://github.com/codeneos/vlocode/commit/63aeb615a7e5282a90c4cdd768dd2756ee9096d3))

* improve datapack rename and clone commands to look at matching keys ([2d025a1](https://github.com/codeneos/vlocode/commit/2d025a17ed93e177358de91ac648302e2a4f36d7))

* initialize datapack services when switching org to speed up any Vlocode datapack commands ([107ea6b](https://github.com/codeneos/vlocode/commit/107ea6bb3df652e3f5bafd854885eb1ebc7e2a98))

* support creating connection provider from an existing jsforce connection whilst keeping all fixes and patches to jsforce active ([2da0dd6](https://github.com/codeneos/vlocode/commit/2da0dd6437f7cea180dbdddc2b4d60cdd584caa9))

### Contributors

* **[Datta Kale](https://github.com/dattakale86)**

## [0.17.1](https://github.com/codeneos/vlocode/compare/v0.16.36...v0.17.1) (2022-08-11)

### Bug Fixes

* build issue due to tsconfig mis configuration for core package ([58b60ea](https://github.com/codeneos/vlocode/commit/58b60ea499ead676fa489948a675d3e2a5c4eaf4))

* datapack explorer throws an error when expanding an empty node twice ([9114a58](https://github.com/codeneos/vlocode/commit/9114a5803e95d8141a07fa258bbb7c94b22706e5))

* datapacks with binary data are always loaded properly due to an error in the regex detection the external file types ([5486ed1](https://github.com/codeneos/vlocode/commit/5486ed140436b1c8b2ead506b3b145ebb4802c6a))

* do not register command on tree-view-item when there is no click handler ([e7fb4eb](https://github.com/codeneos/vlocode/commit/e7fb4ebf0842d900f57ba1ee6bbde5c2e1105862))

* duplicate fields in query generation and not replacing namespaces for query formater ([c1c89a6](https://github.com/codeneos/vlocode/commit/c1c89a6b6089d037670574dcc51d93b9115cd546))

* focus all writers when calling log.focus instead of only the first writer that has a focus method. ([e0d0b67](https://github.com/codeneos/vlocode/commit/e0d0b6775dbd9b60f213a6ae9fdc389a68cb6326))

* improve code coverage of IoC container class. ([b46f2e9](https://github.com/codeneos/vlocode/commit/b46f2e96afe006cd29159b2202a9eb677b0cfa6d))

* incorrectly detect sandbox orgs as production instance (v0.17.x issue) ([1ef44c5](https://github.com/codeneos/vlocode/commit/1ef44c5942331d7c7107c8d82ff949b1646b210a))

* issue datapack record factory fails to convert JSON objects into strings ([9781fd4](https://github.com/codeneos/vlocode/commit/9781fd4e19c3f83fd0e693e8b6ec398d69abeec6))

* js sandbox compiler class mutation of context fails due to proxy not trapping `getOwnPropertyDescriptor` and `getkeys` properly ([ac52330](https://github.com/codeneos/vlocode/commit/ac52330b8b9d4d5efbb590d2f4bc589c23cf685b))

* performance of datapack detection using cache and yielding the event loop to avoid creating an unresponsive extension host ([ca548c4](https://github.com/codeneos/vlocode/commit/ca548c420ca999a28c10cc1aaa14a30bb4a4edb5))

* properly report failed records in the log when using the record batch for deployment ([759196b](https://github.com/codeneos/vlocode/commit/759196b3fc6d8daa34aba86eaff7488b5ea7fcd1))

### Features

* +refresh+ and +open+ datapack now asks you which version to pull from the target org if the datapack has multiple versions such as OmniScripts ([3e61c02](https://github.com/codeneos/vlocode/commit/3e61c02ab41c30bc5bf32a3b3db54cc48b766d7c))

* add icon to terminal window ([ec46aa3](https://github.com/codeneos/vlocode/commit/ec46aa339fc021c98b3b38f23fe751be3cf3d9ce))

* add query parser to manipulate and analyze SOQL queries ([5a371bd](https://github.com/codeneos/vlocode/commit/5a371bdda56e79ad565bed6f36495b3aaf1a0833))

* add strictDependencies option when deploying datapacks ([211d776](https://github.com/codeneos/vlocode/commit/211d7764e4351560f3addfbee1c4c6ed8a3597e7))

* focus terminal log on certain commands ([ff25518](https://github.com/codeneos/vlocode/commit/ff25518c3dc539caa5acc7dee4a6582651015c0f))

* improve datapack rename and clone commands to look at matching keys ([c895408](https://github.com/codeneos/vlocode/commit/c895408748348c94c1dba2cb996c70d9722ddf66))

* initialize datapack services when switching org to speed up any Vlocode datapack commands ([210627d](https://github.com/codeneos/vlocode/commit/210627d0f5eb78316921fdb4242bd7beeff8c479))

# [0.17.0](https://github.com/codeneos/vlocode/compare/v0.16.36...v0.17.0) (2022-08-01)

### Bug Fixes

* improve code coverage of IoC container class. ([b46f2e9](https://github.com/codeneos/vlocode/commit/b46f2e96afe006cd29159b2202a9eb677b0cfa6d))

* js sandbox compiler class mutation of context fails due to proxy not trapping `getOwnPropertyDescriptor` and `getkeys` properly ([ac52330](https://github.com/codeneos/vlocode/commit/ac52330b8b9d4d5efbb590d2f4bc589c23cf685b))

### Features

* add icon to terminal window ([ec46aa3](https://github.com/codeneos/vlocode/commit/ec46aa339fc021c98b3b38f23fe751be3cf3d9ce))

* add query parser to manipulate and analyze SOQL queries ([5a371bd](https://github.com/codeneos/vlocode/commit/5a371bdda56e79ad565bed6f36495b3aaf1a0833))

## [0.16.35](https://github.com/codeneos/vlocode/compare/v0.16.33...v0.16.35) (2022-07-14)

### Bug Fixes

* json files are not included NPM packages ([a1cc196](https://github.com/codeneos/vlocode/commit/a1cc1968abc49568f25eaa4fc34d719e7c5e84c9))

## [0.16.34](https://github.com/codeneos/vlocode/compare/v0.16.33...v0.16.34) (2022-07-14)

### Bug Fixes

* json files are not included NPM packages ([a1cc196](https://github.com/codeneos/vlocode/commit/a1cc1968abc49568f25eaa4fc34d719e7c5e84c9))

## [0.16.33](https://github.com/codeneos/vlocode/compare/v0.16.32...v0.16.33) (2022-07-14)

### Features

* core IoC container should also consider shapes inherited from it's parent ([b182665](https://github.com/codeneos/vlocode/commit/b1826656f240a8be31ce1d780fb7c51f6a439aaa))

* support creating connection provider from an existing jsforce connection whilst keeping all fixes and patches to jsforce active ([7280d18](https://github.com/codeneos/vlocode/commit/7280d184f6538e0331ed053c5fc57cab03b5162b))

## Version 0.16.20 - 2022-02-21

 - Fix deployment packages get saved before deployment

 - Fix context actions not visible for related files of datapacks and metadata

 - Fix changing log viewer visibility doesn't clear logs causing visibility switch to only affect new logs

## Version 0.16.19 - 2021-29-11

 - Fix LWC refactor doesn't read dirty files correctly causing unintended effect while refactoring of dirty LWC source files

## Version 0.16.18 - 2021-29-11

 - New auto refactor feature that detects LWC and Aura component renames and auto-updating the sources files and all component references in both HTML and JS files.

 - New create LWC Omniscript component as command in command pallet.

 - Fix metadata refresh command issue causing SF metadata not be refreshed in the correct folder.

 - Fix issue not replacing vlocityNamespace with the namespace of the vlocity package.

 - Fix issue with SF API version setting being ignored for specific commands (exec anon, etc)

 - Small performance improvements and code clean-up

## Version 0.16.17 - 2021-25-11

 - Fixed add to profiles does not work when selecting a single field

 - Fixed issue with refresh and open didn't work for certain datapacks without matching keys (#365)

 - Added multi select for exporting salesforce metadata

## Version 0.16.16 - 2021-11-07

 - Fixed #362; issue with tsconfig-paths-webpack-plugin causing relative imports in modules to be incorrectly resolved to local files if they could be resolved locally

## Version 0.16.15 - 2021-11-04

 - Add new feature to update profiles from the context menu; allows adding and removing of APEX Classes, VF Pages and CustomFields to locally versioned profiles

 - Fixed issues with View-in-salesforce command not working properly for CustomObjects, CustomFields and CustomMetadata

 - Renamed commands for consistency with official SF Extension

## Version 0.16.13 - 2021-10-18

 - Improve view in salesforce command for many Salesforce Metadata components; the command will now work for most common metadata types.

 - Fix issue causing meta-xml files to be omitted on export of Metadata

 - Make export oath for Salesforce metadata configurable

 - Fix issue where the Vlocity Metadata browser did not clear the cache on refresh causing new components or datapacks to bnot show up until switching between orgs

 - Improve readme markdown file

 - Add welcome page to Vlocity Metadata browser when no org is selected

## Version 0.16.12 - 2021-08-26

 - Fix issue causing GlobalKey verification to fail on direct deployment; this causes datapacks to not get the correct global key when deploying using direct deployment mode.

## Version 0.16.11 - 2021-08-26

 - Fix node_modules got packaged in VSIX

 

## Version 0.16.10 - 2021-08-26

 - Support for compression resource folders before deployment

 - Greatly improve ability to deploy SFDX formatted metadata

 - Fix issues where incorrectly spaced metadata would generate deployment errors

 - Fix recomposition of top-level decomposes SFDX sources (object translations)

 - Fix issue where logging would only write to the first logger in the chain

 - Separate core and util into separate modules 

### **Known issues**

 - Refreshing Salesforce Metadata in SFDX format does not map the refresh source correctly if the source file name is differs from the SFDX file name

 - Refreshing decomposed Metadata like objects does not decompose into nultiple files after refresh or retrieve

## Version 0.16.6 - 2021-08-10

 - Support pausing/resuming of deployments through the toolbar.

 - Update IoC container to track dependencies between services and support initialization of circular references.

## Version 0.16.5 - 2021-07-21

 - Fix issues causing parallel deployments being triggered from Vlocode towards Salesforce.

 - Improve deployment order for Products.

 - Retry all exceptions during datapack deployments; increases the success chances.

## Version 0.16.4 - 2021-07-21

 - Significant improvements to direct deployment mode for Vlocity

   - Verify global keys to ensure data is inserted correctly.

   - Do not disabled triggers by Default; this caused to much incorrect deployment data on new orgs

   - Auto retry fo failed records in small chunks

   - Collect warnings due to failed lookups

   - Report warnings and errors in a structured way at the end of the deployment

   - Fix multi level lookups resolved to the wrong datapacks or caused fatal exceptions

   - Better support cancellation of datapack deployments

 - Fix issue where metadata with double dots in the file name where not seen as metadata

 - Better reporting of metadata deployment errors

 - Only show dropdown menus when applicable

 - Fix issue causing refresh commands to incorrectly empty the parent folder 

 - Support for pausing the auto deployment of changes allowing easy creating of a multi file deployment

 - Update Salesforce dependencies to version 52

 - Update Vlocity Build Tools to v0.14.7

 - Add syntax and grammar for Vlocity datapacks based allowing custom icons as well as allowing for suggestions by the VSCode marketplace.

### **Known issues**

 - VisualForce remoting might not work properly when strict authentication is enabled. 

   

## Version 0.15.2 - 2021-05-17

 - Fix issue where meta files are not created for sub-folders of classes and trigger folders.

 - FIx issue where trigger meta file is not using the Trigger Tag

## Version 0.15.1 - 2021-05-06

 - Improve feedback of progress for Salesforce deployments displaying the total progress

 - Improve Salesforce metadata deployment

 - Fix an issue with certain Aura component bundles getting deployed as CustomApplications

## Version 0.15.0 - 2021-05-05

 - Support for local override configuration in a `.vlocode` configuration-file; this file allows you to store overrides that will be preferred over user and workspace configuration and can easily be versioned in git. Any workspace/user level configuration for Vlocode can be overwritten using this file such as the export directory for Vlocity metadata as well as setting a custom YAML file to ensure the export format for Vlocity metadata is correct. Sample of a `.vlocode` configuration-file:

    ```json

    {

        "customJobOptionsYaml": "./vlocity/dataPacksJobs/default.yaml",

        "projectPath": "./vlocity/src",

        "salesforce": { 

            "apiVersion": "48.0"

        }

    }

    ```

 - Add support deployment of mixed SFDX/classic metadata

 - Add support export of Salesforce Metadata using the command pallet

 - Add support open-in-salesforce for All salesforce metadata objects

 - Improve Vlocity deployment using __Direct deployment__ mode supporting more datapack types

 - Improve Salesforce deployment

 - Upgrade Vlocity build tools dependency

 - Upgrade SFDX and Salesforce ALM dependencies

 - Refactor configuration Framework

 - Support exporting of generic SObjects from Vlocode

 - Several small improvements and enhancement to improve overall user experience 

 - Upgrade build stack to webpack 5.0

## Version 0.14.9 - 2020-09-30

 - Fix unhanded rejection warnings for cache decorated functions.

 - Fix `_toRecordResult` errors caused by jsforce bug.

## Version 0.14.8 - 2020-08-07

 - Rewrite and restructure core components

 - Support new Datapack Deployment mode called `direct` this mode allows for direct deployments of datapacks using the Collections ot Bulk API from salesforce. For large deployments this significantly improves the deployment times by up to 90%.

 - All new Salesforce logs explorer which allows viewing of Salesforce logs similar to the developer console.

 - Control logging level in Salesforce for Vlocode through the VSCode UI

 - Salesforce deployments are now queued internally when multiple deployments are requested from within VSCode optimizes the developer experience.

 - Show progress when refreshing files.

 - Clone and renamed datapack commands have been improved and should yield better results.

 - Fix datapack explorer not displaying templates from multiple authors correctly.

 - Fix execute apex did not always display error message

 - New command to purge all debug logs from the server 

 - New command to set which logs to show in the logs panel

## Version 0.12.14 - 2020-03-26

 - Fix lookup datapac keys typo.

 - Fix sonar cloud token error in travis config.

## Version 0.12.13 - 2020-02-19

 - Fix refresh datapack error

 - More logging for Salesforce deployments

 - Force all production deployment requests to check only

## Version 0.12.12 - 2020-02-19

 - Auto create and delete `-meta.xml` files for classes

 - Auto create boiler plate code for APEX classes and interfaces

 - Better metadata deployment support for structured data such as email templates and documents

 - Deploy to production warning messages

 - Caching of server side info using cache decorators to speed up commands

 - Fix bug causing errors in metadata dpeloyments from not being awaited

 - Support execute anonymous APEX from vscode using SOAP API

 - Fix problems with repair data pack keys command

 - Fix Admin commands not showing

 - Update readme with more info on supported salesforce commands.

 - By default enabled Salesforce commands (can be disabled trough settings)

 - Bump all dependencies to the latest version

## Version 0.12.10 - 2019-01-14

 - Improve repair datapack dependencies command

 - Fix Admin Commands hidden in command pallette 

 - Add support for auto generation of -meta.xml files for APEX classes

 - Add quick create command for Salesforce files

 - Add execute anonymous support for APEX

## Version 0.12.10 - 2019-12-18

 - Fix icon missing for successful actions in activity view

 

## Version 0.12.9 - 2019-12-18

 - Support for Salesforce Refresh data from server

 - Fix issue with deploying certain metadata types

 - Deprecated old configuration for setting the username and password manually.

 - Added seperate option for deploy on save that only affects Salesforce metadata.

 - Switch dpeloyment mode to single-package by default

 - Filter out `Unexpected error` messages during Salesforce deployments.

 - Change UI Icon for completed activities.

 - Store Salesforce prefered API version in config.

## Version 0.12.6 - 2019-12-09

 - Fixed build error

 - Added option to select max depth during refresh and explorer export

 - Optimize datapack loading

 - Fix issue with content version query definition from Vlocity

## Version 0.12.5 - 2019-12-09

 - Fixed circular json error during export from datapack explorer.

 - Added activity explorer icons.

## Version 0.12.4 - 2019-12-08

 - Report past and running operations in the new activity screen

 - Better handling of export errors by setting ignoreAllErrors property which prevents exports from failing when a dependency fails.

 - Better handling of deploy errors.

 - More descriptive error message and better displaying of them in the UI.

 - More descriptive status messages during deploy or refresh operations

 - Fix Terminal Logging line endings do not appear correctly on mac; mac and *nix systems also use /r/n in VSCode terminals for ending lines instead of just /n

 - Fix issues with paths for post and pre job APEX; paths are slightly different due to the way VSCode resolves paths causing a deployment error for Templates and Products using default job settings.

## Version 0.12.2 - 2019-12-01

 - Revert aggressive inline optimizarion in Teser settings preventing the extension from loading properly.

## Version 0.12.1 - 2019-11-30

 - New experimental support for running Salesforce deploy and delete metadata commands.

 - Optimized VSIX package by bundling all components using webpack. This significantly decreases the extension load times providing a much better overall experience.

 - New terminal window can be used for logging messages with color support instead of the standard output channel.

 - New ability to cancel a datapack command, this will cause the command to cancel finishing up any remaining export/import work after which it will exit.

 - Fix an issues in the Datapack explorer that caused a null-ref-like exception when querying datapacks that did not have all props correctly set.

 - Fix use query instead ot queryAll as the earlier one should not be cached leading the datapack UI to show outdated items.

## Version 0.11.6 - 2019-10-17

 - Fix problem where deploy command would walk all child directories to find deployable datapacks causing all found datapacks to be deployed.

## Version 0.11.5 - 2019-09-23

 - Fix problem with project path resolution on *nix machines

 - Use both expansion path as well as project path avoiding APEX file load errors (if project path is correctly configured)

## Version 0.11.4 - 2019-08-16

 - Update clone and rename Datapack features

 - Now correctly regenerate all Global Keys for the parent and the child records during Datapack cloning

 - Fix a bug during datapack rename logic that caused properties to be replaced fully when ending on the old name.

## Version 0.11.3 - 2019-08-14

 - Fix handling of non-object types when calling createRecordProxy for incomplete datapack arrays 

 - Fix parallel execution not correctly tracking tasks

 - Fix vscode toolbar icon not using the correct size

 - Migrate to new test structure

 - Update dependencies

## Version 0.11.2 - 2019-07-31

 - Improve build parent keys algorithm.

 - Added detection for UI templates for OmniScript when scanning for datapack parents.

 - Added DataPack clone to context menu.

 - Better handling of multi level Salesforce Records.

## Version 0.11.1 - 2019-07-17

### Fixed

 - Fix export does not correctly evaluate expression

 - Improve handling of on-save-deploy events

## Version 0.11.0 - 2019-07-08

### New

 - Added support for renaming and cloning datapacks.

 - Update for compatibility with VSCode 1.36.0.

 - Update vsce ignore file in an attempt to reduce final bundle size.

### Fixed

 - Fix crash on datappack service loading without setting an override project file.

 - Remove old datapack builder code and related test cases.

## Version 0.10.7 - 2019-06-20

### Changed

 - Update Vlocity package to 1.11.1

### Fixed

 - Patch VLocity package to avoid partial exports for datapacks with more then 10 dependencies

## Version 0.10.6 - 2019-06-14

### Fixed

 - Fix export from server command fails

## Version 0.10.5 - 2019-06-05

### NewA

 - Add support for exporting all datapacks of a particular type through datapack explorer.

### Changed

 - Expend Salesforce record Proxy

 - Change logger to process entries allowing for more flexible logging

## Version 0.10.4 - 2019-06-03

### Fixed

 - Fix datapack explorer doesn't when there is no custom deploy YAML

## Version 0.10.3 - 2019-06-03

### Fixed

 - Fix open in salesforce command to not work for datapacks with versions.

 - Fix export using only direct dependencies is treated as cancellation.

 - Fix `validate` not being called when a command was invoked through the `CommandExecutor`

 - Fix error stack not logged for exceptions

### Changed

 - Update vlocity tools to 1.10.0

 - Change code to use new `@salesforce/core` libraries instead of `Salesforce-ALM` where possible

 - Refactor select org command to use `@salesforce/core`

 - Refactor Vlocity service to provide salesforce connections from a central location

## Version 0.10.2 - 2019-05-18

### New

 - Support for Custom datapacks defined in custom options YAML file

 - Sort datapacks alphabetically in datapack explorer

### Fixed

 - Open in Salesforce opened all pages in classic 

 - Open in Salesforce would not always work properly using the frontdoor session ID; for now avoid using the frontdoor.jsp

## Version 0.10.1 - 2019-05-09

### Fixed

 - Fix bug in switch org command causing null error.

 - Prevent log to take focus for each line written; instead only focus on command start.

## Version 0.10.0 - 2019-05-01

### New

 - Build parent key command

 - Admin commands from Command Pallet

 - Better detection of datapack types

### Changed

 - Update vlocity tools to 1.9.4

 - Update all dependent packages to their latest releases available from NPM

## Version 0.8.9 - 2018-12-19

### Changed

 - Update vlocity tools to 1.7.11

 - Update all dependent packages to their latest releases available from NPM

## Version 0.8.8 - 2018-12-07

### Changed

 - Update vlocity tools to 1.7.9

 - Set dependency level when doing manual export to all, none or direct which will export related object

## Version 0.8.7 - 2018-12-03

### Changed

 - Optimize plugin packaging

## Version 0.8.6 - 2018-11-28

### Security issue

- Fixed critical security issue due malicious dependency in event-stream referenced by dependency

### Changed

- Optimize and compress output using TerserPlugin

## Version 0.8.4 - 2018-11-22

### Fixed

- Update to latest stable version of Vlocity build tools (1.7.8)

## Version 0.8.2 - 2018-11-19

### Fixed

- Auto select currently open file as argument for the to be executed command instead of throwing an error.

## Version 0.8.1 - 2018-11-12

### Fixed

- Handling of rejected APEX errors

## Version 0.8.0 - 2018-11-11

### Added

- Support for loading custom override definitions

- Option to automatically activate deployed datapacks; default is on

## Version 0.7.0 - 2018-11-9

### Added

- Datapack explorer allowing you to explore and export all datapack enabled objects available in the connect org

- Simplified setup using SFDX for authorizing new orgs and setting up the deployment tools

- New status bar org switcher making it easy to change your deployment or export target during development

### Fixed

- Deploy command did not work after running an export

- Configuration changes did not reload the extension config causing settings to only reflect after a VSCode restart

## Version 0.5.1 - 2018-11-5

### Added

- Ability to export non-existing datapacks directly from within VSCode.

- Better logging to the console; disabled verbose mode by default

### Fixed

- Do not create new instances of the Vlocity build tools for every operation, prevents excessive logging

## Version 0.4.0 - 2018-11-1 (beta)

### Added

- Resolving datapack types based on folder structure

- Child items can now be resolved back to their parent datapack

- Checks to ensure all selected files are part of a datapack

### Changed

- Do not take input focus while logging, this fixes a rather nasty behavior when editing extensions config

## Version 0.3.1 - 2018-10-29 (beta)

### Added

- Support for deploying of datapacks from within VSCode

- Preview/framework AngularJS UI for viewing datapacks 

- Improved response handling for Vlocity tools results

### Changed

- Build system now uses Webpack for generating extension js files

## Version 0.2.0 (alpha)

### Changed

- Initial release of Vlocode with support for refreshing datapacks from the context menu.

- Enabled login using SFDX

- Use official Vlocity NPM package
