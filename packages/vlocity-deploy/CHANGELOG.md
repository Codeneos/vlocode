# Change Log
## Vlocity/Salesforce Integration for VSCode

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.5.1](https://github.com/Codeneos/vlocode/compare/v2.5.0...v2.5.1) (2026-12-28)

**Note:** Version bump only for package @vlocode/vlocity-deploy

# [2.5.0](https://github.com/Codeneos/vlocode/compare/v2.4.6...v2.5.0) (2026-11-26)

### Bug Fixes

* **deploy:** report missing datapack dependencies instead of hiding them as cascade failures ([dbb811c](https://github.com/Codeneos/vlocode/commit/dbb811c368ac3ab9fdd07f5b53f6cdd28d6243b4))
* **editor:** keep open datapack source documents stable when syncing from the designer ([f4dfa5e](https://github.com/Codeneos/vlocode/commit/f4dfa5e91de5840abbe140a202771c42e5853bc4))
* **export:** make record array ordering deterministic ([04ceee1](https://github.com/Codeneos/vlocode/commit/04ceee1b3986be0a423a7d702a3c2f15447da2f5))
* **export:** preserve null Data Mapper header values ([60184ef](https://github.com/Codeneos/vlocode/commit/60184efd966fab2a54cf6cc8f4756025abea80b4))

### Features

* **export:** keep datapack files stable when saving and exporting ([c69b00b](https://github.com/Codeneos/vlocode/commit/c69b00bdddc0f39419779dea0e17b582ee2b3dde))
* **export:** share job execution between CLI and VS Code ([660e077](https://github.com/Codeneos/vlocode/commit/660e0772748df84f95601a85375101e364ba7643))

## [2.4.6](https://github.com/Codeneos/vlocode/compare/v2.4.5...v2.4.6) (2026-09-16)

### Bug Fixes

* **export:** Restore OmniStudio Build Tools output compatibility ([#477](https://github.com/Codeneos/vlocode/issues/477)) ([fdc8d20](https://github.com/Codeneos/vlocode/commit/fdc8d20d00ef579b639822e2fbcb4e9de276a0c5)), closes [#476](https://github.com/Codeneos/vlocode/issues/476)

## [2.4.5](https://github.com/Codeneos/vlocode/compare/v2.4.4...v2.4.5) (2026-09-02)

### Bug Fixes

* **vlocity-deploy:** OmniProcess datapacks with a version number did not deploy as the script did not get deactivated ([47d752b](https://github.com/Codeneos/vlocode/commit/47d752bbe667b6561657edd4eb1e69fcf803f955))

## [2.4.4](https://github.com/Codeneos/vlocode/compare/v2.4.3...v2.4.4) (2026-09-02)

### Bug Fixes

* **datapackExpander:** simplify sorting logic by using utility function ([72166d3](https://github.com/Codeneos/vlocode/commit/72166d31a5288cad98c095fb34668938f8b81b31))
* **vlocity-deploy:** restore CI validation ([ffbf74c](https://github.com/Codeneos/vlocode/commit/ffbf74ce756b14fa1134c8d04c86d90190ab4faf))
* **vlocity-deploy:** use sortFields for embedded records ([8a1e60a](https://github.com/Codeneos/vlocode/commit/8a1e60a608500c5aa691c1ab469352065a8a25b2))
* **vlocity:** update matching key fields and ignore fields in OmniStudio datapack definitions ([2f720a7](https://github.com/Codeneos/vlocode/commit/2f720a7da101940c67a7403cf51c420f9a3cf787))
* **vlocity:** update matching key fields to use OmniProcessVersionNumber ([4d3b01a](https://github.com/Codeneos/vlocode/commit/4d3b01a32346f9935477a05d36290dd6f212ac7b))

### Features

* **vlocity:** allow purging of just extra records during a deployment ([f2e20a7](https://github.com/Codeneos/vlocode/commit/f2e20a77639f9a7a03506bdd1d94ce1836f48ec5))

## [2.4.3](https://github.com/Codeneos/vlocode/compare/v2.4.2...v2.4.3) (2026-08-28)

### Bug Fixes

* **vlocity-deploy:** correct OmniStudio metadata conversion ([6aecadb](https://github.com/Codeneos/vlocode/commit/6aecadb1f4117f022c7c9377d543950f8c5f187b))
* **vlocity-deploy:** resolve OmniStudio export definitions ([754dc8e](https://github.com/Codeneos/vlocode/commit/754dc8eb9ea2ac9128b7ebbc3c03bffa391b2dee))
* **vlocity:** preserve Data Mapper metadata semantics ([de778a1](https://github.com/Codeneos/vlocode/commit/de778a18c93b9138b5571383c283df24a75f435e))

## [2.4.2](https://github.com/Codeneos/vlocode/compare/v2.4.1...v2.4.2) (2026-08-24)

### Bug Fixes

* disable inferred matching keys for deployment records and update matching key context ([bf505c8](https://github.com/Codeneos/vlocode/commit/bf505c80e5242171f8658a348fe17844bbaf30ec))
* exporter doesn't properly sort records in datapacks ([8fb972b](https://github.com/Codeneos/vlocode/commit/8fb972bcc622938952e8076bb9e311eb68e157ce))
* remove unnecessary matchingKeyFields and ignoreFields from OmniDataTransformItem ([7958f30](https://github.com/Codeneos/vlocode/commit/7958f308dd7b2b3b267a9c5750cf458b82c3ccb9))
* simplify parent item linking in OmniDataTransformationSpec ([6650613](https://github.com/Codeneos/vlocode/commit/6650613d6ca6204550c0a8e9c8046198a49301fa))

## [2.4.1](https://github.com/Codeneos/vlocode/compare/v2.4.0...v2.4.1) (2026-08-05)

### Bug Fixes

* saving datapacks back doesn't properly expand them and can duplicate new folders as the datapack is saved into a different folder all together ([7e69dc1](https://github.com/Codeneos/vlocode/commit/7e69dc1444a1effb3787e0f244c17fe873299be2))

# [2.4.0](https://github.com/Codeneos/vlocode/compare/v2.3.0...v2.4.0) (2026-08-03)

### Bug Fixes

* address datapack comparison review feedback ([897d017](https://github.com/Codeneos/vlocode/commit/897d0173e9696a64162953b93b918a9fa3029776))
* cancelling a deployment marked unprocessed records as failed or skipped ([9f3b8c9](https://github.com/Codeneos/vlocode/commit/9f3b8c909268598f9d0ce07b90bf6bf7c4a6966d))
* do not retry record errors that are deterministic ([3908ee3](https://github.com/Codeneos/vlocode/commit/3908ee36ec6081687fa04cb8c0e6354021f60015))
* embedded objects defined by relationshipName always failed with an empty filter ([7a76bbd](https://github.com/Codeneos/vlocode/commit/7a76bbdb062a8728cce1b6359ca8f66ae5784124))
* global key field detection never matched namespace-prefixed fields ([1a0b7f3](https://github.com/Codeneos/vlocode/commit/1a0b7f38414f5ad77434784cdcf282267a4cf0fb))
* matching key regression on export ([dd67a95](https://github.com/Codeneos/vlocode/commit/dd67a9513c2902cee454f9cd7d1523f01130c5c6))
* only verify datapack-set fields after deploy to avoid spurious global key updates ([df1867e](https://github.com/Codeneos/vlocode/commit/df1867ebe5a8b349ef9981dbd9504c3e38ba0ba8))
* records skipped for unresolved internal dependencies not counted as skipped ([cdbe1b3](https://github.com/Codeneos/vlocode/commit/cdbe1b3fa1f67084edc8abb05d42282c2751eaa2))
* throw on expanded datapack file name collisions instead of overwriting ([4210415](https://github.com/Codeneos/vlocode/commit/4210415b6436530fb11698a9a5b854b1dcb84fa0))

### Features

* add bulk-extracted datapack comparer ([a26f72d](https://github.com/Codeneos/vlocode/commit/a26f72d9c52bfb4d9f7755d0ae598b1f6b71ab49))
* add datapack comparison CLI reports ([ce6c47f](https://github.com/Codeneos/vlocode/commit/ce6c47f372261635e0874f3c6e4264946f077ed6))
* add embedded-aware datapack compare ([#469](https://github.com/Codeneos/vlocode/issues/469)) ([e9ae652](https://github.com/Codeneos/vlocode/commit/e9ae6523f4b35da6ef4ba52d048a3dc5a9a99d0a))
* add handling for records with missing parent references to report them as missing ([6765821](https://github.com/Codeneos/vlocode/commit/676582196776876db4080a7c544ae0f2434ecf6e))
* preserve in-sync embedded deployment records ([11bc505](https://github.com/Codeneos/vlocode/commit/11bc505dfcd0ebde503de1452ee044c9f1d84b45))

### Performance Improvements

* avoid quadratic record matching in lookupMultiple ([e7bb457](https://github.com/Codeneos/vlocode/commit/e7bb457e2df41582695c97f8e8187d80d984ec54))
* memoize circular dependency detection ([2b8c6ec](https://github.com/Codeneos/vlocode/commit/2b8c6ecbb7a66ebd8d0eda3132c3069995f6f146))

# [2.3.0](https://github.com/Codeneos/vlocode/compare/v2.2.1...v2.3.0) (2026-07-02)

### Bug Fixes

* **datapack-exporter:** ensure CurrencyIsoCode is not ignored for PricebookEntry ([4afb725](https://github.com/Codeneos/vlocode/commit/4afb725491cf5a19c241d0d996b78b67184554de))
* lookupIds drops the CancellationToken not allowing the lookup to cancel ([5d29aea](https://github.com/Codeneos/vlocode/commit/5d29aeab4b4df7f9fa2360b5df68b07bbd93a927))

### Features

* **datapack-deployment:** optimize dependency handling with indexed lookups for improved performance ([4be3e03](https://github.com/Codeneos/vlocode/commit/4be3e03a1c9c6b2356ff25f8763d8a1f2d51bcdc))
* **datapack-lookup:** optimize record matching with indexed lookups and normalized keys ([e7e5fd1](https://github.com/Codeneos/vlocode/commit/e7e5fd1a96a78f398e6c1e0efba21205d9b28cbb))
* **datapack:** add cancellation support for dependency resolution ([0d591ac](https://github.com/Codeneos/vlocode/commit/0d591ac30918cde660276f24bfd1268b98f19cd6))
* **export:** reference-aware source keys, strict matching keys ([18134b4](https://github.com/Codeneos/vlocode/commit/18134b4b2af10412562ff1e9de84667784837961))

### Performance Improvements

* **export:** batch embedded child lookups across the chunk ([8130115](https://github.com/Codeneos/vlocode/commit/8130115ec6db2e6d0d527b55b21cbd84ec904bbd))

## [2.2.1](https://github.com/Codeneos/vlocode/compare/v2.2.0...v2.2.1) (2026-06-12)

### Features

* deterministic datapack source keys on export ([#457](https://github.com/Codeneos/vlocode/issues/457)) ([ab4802d](https://github.com/Codeneos/vlocode/commit/ab4802d76524cd6007c10d1a4789fbb390970180))

# [2.2.0](https://github.com/Codeneos/vlocode/compare/v2.1.3...v2.2.0) (2026-06-09)

### Bug Fixes

* **datapackExporter:** add sync fields as UNWRITABLE_FIELDS list ([161724b](https://github.com/Codeneos/vlocode/commit/161724b079e830d3af979b8f17f441b3fe5eb911))
* **datapackRecordFactory:** handle null record types and improve field validation warnings ([8140bf6](https://github.com/Codeneos/vlocode/commit/8140bf683e18298ec08412f41569dcc9b952031e))
* **datatpackExporter:** prioritize system unique matching key fields before name field for objects that do not have a matching key specified ([2c6b35c](https://github.com/Codeneos/vlocode/commit/2c6b35ce6e0e71356010064bae600d6a17fe4bd4))
* **matchingFields:** update matching key field normalization to handle namespace placeholders ([e190ee7](https://github.com/Codeneos/vlocode/commit/e190ee7824f00d4a3a20f64d45dbbb7b05dd9467))

### Features

* modularize designer UIs to improve maintenace and fix formula has unsupported functions ([bb9e154](https://github.com/Codeneos/vlocode/commit/bb9e15437fe9e85ce4b2e55e080e972795ab0b47))

## [2.1.3](https://github.com/Codeneos/vlocode/compare/v2.1.2...v2.1.3) (2026-05-20)

### Bug Fixes

* **datapackDeployment:** fix bug in retry logic for generic record errors causing only spec errors to be retried properly but falling outside the retry budget. ([5fd8f30](https://github.com/Codeneos/vlocode/commit/5fd8f30b9b80b52526f96905502932810b25f065))
* **datapackExporter:** add ignoredObjects list to prevent processing of specific Salesforce objects such as RecordType, User and Group ([c0f98ca](https://github.com/Codeneos/vlocode/commit/c0f98cad7bbcfb990cbbd879c96339cfc7c6c89c))
* include datapack-level deploy errors in messages ([7ec7ed9](https://github.com/Codeneos/vlocode/commit/7ec7ed9897ac87d27c2d520edbe0f32bf6e3f502))
* pre-deploy spec errors causing a record to be set to failed are still attempt for a deployment ([35f7593](https://github.com/Codeneos/vlocode/commit/35f75938231f83bcf9dfcf9f0bc347ed5107dcc4))

## [2.1.2](https://github.com/Codeneos/vlocode/compare/v2.1.1...v2.1.2) (2026-05-19)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [2.1.1](https://github.com/Codeneos/vlocode/compare/v2.1.0...v2.1.1) (2026-05-19)

### Bug Fixes

* **datapackDeployer:** check for Vlocity org before setting trigger state ([b82b195](https://github.com/Codeneos/vlocode/commit/b82b195f406a74d9263d6e0bba997167081024bf))

# [2.1.0](https://github.com/Codeneos/vlocode/compare/v2.0.3...v2.1.0) (2026-05-19)

### Bug Fixes

* correct parameter order in constructor and normalize filter values ([658e58c](https://github.com/Codeneos/vlocode/commit/658e58ceda0368c33df5fd57160f5faa9498834b))
* **vlocity-deploy:** preserve per-request scope during datapack expansion ([7c71c8e](https://github.com/Codeneos/vlocode/commit/7c71c8e69543dda046e22ac07044d9c6af55df68))

### Features

* improve export performance when exporting multiple datapacks in direct export mode ([e0bb38f](https://github.com/Codeneos/vlocode/commit/e0bb38fda0e7a01a64307cfd3e6e16b9195d1bde))
* improve Migration DataRaptor to export definition conversion logic ([14baae5](https://github.com/Codeneos/vlocode/commit/14baae5b52d95972e1d970db605cdb90ceb099ba))

## [2.0.3](https://github.com/Codeneos/vlocode/compare/v2.0.2...v2.0.3) (2026-05-14)

### Bug Fixes

* DataPack explorer incorrectly showed multiple root nodes with partially overlapping types this has been fixed ([5338f47](https://github.com/Codeneos/vlocode/commit/5338f475c4e0e9d25f2d76873545bd17f00dcabb))
* honor extension of the file name when expanding ([00886dc](https://github.com/Codeneos/vlocode/commit/00886dc4f28ce16426d56d503b2a9b1f99853ed2))

## [2.0.2](https://github.com/Codeneos/vlocode/compare/v2.0.1...v2.0.2) (2026-05-13)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [2.0.1](https://github.com/Codeneos/vlocode/compare/v2.0.0...v2.0.1) (2026-05-13)

### Bug Fixes

* prevent auto-generated matching keys from being processed in field matching ([9580201](https://github.com/Codeneos/vlocode/commit/958020136e270af67d627e4a091068ac548ca241))
* prevent exporting related objects before fully resolving the local tree to avoid double exports ([44c44f1](https://github.com/Codeneos/vlocode/commit/44c44f1b2ab5447efc443758f9e3411ec17722af))

### Features

* enhance export process by implementing export queue for async handling of object exports ([33fbdb4](https://github.com/Codeneos/vlocode/commit/33fbdb4674f8c333cc11a4a3cda15b9c50065021))
* implement deferred lookup matching key expansion and enhance foreign key normalization ([5e9a57d](https://github.com/Codeneos/vlocode/commit/5e9a57dd787142568a2606d0ba65940dec4f4f63))

# [2.0.0](https://github.com/Codeneos/vlocode/compare/v1.42.0...v2.0.0) (2026-05-11)

### Bug Fixes

* correct metadata id resolution and merge-field concat ([#447](https://github.com/Codeneos/vlocode/issues/447)) ([4d10570](https://github.com/Codeneos/vlocode/commit/4d10570b63b78a52bd76e34687b79dde308d118d))
* improve cache lookup logic to handle missing records more efficiently ([10a4e51](https://github.com/Codeneos/vlocode/commit/10a4e517c90cacfa02ef5575a9e5ba6a8949be80))
* resolve 4 bugs found in recent commits ([#444](https://github.com/Codeneos/vlocode/issues/444)) ([1adf631](https://github.com/Codeneos/vlocode/commit/1adf631c43547e29ad40be8b064141259f340061))
* restore build infrastructure and eliminate duplicate builds ([#445](https://github.com/Codeneos/vlocode/issues/445)) ([34431fb](https://github.com/Codeneos/vlocode/commit/34431fbda827f02ea001db8d72e4e75195d091bf))

### Features

* enhance datapack export functionality and configuration ([ceb1a01](https://github.com/Codeneos/vlocode/commit/ceb1a01ebabd8c4ed120f2c1f8d7be8a02894d13))
* enhance datapack export functionality and improve clear method in DatapackExportDefinitionStore ([d65dbf4](https://github.com/Codeneos/vlocode/commit/d65dbf406f64a6c33d021254e72b11be8a30d4ba))
* enhance dependency injection with new constructor argument support and update export definitions schema ([adf31b3](https://github.com/Codeneos/vlocode/commit/adf31b3f4e257ea5d218303fd699def51b870135))
* enhance direct export to handle multiple expanded results and write to filesystem ([d9433af](https://github.com/Codeneos/vlocode/commit/d9433af516b4caf5130c12b7ee6455a03f329b6e))
* improve direct export functions to match standard datapack export ([110d966](https://github.com/Codeneos/vlocode/commit/110d9668c1e94fda7dd735ca94c2d98802e3ab86))
* improve export performance by optimizing async processing of exports ([dad762b](https://github.com/Codeneos/vlocode/commit/dad762bb21e2964ed8863ecc409c24f8b85e7ffc))
* initialize global scope in DatapackExportDefinitionStore and clean up export mode in DatapackDefinitionRegistry ([b761336](https://github.com/Codeneos/vlocode/commit/b7613364f7278ce30f04d3792b61f868c4dfe7d1))
* optimize export path using query cache ([8db8ef7](https://github.com/Codeneos/vlocode/commit/8db8ef7f2bf468136bb0ffe0576b8146b466ab03))
* update datapack definitions to refine matching key fields and add filters for integration procedures ([ec85b05](https://github.com/Codeneos/vlocode/commit/ec85b0505aca3f955274fcab834e88ba7ae1c838))
* update problem matcher in tasks.json and add DataMapper XML conversion test ([577c3b9](https://github.com/Codeneos/vlocode/commit/577c3b954d7ad2878be05d39c8d273b32a0b77c3))

# [1.42.0](https://github.com/Codeneos/vlocode/compare/v1.41.2...v1.42.0) (2026-05-06)

### Bug Fixes

* handle null values in datapack expansion logic ([f514d4f](https://github.com/Codeneos/vlocode/commit/f514d4f88c3d440a7bc14b06c8b6fc71050522cc))

### Features

* add new data mapper UI to edit data mappers from VS Code ([9c81874](https://github.com/Codeneos/vlocode/commit/9c81874938721d532ba45fa346278c96a543bac4))
* add tests for DatapackExporter and DatapackExpander functionality ([6eb5a4b](https://github.com/Codeneos/vlocode/commit/6eb5a4bd5db8ca80d04591b98cc6837d4c958109))
* refactor datapack export logic to support non omnistudio orgs ([5bcf434](https://github.com/Codeneos/vlocode/commit/5bcf434cb43c4eb82cbfb42b774dfade3a93cccf))
* **vlocity-deploy:** add support for legacy migration dataraptor conversion ([b98d329](https://github.com/Codeneos/vlocode/commit/b98d329fdf8cfc66cd5e11f569bddf11a18c4ff7))
* **vlocity-deploy:** support complex filters and embedded lookups in datapack exporter ([c769627](https://github.com/Codeneos/vlocode/commit/c7696277ffbc2d0a435eceac2469ba627463ea09))

## [1.41.2](https://github.com/Codeneos/vlocode/compare/v1.41.1...v1.41.2) (2026-02-26)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.41.1](https://github.com/Codeneos/vlocode/compare/v1.41.0...v1.41.1) (2026-02-26)

**Note:** Version bump only for package @vlocode/vlocity-deploy

# [1.41.0](https://github.com/Codeneos/vlocode/compare/v1.40.1-rc.0...v1.41.0) (2026-02-25)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.40.1-rc.0](https://github.com/Codeneos/vlocode/compare/v1.40.0-beta-4...v1.40.1-rc.0) (2026-02-25)

**Note:** Version bump only for package @vlocode/vlocity-deploy

# [1.40.0-rc.1](https://github.com/Codeneos/vlocode/compare/v1.40.0-beta-4...v1.40.0-rc.1) (2026-02-23)

**Note:** Version bump only for package @vlocode/vlocity-deploy

# [1.40.0-beta-4](https://github.com/Codeneos/vlocode/compare/v1.40.0-beta-3...v1.40.0-beta-4) (2025-11-10)

**Note:** Version bump only for package @vlocode/vlocity-deploy

# [1.40.0-beta-3](https://github.com/Codeneos/vlocode/compare/v1.40.0-beta-2...v1.40.0-beta-3) (2025-10-11)

### Bug Fixes

* correct mapping for IsOmniScriptEmbeddable to use IsReusable ([b7fe62d](https://github.com/Codeneos/vlocode/commit/b7fe62d8e90c5328f89462f6b126005bf45c65e1))
* handle errors in query execution and return empty results for FlexCardDefinitionAccess ([1215f3a](https://github.com/Codeneos/vlocode/commit/1215f3a563396a913f2e7637f38e62aea5cd5869))

# [1.40.0-beta-2](https://github.com/Codeneos/vlocode/compare/v1.40.0-beta-1...v1.40.0-beta-2) (2025-10-02)

**Note:** Version bump only for package @vlocode/vlocity-deploy

# [1.40.0-beta-1](https://github.com/Codeneos/vlocode/compare/v1.32.0...v1.40.0-beta-1) (2025-09-29)

### Bug Fixes

* change ILogger import to type import for better compatibility ([0ec27b7](https://github.com/Codeneos/vlocode/commit/0ec27b79727ab1d0fb8be5d28558df1a11014448))
* update spec instance retrieval to use newDeferred for improved lazy loading of deployment specs (plugins) ([be1a6b1](https://github.com/Codeneos/vlocode/commit/be1a6b10e82f581a7bbc65236864f0f41538a0c6))

### Features

* **flexcard:** make FlexCardDesigner configurable and lazy-init LWC generator resources ([b7ee5be](https://github.com/Codeneos/vlocode/commit/b7ee5beec885cd7855059ed711c6a128fa58b05e))

# [1.32.0](https://github.com/Codeneos/vlocode/compare/v1.31.10...v1.32.0) (2025-08-16)

### Bug Fixes

* atob function from window namespace is not stubbed in FlexCardDesigner ([f8267a3](https://github.com/Codeneos/vlocode/commit/f8267a3c4a1a357076cc831fcf70032ecaebcbf3))
* FlexCard compilation error when StylingConfiguration was defined as empty string ([9318034](https://github.com/Codeneos/vlocode/commit/9318034d4d73ff15149ea2da19dd5f3692d878e1))
* FlexCards public properties were not getting exposed through the Meta XML causing deployment errors for components (flexi-pages) that would try to set public properties ([aba0d26](https://github.com/Codeneos/vlocode/commit/aba0d260c87cfd430eb5b1823cf600708576900b))
* labels in MultiLanguage OmniScript are not added properly to the OmniScript definition ([83f9ea8](https://github.com/Codeneos/vlocode/commit/83f9ea81ee050fd31d229afef971e6f6812d8ae9))

## [1.31.10](https://github.com/Codeneos/vlocode/compare/v1.31.9...v1.31.10) (2025-07-28)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.31.9](https://github.com/Codeneos/vlocode/compare/v1.31.8...v1.31.9) (2025-07-24)

### Bug Fixes

* skip picklist value length check as (standard) picklist fields can store longer values ([6b4cd86](https://github.com/Codeneos/vlocode/commit/6b4cd86bf4133537a54a2ed01afd0653c499c3ba))

## [1.31.8](https://github.com/Codeneos/vlocode/compare/v1.31.7...v1.31.8) (2025-07-23)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.31.6](https://github.com/Codeneos/vlocode/compare/v1.31.5...v1.31.6) (2025-07-11)

### Features

* always set a Global key for ContentVersion's when deploying in industries context even when missing from the datapack ([7d1a134](https://github.com/Codeneos/vlocode/commit/7d1a1349253f6143b56d16116b9c31397f61f440))
* load override matching keys from `matching-keys.json` when present. Matching keys defined in this file always overrule matching keys defined in the org. ([ccd80b0](https://github.com/Codeneos/vlocode/commit/ccd80b054936f9e71202110a814794b84824dd09))
* support deployment of DocumentTemplate SFC objects and auto activate them after deployment ([c898952](https://github.com/Codeneos/vlocode/commit/c898952a5916550c563507aa70f81aa5d50e8d49))

## [1.31.5](https://github.com/Codeneos/vlocode/compare/v1.31.4...v1.31.5) (2025-07-08)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.31.4](https://github.com/Codeneos/vlocode/compare/v1.31.3...v1.31.4) (2025-07-03)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.31.3](https://github.com/Codeneos/vlocode/compare/v1.31.2...v1.31.3) (2025-06-27)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.31.2](https://github.com/Codeneos/vlocode/compare/v1.31.1...v1.31.2) (2025-06-18)

### Bug Fixes

* ensure deployment specs do not live longer then the deployment process and that each deployment re-instantiates the spec. ([0e60a07](https://github.com/Codeneos/vlocode/commit/0e60a0765beda771bc2808302e3804ea080ed9db))

### Features

* allow setting of IDs on PickLists and other text like field types ([439be52](https://github.com/Codeneos/vlocode/commit/439be52e6c3f40612876e0c1cb0815227cdf6dce))

* support deploying document clause set from Salesforce Contracts ([4a1ee0d](https://github.com/Codeneos/vlocode/commit/4a1ee0d0735ccc60eb199c580fa933e34188ec97))

## [1.31.1](https://github.com/Codeneos/vlocode/compare/v1.31.0...v1.31.1) (2025-06-17)

**Note:** Version bump only for package @vlocode/vlocity-deploy

# [1.31.0](https://github.com/Codeneos/vlocode/compare/v1.30.0...v1.31.0) (2025-06-17)

### Bug Fixes

* do not fail when external sass compiler can't be loaded, instead fallback to local compiler ([635270b](https://github.com/Codeneos/vlocode/commit/635270bfa9ac746986a06003a48f6f9e25a2a587))

### Features

* segregate sass transpilation into stand alone module allowing for better isolation of functions ([9a23972](https://github.com/Codeneos/vlocode/commit/9a239727a7f60e3c1206d56540b0430f09574c7c))

* support for loading default matching keys from `matching-keys.json` file when present ([4e06d75](https://github.com/Codeneos/vlocode/commit/4e06d7583e57f8cfed5cff6205b95884f9e2dcf4))

# [1.30.0](https://github.com/Codeneos/vlocode/compare/v1.29.5...v1.30.0) (2025-06-14)

### Features

* automatically add missing record type assignments during deployment ([627b2b2](https://github.com/Codeneos/vlocode/commit/627b2b2f95b926b6afb0b660cb03995480a4a654))

* support for specific error handling in datapack specs ([67e2423](https://github.com/Codeneos/vlocode/commit/67e2423a965b5257b454caecccab06b82ff1faa9))

## [1.29.5](https://github.com/Codeneos/vlocode/compare/v1.29.4...v1.29.5) (2025-05-26)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.29.4](https://github.com/Codeneos/vlocode/compare/v1.29.3...v1.29.4) (2025-05-26)

### Bug Fixes

* JSON files missing in NPM packages ([5f61f62](https://github.com/Codeneos/vlocode/commit/5f61f62d42e4d473f2eabfafdaced5748eb9afc6))

## [1.29.3](https://github.com/Codeneos/vlocode/compare/v1.29.2...v1.29.3) (2025-05-26)

### Bug Fixes

* revert ESM changes with ESBuild as ESBuild does not emit proper decorator data for use IoC framework ([a80f136](https://github.com/Codeneos/vlocode/commit/a80f13675e0fcb7e90bcccbfaedb089aeda07930))

## [1.29.2](https://github.com/Codeneos/vlocode/compare/v1.29.1...v1.29.2) (2025-05-26)

**Note:** Version bump only for package @vlocode/vlocity-deploy

# [1.29.0](https://github.com/Codeneos/vlocode/compare/v1.28.2...v1.29.0) (2025-05-25)

### Features

* upgrade all packages to publish in ESM format as well as CommonJS ([5c77946](https://github.com/Codeneos/vlocode/commit/5c779467497cba0940b5a6934febe7f1b631edb8))

## [1.28.2](https://github.com/Codeneos/vlocode/compare/v1.28.1...v1.28.2) (2025-05-22)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.28.1](https://github.com/Codeneos/vlocode/compare/v1.28.0...v1.28.1) (2025-05-21)

**Note:** Version bump only for package @vlocode/vlocity-deploy

# [1.28.0](https://github.com/Codeneos/vlocode/compare/v1.27.7...v1.28.0) (2025-05-21)

### Bug Fixes

* standard runtime global key fields are not checked for integrity after deploymeny ([e9ae852](https://github.com/Codeneos/vlocode/commit/e9ae85298bf02ccbec447369ab80d8834285d16b))

### Features

* add import multipack command to enhance datapack management ([e69ec9e](https://github.com/Codeneos/vlocode/commit/e69ec9e2210a885b210addf9aef6e6777a53913f))

* add new spec files for OmniProcess and OmniUiCard components ([08facfd](https://github.com/Codeneos/vlocode/commit/08facfd6ada59e1776754de52e260f2046a03762))

* add support for DataMapper deployment and update specs for OmniStudio components ([2113651](https://github.com/Codeneos/vlocode/commit/21136517c247d54c78efe9c540891a5aa5b6dc76))

* add support for DataRaptor to standard runtime conversion ([8500435](https://github.com/Codeneos/vlocode/commit/8500435f4f662a69c53e88c011d8a8b0777e5f9e))

* add supprto for activating OmniStudio OmniScripts ([b919563](https://github.com/Codeneos/vlocode/commit/b9195630eb24d4becfc13005594cb41bc4b70111))

* automaticly generate standard and managed package LWC components during FlexCard deployment ([c495a4b](https://github.com/Codeneos/vlocode/commit/c495a4b85b5627a0727e0aa8a47a3c00a97dfca3))

* enhance datapack deployment with error reporting on datapack loading errors which were previously not reported when continueOnError was set to true ([1aa6136](https://github.com/Codeneos/vlocode/commit/1aa61367ed7bc1f9fab3de19a354ca1495c1b5f6))

* enhance OmniStudio conversion with VlocityCard support ([fa2b4e8](https://github.com/Codeneos/vlocode/commit/fa2b4e802e6c07adf8efe698d80eb6e9da5086e1))

* generate and compile and deploy LWC component when activating a flex card ([7e79a83](https://github.com/Codeneos/vlocode/commit/7e79a83eeb0e4d22d1e3e841222d95bfea9d3746))

* improve mapping for standard OmniStudio runtime components ([69d68a0](https://github.com/Codeneos/vlocode/commit/69d68a0eb681de104f6015e0aec7c2e7c4c5aa86))

* optimize datapack loading by caching the file directory during the loading process ([f84e3b2](https://github.com/Codeneos/vlocode/commit/f84e3b2c528e4bd0d15cb5173e490c72387dd460))

* support for FlexCard activation from VSCode incl. LWC component generation ([fb61d6d](https://github.com/Codeneos/vlocode/commit/fb61d6ddcae675cab1407f38f806dd12b89e6e35))

* support generation of LWCs from OmniStudio Datapacks without deploying ([fa4c421](https://github.com/Codeneos/vlocode/commit/fa4c421d1c95592c6a590ec8ad73a0257bf4d277))

## [1.27.7](https://github.com/Codeneos/vlocode/compare/v1.27.6...v1.27.7) (2025-01-28)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.27.6](https://github.com/Codeneos/vlocode/compare/v1.27.5...v1.27.6) (2025-01-28)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.27.5](https://github.com/Codeneos/vlocode/compare/v1.27.4...v1.27.5) (2024-09-02)

### Bug Fixes

* datapack records with indentical lookup values get incorrectly marked as duplicates ([ef1a01b](https://github.com/Codeneos/vlocode/commit/ef1a01b3bea9db79883d655c3fd621e2444bdcfb))

* errors do not get stored when using just updateStatus to fail a record deployment ([2e497b1](https://github.com/Codeneos/vlocode/commit/2e497b15cf90be51691710fd401ab04965877cf4))

* record activation for matrices and calculation procedures ([dc5fe73](https://github.com/Codeneos/vlocode/commit/dc5fe735fee6474238f4e7c4e12a7df70a249399))

* specs do not use local container causing spec errors ([733c02f](https://github.com/Codeneos/vlocode/commit/733c02ffa0e3b04fb25a992e49ba2666938f0627))

## [1.27.4](https://github.com/Codeneos/vlocode/compare/v1.27.3...v1.27.4) (2024-08-28)

### Bug Fixes

* update datapackExpander.ts to normalize file names the same way as tools library does ([2b251f9](https://github.com/Codeneos/vlocode/commit/2b251f9eeee935cb0f22c0df1ee66f2ae059083c))

## [1.27.3](https://github.com/Codeneos/vlocode/compare/v1.27.2...v1.27.3) (2024-08-22)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.27.2](https://github.com/Codeneos/vlocode/compare/v1.27.1...v1.27.2) (2024-08-22)

**Note:** Version bump only for package @vlocode/vlocity-deploy

# [1.27.0](https://github.com/Codeneos/vlocode/compare/v1.26.2...v1.27.0) (2024-08-21)

### Bug Fixes

* datapack expander file and folder formats ([38e843f](https://github.com/Codeneos/vlocode/commit/38e843ff11a9585e6ca4d3b9974b007ad3ff62a5))

* datapack filenames should not contain path seperators ([ec7b6d2](https://github.com/Codeneos/vlocode/commit/ec7b6d25e2f47bbd961ff62e7bbb747ee1e32b9f))

* expanded datapacks inner file references are missing prefix ([ca9c483](https://github.com/Codeneos/vlocode/commit/ca9c4835957ca883db462c6d9dfa7708b221774b))

### Features

* support setting export query for vlocode CLI export command ([b15cc93](https://github.com/Codeneos/vlocode/commit/b15cc938678c1b131d0a1da1568bc63786c51757))

## [1.26.2](https://github.com/Codeneos/vlocode/compare/v1.26.1...v1.26.2) (2024-08-15)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.26.1](https://github.com/Codeneos/vlocode/compare/v1.26.0...v1.26.1) (2024-08-14)

**Note:** Version bump only for package @vlocode/vlocity-deploy

# [1.26.0](https://github.com/Codeneos/vlocode/compare/v1.25.0...v1.26.0) (2024-08-13)

### Features

* add folder and file expansion support ([a908273](https://github.com/Codeneos/vlocode/commit/a908273dd0b9b0166a4afb9a9284511ef4a7f23a))

* distribute JSON schema for DatapackExportDefinition object ([55e1d50](https://github.com/Codeneos/vlocode/commit/55e1d500da73b92cf98d3e932d1a3ea234f9bbc6))

# [1.25.0](https://github.com/Codeneos/vlocode/compare/v1.24.11...v1.25.0) (2024-08-07)

### Bug Fixes

* string eval functions do not work properly due to compiler changes ([cc5ade8](https://github.com/Codeneos/vlocode/commit/cc5ade8de8e79b6c77580246015c0a7b7bd84a57))

### Features

* fail records with circular dependencies before deployment starts ([f7c1580](https://github.com/Codeneos/vlocode/commit/f7c15807fb45afb9453005b2c6742b313f02f600))

* support datapack export based on configuration definitions in a YAML definitions file ([c2edd7c](https://github.com/Codeneos/vlocode/commit/c2edd7c7537a3d28312befa7ac5d7269140b5276))

## [1.24.11](https://github.com/Codeneos/vlocode/compare/v1.24.10...v1.24.11) (2024-06-27)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.24.10](https://github.com/Codeneos/vlocode/compare/v1.24.9...v1.24.10) (2024-06-24)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.24.9](https://github.com/Codeneos/vlocode/compare/v1.24.8...v1.24.9) (2024-06-24)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.24.8](https://github.com/Codeneos/vlocode/compare/v1.24.7...v1.24.8) (2024-06-24)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.24.7](https://github.com/Codeneos/vlocode/compare/v1.24.6...v1.24.7) (2024-06-21)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.24.6](https://github.com/Codeneos/vlocode/compare/v1.24.5...v1.24.6) (2024-06-12)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.24.5](https://github.com/Codeneos/vlocode/compare/v1.24.4...v1.24.5) (2024-06-12)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.24.4](https://github.com/Codeneos/vlocode/compare/v1.24.3...v1.24.4) (2024-05-27)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.24.3](https://github.com/Codeneos/vlocode/compare/v1.24.2...v1.24.3) (2024-05-27)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [1.24.2](https://github.com/Codeneos/vlocode/compare/v1.24.1...v1.24.2) (2024-05-27)

**Note:** Version bump only for package @vlocode/vlocity-deploy

# [1.24.0](https://github.com/Codeneos/vlocode/compare/v1.23.0...v1.24.0) (2024-05-09)

### Bug Fixes

* build error in CLI ([4c3f481](https://github.com/Codeneos/vlocode/commit/4c3f481653d60ca309413853bb2927ed93b5d547))

### Features

* improve support for datapack deployment in strict mode with circular datapack references ([fce234d](https://github.com/Codeneos/vlocode/commit/fce234d4da2ca3bc7880c83d2e30110348b4bc2b))

# [1.23.0](https://github.com/Codeneos/vlocode/compare/v1.22.2...v1.23.0) (2024-04-29)

### Bug Fixes

* batch service does not correctly include properties to report batch status ([e331d01](https://github.com/Codeneos/vlocode/commit/e331d014b2fac1318dd45d15e925cfa014710532))

### Features

* suppress cascade failure reporting during deployment ([6fe07d2](https://github.com/Codeneos/vlocode/commit/6fe07d25e4749917c59458d2f0a7c5794ef62eec))

## [1.22.2](https://github.com/Codeneos/vlocode/compare/v1.22.1...v1.22.2) (2024-04-11)

### Bug Fixes

* document templates are not shared with all users after deployment ([0ad9f86](https://github.com/Codeneos/vlocode/commit/0ad9f86b09e7ec1e8eb92b4c89cd3d2c431b15b0))

# [1.22.0](https://github.com/Codeneos/vlocode/compare/v0.21.7...v1.22.0) (2024-03-27)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.21.7](https://github.com/Codeneos/vlocode/compare/v0.21.6...v0.21.7) (2024-03-12)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.21.6](https://github.com/Codeneos/vlocode/compare/v0.21.5...v0.21.6) (2024-02-15)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.21.5](https://github.com/Codeneos/vlocode/compare/v0.21.4...v0.21.5) (2024-01-25)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.21.3](https://github.com/Codeneos/vlocode/compare/v0.21.2...v0.21.3) (2024-01-23)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.21.2](https://github.com/Codeneos/vlocode/compare/v0.21.1...v0.21.2) (2024-01-22)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.21.1](https://github.com/Codeneos/vlocode/compare/v0.21.0...v0.21.1) (2024-01-08)

**Note:** Version bump only for package @vlocode/vlocity-deploy

# [0.21.0](https://github.com/Codeneos/vlocode/compare/v0.20.12...v0.21.0) (2023-12-22)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.20.12](https://github.com/Codeneos/vlocode/compare/v0.20.11...v0.20.12) (2023-12-15)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.20.11](https://github.com/Codeneos/vlocode/compare/v0.20.10...v0.20.11) (2023-12-14)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.20.10](https://github.com/Codeneos/vlocode/compare/v0.20.9...v0.20.10) (2023-12-03)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.20.8](https://github.com/Codeneos/vlocode/compare/v0.20.7...v0.20.8) (2023-10-18)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.20.7](https://github.com/Codeneos/vlocode/compare/v0.20.6...v0.20.7) (2023-09-29)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.20.6](https://github.com/Codeneos/vlocode/compare/v0.20.5...v0.20.6) (2023-09-25)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.20.5](https://github.com/Codeneos/vlocode/compare/v0.20.4...v0.20.5) (2023-09-06)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.20.3](https://github.com/Codeneos/vlocode/compare/v0.20.2...v0.20.3) (2023-08-24)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.20.2](https://github.com/Codeneos/vlocode/compare/v0.20.1...v0.20.2) (2023-08-23)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.20.1](https://github.com/Codeneos/vlocode/compare/v0.20.1-next.0...v0.20.1) (2023-08-23)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.20.1-next.0](https://github.com/Codeneos/vlocode/compare/v0.20.0-alpha.1...v0.20.1-next.0) (2023-08-20)

### Bug Fixes

* when a record groups only has skipped records it is incorrectly reported as failed ([dba71f4](https://github.com/Codeneos/vlocode/commit/dba71f4421c4fd2c5b7cc15bb19afa13e37cbfbb))

### Features

* improve build system and reduce load time of extension on startup by 40% ([692de00](https://github.com/Codeneos/vlocode/commit/692de003c677516ed13064fb4d7011be2f090225))

# [0.20.0-alpha.1](https://github.com/Codeneos/vlocode/compare/v0.20.0-alpha.0...v0.20.0-alpha.1) (2023-08-14)

**Note:** Version bump only for package @vlocode/vlocity-deploy

# [0.20.0-alpha.0](https://github.com/Codeneos/vlocode/compare/v0.19.21...v0.20.0-alpha.0) (2023-08-12)

### Features

* report progress when deploying datapacks in direct deploy mode for datapacks ([3890ec1](https://github.com/Codeneos/vlocode/commit/3890ec19d2514820502efc013fb4fc45f8d8b5bc))

* support new metadata types for deployment ([f5a7139](https://github.com/Codeneos/vlocode/commit/f5a7139b30e4bd43d2d2423150c41eb6ed38429e))

## [0.19.21](https://github.com/Codeneos/vlocode/compare/v0.19.20...v0.19.21) (2023-08-02)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.19.20](https://github.com/Codeneos/vlocode/compare/v0.19.19...v0.19.20) (2023-08-01)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.19.19](https://github.com/Codeneos/vlocode/compare/v0.19.18...v0.19.19) (2023-07-30)

### Features

* report invalid matching key configuration and fail deployment when trying to update the same record twice in the same batch ([c0c0031](https://github.com/Codeneos/vlocode/commit/c0c00316ed56312a4d9b5fda57256ec5fa620391))

## [0.19.18](https://github.com/Codeneos/vlocode/compare/v0.19.17...v0.19.18) (2023-07-27)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.19.17](https://github.com/Codeneos/vlocode/compare/v0.19.16...v0.19.17) (2023-07-26)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.19.16](https://github.com/Codeneos/vlocode/compare/v0.19.15...v0.19.16) (2023-07-25)

### Features

* check script element validity to avoid activation of fault scripts ([692583a](https://github.com/Codeneos/vlocode/commit/692583af5cf40d2c121480b87dc0066e09318f85))

* support LWC geneation ([5f0107e](https://github.com/Codeneos/vlocode/commit/5f0107e6fe4e002809ee3b43245fff5ce7f8e6fe))

* update to typescript to version 5 and update required dependencies to match ([ccbda5c](https://github.com/Codeneos/vlocode/commit/ccbda5c228850fc91e7c605de30c202178ef55da))

* upgrade XML functions to use FXPv4 ([63c0ba9](https://github.com/Codeneos/vlocode/commit/63c0ba91989e7a87fbad5b64ee40c6672260509d))

## [0.19.15](https://github.com/Codeneos/vlocode/compare/v0.19.14...v0.19.15) (2023-07-12)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.19.14](https://github.com/Codeneos/vlocode/compare/v0.19.13...v0.19.14) (2023-07-10)

### Bug Fixes

* deployment fails to deploy child item overrides since v0.19.11 ([0125289](https://github.com/Codeneos/vlocode/commit/0125289b9faf9c1134f7df3aa1ea31cb39896fe9))

### Features

* **breaking:** rename `strictDependencies` to `strictOrder` to better explain what the option does ([1de5352](https://github.com/Codeneos/vlocode/commit/1de5352d195d7f6c513d9cc4302ff5660af22e17))

* do not deploy records for which a dependency did not deploy unless `allowUnresolvedDependencies` is set ([1f52fae](https://github.com/Codeneos/vlocode/commit/1f52fae9424fa258a8028557ee78fa1f358ac855))

* improve reporting when using direct deploy mode from VSCode ([5f40128](https://github.com/Codeneos/vlocode/commit/5f40128180729898bfa12289d167630939fee7d7))

## [0.19.13](https://github.com/Codeneos/vlocode/compare/v0.19.12...v0.19.13) (2023-07-05)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.19.12](https://github.com/Codeneos/vlocode/compare/v0.19.10...v0.19.12) (2023-07-04)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.19.11](https://github.com/Codeneos/vlocode/compare/v0.19.10...v0.19.11) (2023-06-27)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.19.10](https://github.com/Codeneos/vlocode/compare/v0.19.9...v0.19.10) (2023-06-21)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.19.9](https://github.com/Codeneos/vlocode/compare/v0.19.8...v0.19.9) (2023-06-21)

### Bug Fixes

* datapackLookupService does not allow namespace-less lookup fields ([eed26c4](https://github.com/Codeneos/vlocode/commit/eed26c4c26513208f42ed8223734e5ce2dc979d9))

* when deploying a Product2 datapack for the first time a duplicate Root PCI record is created when running with triggers enabled ([3461618](https://github.com/Codeneos/vlocode/commit/346161840c89e9baa10369b511d22a1a6c47c3fe))

## [0.19.8](https://github.com/Codeneos/vlocode/compare/v0.19.7...v0.19.8) (2023-05-08)

### Bug Fixes

* do not invoke controller picklist command when optionSource is not a valid controller method ([a8c5ac4](https://github.com/Codeneos/vlocode/commit/a8c5ac45be7d6f06110503916428a7b175519ef5))

## [0.19.7](https://github.com/Codeneos/vlocode/compare/v0.19.6...v0.19.7) (2023-04-25)

### Bug Fixes

* seed values of embedded scripts are not included in parent script ([cb09cf9](https://github.com/Codeneos/vlocode/commit/cb09cf9f305fcfb79a8e4de44da703a7b6206879))

## [0.19.6](https://github.com/Codeneos/vlocode/compare/v0.19.5...v0.19.6) (2023-04-24)

### Bug Fixes

* type ahead blocks are not working when activated with Vlocode ([f775f6d](https://github.com/Codeneos/vlocode/commit/f775f6da727e8588087e10e9b3be3edafecbbf41))

## [0.19.5](https://github.com/Codeneos/vlocode/compare/v0.19.4...v0.19.5) (2023-04-18)

### Bug Fixes

* reduce order warnings for script elements ([09085ad](https://github.com/Codeneos/vlocode/commit/09085adfe8e45abafb74d74071a6533ce6a48459))

## [0.19.4](https://github.com/Codeneos/vlocode/compare/v0.19.3...v0.19.4) (2023-04-18)

### Bug Fixes

* datapack deployment does not delete not updatable child records (i.e; matrix rows) ([15b5776](https://github.com/Codeneos/vlocode/commit/15b5776a40963668e6d5f93b5829bddf46356f36))

## [0.19.3](https://github.com/Codeneos/vlocode/compare/v0.19.2...v0.19.3) (2023-04-17)

### Bug Fixes

* binary data (docx etc) not properly exposed in proxy ([e7afe72](https://github.com/Codeneos/vlocode/commit/e7afe72172899ed006e60d8679ee2554287cd600))

* do not use query cache during deployment to avoid issues caused by a stale cache ([cbb45fa](https://github.com/Codeneos/vlocode/commit/cbb45fa59a13f48dd4bfae2bcdb77ed3636484e7))

* script builder does not properly generate options for picklists with custom source ([3e2aeb2](https://github.com/Codeneos/vlocode/commit/3e2aeb22ea4e513fc745da149f3dad839b3f5d34))

* versionable datapacks are not sorted by version when using export command ([757783d](https://github.com/Codeneos/vlocode/commit/757783d9a8ab9aea3a64672c6aee5e2ab2436c23))

## [0.19.2](https://github.com/Codeneos/vlocode/compare/v0.19.1...v0.19.2) (2023-04-04)

### Bug Fixes

* datapack type for integration procedures is set to OmniScript ([9c32b75](https://github.com/Codeneos/vlocode/commit/9c32b757dca4a6ee3a0c960100f7925265ac2a11))

## [0.19.1](https://github.com/Codeneos/vlocode/compare/v0.18.18...v0.19.1) (2023-04-03)

### Bug Fixes

* activate integration procedures using remote APEX ([3f79191](https://github.com/Codeneos/vlocode/commit/3f79191d7b6ae2b48b4b5f6eb29fdbd4c1d25e37))

* additional validation on OmniScript templates to avoid linking templates that are not strings ([0d66200](https://github.com/Codeneos/vlocode/commit/0d66200594de340065334a67aae3cd95e8590d07))

* before and after deploy specs do no respect record filter ([299eb4c](https://github.com/Codeneos/vlocode/commit/299eb4c5ea5450bd04914167da6e0b28dd621611))

* datapack deployment tries to delete matching key records that can be updated in exceptional cases ([43b1ce4](https://github.com/Codeneos/vlocode/commit/43b1ce43c94b5646b2e3840ef53d0af8f2476332))

* datapackLookupService does not update the namespace of the filter when comparing field values causing a bugcheck ([826205f](https://github.com/Codeneos/vlocode/commit/826205f277757fbb1f48ac719a3a17bc2cdc8bfb))

* definition builder for OmniScripts concatenates templates in a different order then APEX activation. ([5abf833](https://github.com/Codeneos/vlocode/commit/5abf833fae1e1568837b1f594b32921fe36a7c19))

* deployed OmniScript using local activation does not get updated to activated after deploying the definition and LWC ([4051b81](https://github.com/Codeneos/vlocode/commit/4051b819c869df22fc47d98116481c69e0b37cbf))

* display warning for omniscript datapacks without elements instead of an error ([62f2398](https://github.com/Codeneos/vlocode/commit/62f2398aa2730fe0c838adee29aab12db87aa605))

* do not dump old and new script definitions during activation ([81f9a17](https://github.com/Codeneos/vlocode/commit/81f9a17b83b14753635a7b96bbb062ee78991cfe))

* drop `uuid` package in favor of browser and node native `randomUUID` from `node:ctypto` ([78e954c](https://github.com/Codeneos/vlocode/commit/78e954c8cac5773962f76ea42827ab0475231ad9))

* ensure that script activation does not delete the old definitions before ensuring the new version can be activated (only when activating a new version) ([0e6631a](https://github.com/Codeneos/vlocode/commit/0e6631ad5bddf7f062185fca8f38e46040f7e920))

* exclude datapacks that are not loaded properly due to spec-function errors from the deployment and properly log and attach spec function errors to the respective datapack that causes them ([c4c7fb1](https://github.com/Codeneos/vlocode/commit/c4c7fb10cdfe3129c8ab31543e3925fa0fc053bf))

* fix several script generation errors ([eff0ef0](https://github.com/Codeneos/vlocode/commit/eff0ef01e4fc72ff2917f5250e9b879ee8f437ca))

* incorrectly mapping version to sub type  for script definition generation ([e6ff15a](https://github.com/Codeneos/vlocode/commit/e6ff15acc7ae0a6797a2ee0f3a913276e8429376))

* IPs with single elements crashed updateElementOrder due to that expecting elements to always be an array ([ae66a4a](https://github.com/Codeneos/vlocode/commit/ae66a4a332ac250b0769581b4121cbb3fccb1403))

* lookup service does not report script name/id in lookup error ([8021d97](https://github.com/Codeneos/vlocode/commit/8021d97094b3d3f89c22f19928f5dc552345882f))

* LWC compiler throws error when the tooling record is not updated as Salesforce returns a 204 status code with no body ([64e4eaf](https://github.com/Codeneos/vlocode/commit/64e4eaf319321a39317ca81bf669428827224ade))

* LWC enabled scripts with embedded scripts did not render elements inside of blocks ([d0c9b9c](https://github.com/Codeneos/vlocode/commit/d0c9b9c18e41650771579370adb0842a8b052ce9))

* only run tests for test and spec files in __tests__ folder ([65fb3a9](https://github.com/Codeneos/vlocode/commit/65fb3a975cc291fbb37b4dc04eea9afe97605924))

* only update order and level when not set in the datapack. ([a26f6e3](https://github.com/Codeneos/vlocode/commit/a26f6e3151cbb4409e8afe089c2d4185957b85f5))

* re-ordering of elements should start counting at 1 for element order instead of 0 ([1bdc38c](https://github.com/Codeneos/vlocode/commit/1bdc38c05474571a2991394e6dec6be934da04fa))

* rename sass folder to scss to avoid conflicts with sass nodejs module ([41dd5cf](https://github.com/Codeneos/vlocode/commit/41dd5cf26856ceeeaac2f1bc4d80ba6b0f6c8e0b))

* script gen crashed on invalid picklist configuration for a choice element ([89ec371](https://github.com/Codeneos/vlocode/commit/89ec3715e3337b9c2707ccb07333aa2aa050eade))

* UI layouts are incorrectly linked to UI templates ([7b949fc](https://github.com/Codeneos/vlocode/commit/7b949fc47d4d065185acba18ce36ca577352a691))

* update order and level of OmniScript elements before deployment (issue [#396](https://github.com/Codeneos/vlocode/issues/396)) ([c9c08f1](https://github.com/Codeneos/vlocode/commit/c9c08f1774fec7cda1c157fbf03c8e9e5fba8768))

* when building multiple definitions they re-use the same objects instead of deepCloning them ([24fe045](https://github.com/Codeneos/vlocode/commit/24fe0451221818b321be92ff779a453dcdbd6188))

### Features

* add support for reactivating dependent scripts ([2a8a42c](https://github.com/Codeneos/vlocode/commit/2a8a42c6725ca83905462e0c0038dc4ed7ee6b42))

* always regenerate the LWC id when building the script definitions ([2f57fc0](https://github.com/Codeneos/vlocode/commit/2f57fc06231be1969b2237150831f83e51b71e89))

* change getErrorMessage signature to accept options and allow default options to be set easily ([f1e8d46](https://github.com/Codeneos/vlocode/commit/f1e8d46132403672c3b3c87ed0bb39106a2c34bf))

* local OmniScript activation now updates the isActive flag to `true` and deactivates the old active version of the same script ([08092e4](https://github.com/Codeneos/vlocode/commit/08092e4f1f51927414a2810590c3a091b17559da))

* open LWC OmniScripts in LWC editor and classic in Angular designer ([e016d3f](https://github.com/Codeneos/vlocode/commit/e016d3f45ad1ec7ef218ce37d52bc879961c2f8e))

* report stack trace for datapack loading errors during datapack deployment while debugging ([b282180](https://github.com/Codeneos/vlocode/commit/b282180dd286116ba5bf7f55f96f8c46459218c5))

* support correctly parsing datapacks that are not in a parent folder ([ae261c2](https://github.com/Codeneos/vlocode/commit/ae261c2727d5fcc40afc78b471929a7162408d1f))

* support local OmniScript definition generation instead of using remote APEX. This speeds up OmniScript activation and avoids govern limit issue when activating large scripts. ([5bbd304](https://github.com/Codeneos/vlocode/commit/5bbd30462101d0918de34dfed7badee88d5e2dd9))

* support more datapack types in datapack explorer ([3a19411](https://github.com/Codeneos/vlocode/commit/3a1941197250a8b747cb1ae8774511ec4c4d22a9))

* support more lookup configurations for OmniScripts ([6ea32b4](https://github.com/Codeneos/vlocode/commit/6ea32b4528f9302b91765b9bba7beb5d6d679501))

* support unlimited re-usable OmniScript embedding; allows more then 1 level deep embedding of scripts ([bb23f67](https://github.com/Codeneos/vlocode/commit/bb23f677ee8e74a0ae43a067e17ed1f0b1d21bdb))

* switch from sass.js to sass-dart for scss compilation; sass.js is not unmaintained and not being updated anymore ([807e45c](https://github.com/Codeneos/vlocode/commit/807e45c593061b509309db849f66dc7188e7238a))

## [0.18.18](https://github.com/Codeneos/vlocode/compare/v0.18.17...v0.18.18) (2023-03-01)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.18.17](https://github.com/Codeneos/vlocode/compare/v0.18.16...v0.18.17) (2023-02-23)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.18.16](https://github.com/Codeneos/vlocode/compare/v0.18.15...v0.18.16) (2023-02-20)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.18.15](https://github.com/Codeneos/vlocode/compare/v0.18.14...v0.18.15) (2023-02-20)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.18.14](https://github.com/Codeneos/vlocode/compare/v0.18.13...v0.18.14) (2023-02-14)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.18.13](https://github.com/Codeneos/vlocode/compare/v0.18.12...v0.18.13) (2023-02-14)

### Features

* implement support bulk API 2.0 ([cd0c346](https://github.com/Codeneos/vlocode/commit/cd0c3461c4915397c2fef18aed57e84c3113a8c9))

## [0.18.12](https://github.com/Codeneos/vlocode/compare/v0.18.11...v0.18.12) (2023-01-27)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.18.11](https://github.com/Codeneos/vlocode/compare/v0.18.9...v0.18.11) (2023-01-26)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.18.10](https://github.com/Codeneos/vlocode/compare/v0.18.9...v0.18.10) (2023-01-25)

**Note:** Version bump only for package @vlocode/vlocity-deploy

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.18.8](https://github.com/Codeneos/vlocode/compare/v0.18.7...v0.18.8) (2023-01-25)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.18.7](https://github.com/Codeneos/vlocode/compare/v0.18.6...v0.18.7) (2023-01-24)

### Bug Fixes

* "spec function failed to execute" error on action activation ([84617cf](https://github.com/Codeneos/vlocode/commit/84617cf5070caa0b1581ce41525adb018433e6e7))

### Features

* ensure correct deployment order for Vlocity cards ([7758438](https://github.com/Codeneos/vlocode/commit/77584386c74375fa870bfa83a4f2acb43937a04c))

* ensure layouts are only activated after templates and cards are deployed and activated ([96ab0ce](https://github.com/Codeneos/vlocode/commit/96ab0cedd60098031d57742ec184b756cdb21f46))

## [0.18.6](https://github.com/Codeneos/vlocode/compare/v0.18.5...v0.18.6) (2022-12-12)

### Features

* support deployment of field map config with custom spec file ([44d6368](https://github.com/Codeneos/vlocode/commit/44d636845435859bbcc2fecfdd0d77650e3a81e3))

## [0.18.5](https://github.com/Codeneos/vlocode/compare/v0.18.4...v0.18.5) (2022-11-23)

### Bug Fixes

* wrong date-time format ([669cf27](https://github.com/Codeneos/vlocode/commit/669cf27340da39d2258feb76e47d98253ca264c8))

## [0.18.4](https://github.com/Codeneos/vlocode/compare/v0.18.3...v0.18.4) (2022-11-23)

### Bug Fixes

* crypto module not imported ([370dde6](https://github.com/Codeneos/vlocode/commit/370dde6e90aadcd7c12e6ac5574db1c5fa804494))

* lookup service returns incorrectly matched records in edge case (to strings ending with `-1` are considered equal due to quirks in the js-Date class) ([23fc498](https://github.com/Codeneos/vlocode/commit/23fc498cf9ee3c8ee49ed82d0472aa6df1c40130))

* only a single spec function executes for mixed deployments causing templates, scripts and other components from not being activated ([3a7f8af](https://github.com/Codeneos/vlocode/commit/3a7f8afb7b3626f6cd1bd35a6175784d86cb8c40))

* references returned as boolean values in record factory ([8ac959e](https://github.com/Codeneos/vlocode/commit/8ac959ea9e89d782c377bb83bc163b3c4a93f74c))

* using old moment date formats with luxon ([4f99eb3](https://github.com/Codeneos/vlocode/commit/4f99eb3984fddca44b221b281c72e28312647582))

### Features

* improve resolution speed by not comparing all fields of an object but exit once a single field mismatches in lookup service ([ceb32ac](https://github.com/Codeneos/vlocode/commit/ceb32aca0fbb7e90b5990a7d1df049f90a71e0c4))

## [0.18.3](https://github.com/Codeneos/vlocode/compare/v0.18.2...v0.18.3) (2022-11-22)

### Features

* add support for purging object field maps before new-ones are deployed ([48f327c](https://github.com/Codeneos/vlocode/commit/48f327c08b846219e3cc79459404cf9b1c0facba))

## [0.18.2](https://github.com/Codeneos/vlocode/compare/v0.18.1...v0.18.2) (2022-11-22)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.18.1](https://github.com/Codeneos/vlocode/compare/v0.18.0...v0.18.1) (2022-11-21)

**Note:** Version bump only for package @vlocode/vlocity-deploy

# [0.18.0](https://github.com/Codeneos/vlocode/compare/v0.17.12...v0.18.0) (2022-11-21)

### Bug Fixes

* add more unit tests for filterApplicableRecords and evalFilter ([f1d71cb](https://github.com/Codeneos/vlocode/commit/f1d71cb187ee6c3bd2027bcbc3376c56e854744b))

* container injection for vlocode standalone does not always use internal container ([a5e1ce7](https://github.com/Codeneos/vlocode/commit/a5e1ce7f9242b22cd254034316243c6e584b7cfd))

* content versions create new content documents during deployment instead of attaching to the existing content document as new version ([f7bc2b8](https://github.com/Codeneos/vlocode/commit/f7bc2b81ea9f901e41480eded09a563fbfa47323))

* datapackDeploy register queryservice from root container into child container without a valid namespace provider ([f4d11f9](https://github.com/Codeneos/vlocode/commit/f4d11f9b1b5335a6006d5e3bb1486c2f5928077d))

* deployment specs are not re-used but recreated for every spec call causing local state of specs to be lost as well as reducing performance ([866a443](https://github.com/Codeneos/vlocode/commit/866a44337512950c0bb4cba37570fa2abece5e23))

* LWC compiler doesn't work on vlocity Winter '23 release ([d9618d1](https://github.com/Codeneos/vlocode/commit/d9618d1e30db9f68807e81b2a2d41a3fd40efd1e))

* omniscript activator references vlocity_cmt namespace instead of the namespace placeholder ([b99e32e](https://github.com/Codeneos/vlocode/commit/b99e32e03947533323a20e29fc74de154d9dc3f1))

* OmniScript spec doesn't always execute ([97b42c2](https://github.com/Codeneos/vlocode/commit/97b42c2a9ea856be8130cde76618e273fc464997))

* override definitions are not correctly updated causing them to break ([b10e7f0](https://github.com/Codeneos/vlocode/commit/b10e7f0c428efe8ab2f9d5cd62834b4914e7667a))

* update all spec filters to filter on RecordType instead of on Datapack Type; Datapack type is not always reliable and depends on headers being placed in correct folders. As vlocode doesn't require datapacks to be placed in the correct folder structure having specs only trigger on datapack type is unreliable. ([6bf1a04](https://github.com/Codeneos/vlocode/commit/6bf1a0488f1f9f25a6ace6db032c32befea56dde))

* use record defined lookup keys instead of general matching keys to allow specs to modify lookupk keys on a per record level ([8370707](https://github.com/Codeneos/vlocode/commit/8370707d0cabb9aa128b8e798797b2f9ab51ee55))

* validate datapack dependency/reference integrity ([ff98a55](https://github.com/Codeneos/vlocode/commit/ff98a553404f2e066e2929e38b853cd5db9afdc0))

* vlocode crashes on start-up when packed with webpack ([bcd177f](https://github.com/Codeneos/vlocode/commit/bcd177f930b28c300370f97c0e8c53b99cc058f3))

### Features

* automatically create ContentDocumentLinks post deployment to make document templates available post-deployment without manual actions ([0c7e23c](https://github.com/Codeneos/vlocode/commit/0c7e23cc73c9396452c05827d361c29585b79b0f))

* await batch classes executed by Vlocity Admin commands and report their progress in vscode ([16453df](https://github.com/Codeneos/vlocode/commit/16453df7eaee34805e63c51a2f101daf2f0296da))

* cache Vlocity namespace prefix by org ([3978bff](https://github.com/Codeneos/vlocode/commit/3978bff73727ff90a03c6422603e46db317aa643))

* combine layout and card deployment actions ([b565f6c](https://github.com/Codeneos/vlocode/commit/b565f6c67df47c5d6807b8392d691afabc578dce))

* do not update ContentVersion when the version data is unchanged ([e998a86](https://github.com/Codeneos/vlocode/commit/e998a8648c097bc87e5c71366a1e78a65788be88))

* do not use sfdx connection and upgrade to @salesforce/core@3 ([be6add4](https://github.com/Codeneos/vlocode/commit/be6add401f29131e4769feb8f9b7a59787285edf))

* improve support for cancellation signaling during datapack deploymen ([e356132](https://github.com/Codeneos/vlocode/commit/e3561320f48c2b22c3efd5361e1d13676380a929))

* log deployment object details when running with `debug` log level ([ba7f9b1](https://github.com/Codeneos/vlocode/commit/ba7f9b125f794fd6018a0a9ea1aeff83003b722b))

* update TemplateContentDocumentId__c field when deploying templates with the latest content version ([325ebb6](https://github.com/Codeneos/vlocode/commit/325ebb6c2a43ada18f63e6a6955b9e01b58c524a))

* update Vlocity datapack deployment hooks (specs) to allow them to run on record level and support for changing deployment action from a spec ([06b2500](https://github.com/Codeneos/vlocode/commit/06b25000ad47cdce83bd00468e5ecaabf8bba596))

## [0.17.11](https://github.com/Codeneos/vlocode/compare/v0.17.10...v0.17.11) (2022-10-11)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.17.10](https://github.com/Codeneos/vlocode/compare/v0.17.9...v0.17.10) (2022-09-30)

### Bug Fixes

* OmniScript activation errors are logged as `[object object]` error ([451ae6f](https://github.com/Codeneos/vlocode/commit/451ae6f7b8649e251174899f47246142a7e12995))

### Features

* dynamically add OmniScript template and script dependencies to ensure a correct deployment order ([cb8df9f](https://github.com/Codeneos/vlocode/commit/cb8df9fbbcdab8c64ce45d50512817aacb066b09))

* use tooling API instead of metadata API for LWC omniscript deployment by default ([c7ba72c](https://github.com/Codeneos/vlocode/commit/c7ba72c2c69e6d16d3894400a155dd1603b61320))

## [0.17.9](https://github.com/Codeneos/vlocode/compare/v0.17.8...v0.17.9) (2022-09-29)

### Features

* support tooling API for deployment of LWC components ([8c6a031](https://github.com/Codeneos/vlocode/commit/8c6a031bd4930f76e7fe0076389e11b3dfd7c573))

## [0.17.8](https://github.com/Codeneos/vlocode/compare/v0.17.7...v0.17.8) (2022-09-27)

### Bug Fixes

* with `strictDependencies` enabled records of external dependencies are not correctly deployed ([cfc6e92](https://github.com/Codeneos/vlocode/commit/cfc6e9261c7c7b27339d28838bdd980a658f4245))

## [0.17.7](https://github.com/Codeneos/vlocode/compare/v0.17.6...v0.17.7) (2022-09-27)

### Bug Fixes

* double tooling desicribes ([9434936](https://github.com/Codeneos/vlocode/commit/9434936dc25c0d0692b3b4b1bcb0d18b72e2bf37))

### Features

* add options to skip OmniScript LWC deployment ([a86d227](https://github.com/Codeneos/vlocode/commit/a86d2279324e82912b7ab2b259c8b61f6c2feff7))

* expose `deploy` as separate function making it easier to invoke from external libraries ([37312d8](https://github.com/Codeneos/vlocode/commit/37312d8216c301007e17ca6800338e97987e2158))

* integrate omniscript LWC compiler and activation ([8c5bfaf](https://github.com/Codeneos/vlocode/commit/8c5bfaf6755358275997376c9d83ee169be10986))

## [0.17.6](https://github.com/Codeneos/vlocode/compare/v0.17.5...v0.17.6) (2022-08-31)

### Features

* support custom deployment specs for datapack deployment ([fed3743](https://github.com/Codeneos/vlocode/commit/fed3743e70f7b7d251d441036b6b94b56425e9a3))

## [0.17.5](https://github.com/Codeneos/vlocode/compare/v0.17.6...v0.17.5) (2022-08-19)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.17.4](https://github.com/Codeneos/vlocode/compare/v0.17.3...v0.17.4) (2022-08-16)

### Bug Fixes

* timestamps with seconds were incorrectly converted to milliseconds and milliseconds were ignored ([18f421b](https://github.com/Codeneos/vlocode/commit/18f421b21512413d3c00c2215bda3d810cd09b2c))

## [0.17.3](https://github.com/Codeneos/vlocode/compare/v0.17.2...v0.17.3) (2022-08-15)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.17.2](https://github.com/Codeneos/vlocode/compare/v0.16.22...v0.17.2) (2022-08-12)

### Bug Fixes

* datapacks with binary data are always loaded properly due to an error in the regex detection the external file types ([8d3384f](https://github.com/Codeneos/vlocode/commit/8d3384fc5f41ea9d6b5213409344c0c7003d8b9d))

* issue datapack record factory fails to convert JSON objects into strings ([5570c39](https://github.com/Codeneos/vlocode/commit/5570c3974fca48ce2bc8def9ba9aea7b4dbf87bd))

* json files are not included NPM packages ([f67a75d](https://github.com/Codeneos/vlocode/commit/f67a75de03a008dd6f6825c948489f375c2ab35c))

* properly report failed records in the log when using the record batch for deployment ([29c1424](https://github.com/Codeneos/vlocode/commit/29c1424d622221cc36942408b6d6dd3c81da7f1f))

### Features

* add strictDependencies option when deploying datapacks ([d884b1d](https://github.com/Codeneos/vlocode/commit/d884b1d5b9793825c8e1279b08886c08b656c535))

* improve datapack rename and clone commands to look at matching keys ([2d025a1](https://github.com/Codeneos/vlocode/commit/2d025a17ed93e177358de91ac648302e2a4f36d7))

* initialize datapack services when switching org to speed up any Vlocode datapack commands ([107ea6b](https://github.com/Codeneos/vlocode/commit/107ea6bb3df652e3f5bafd854885eb1ebc7e2a98))

## [0.17.1](https://github.com/Codeneos/vlocode/compare/v0.16.36...v0.17.1) (2022-08-11)

### Bug Fixes

* datapacks with binary data are always loaded properly due to an error in the regex detection the external file types ([5486ed1](https://github.com/Codeneos/vlocode/commit/5486ed140436b1c8b2ead506b3b145ebb4802c6a))

* issue datapack record factory fails to convert JSON objects into strings ([9781fd4](https://github.com/Codeneos/vlocode/commit/9781fd4e19c3f83fd0e693e8b6ec398d69abeec6))

* properly report failed records in the log when using the record batch for deployment ([759196b](https://github.com/Codeneos/vlocode/commit/759196b3fc6d8daa34aba86eaff7488b5ea7fcd1))

### Features

* add strictDependencies option when deploying datapacks ([211d776](https://github.com/Codeneos/vlocode/commit/211d7764e4351560f3addfbee1c4c6ed8a3597e7))

* improve datapack rename and clone commands to look at matching keys ([c895408](https://github.com/Codeneos/vlocode/commit/c895408748348c94c1dba2cb996c70d9722ddf66))

* initialize datapack services when switching org to speed up any Vlocode datapack commands ([210627d](https://github.com/Codeneos/vlocode/commit/210627d0f5eb78316921fdb4242bd7beeff8c479))

# [0.17.0](https://github.com/Codeneos/vlocode/compare/v0.16.36...v0.17.0) (2022-08-01)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.16.36](https://github.com/Codeneos/vlocode/compare/v0.16.35...v0.16.36) (2022-07-18)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.16.35](https://github.com/Codeneos/vlocode/compare/v0.16.33...v0.16.35) (2022-07-14)

### Bug Fixes

* json files are not included NPM packages ([a1cc196](https://github.com/Codeneos/vlocode/commit/a1cc1968abc49568f25eaa4fc34d719e7c5e84c9))

## [0.16.34](https://github.com/Codeneos/vlocode/compare/v0.16.33...v0.16.34) (2022-07-14)

### Bug Fixes

* json files are not included NPM packages ([a1cc196](https://github.com/Codeneos/vlocode/commit/a1cc1968abc49568f25eaa4fc34d719e7c5e84c9))

## [0.16.33](https://github.com/Codeneos/vlocode/compare/v0.16.32...v0.16.33) (2022-07-14)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.16.32](https://github.com/Codeneos/vlocode/compare/v0.16.31...v0.16.32) (2022-07-13)

**Note:** Version bump only for package @vlocode/vlocity-deploy

## [0.16.31](https://github.com/Codeneos/vlocode/compare/v0.16.21...v0.16.31) (2022-07-13)

**Note:** Version bump only for package @vlocode/vlocity-deploy
