<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-infra-utility-connect — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-infra-utility-connect-v1`
- **Display Name**: Utility Activation Coordination
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `infraUtilityConnectToRepositoryAnchor` -> `gov.RepositoryAnchor`, `infraUtilityConnectToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ServiceRequest` (PK: `entityId`) — A request to a utility provider for connection of water, gas, electric, or telecom service at a site.
- `ProviderApproval` (PK: `entityId`) — An approval record granted by a utility company permitting connection to proceed.
- `MeterInstallation` (PK: `entityId`) — A record confirming installation and calibration of a utility meter.
- `ActivationTest` (PK: `entityId`) — A test record verifying that utility services are live and functional after meter installation.
- `UtilityActivationRecord` (PK: `entityId`) — The final record confirming all utility services are live and meters installed for a site.
- `UtilityProvider` (PK: `entityId`) — A registered utility company or service provider that can approve and execute connections.
