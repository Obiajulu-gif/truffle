# Spacebear NFT

This Truffle project deploys and verifies the `Spacebear` ERC-721 token and is wired up to the Truffle Dashboard, Infura networks, and the Etherscan verification plugin for a smooth testnet workflow.

## Project structure

- `contracts/Spacebear.sol`: An `ERC721URIStorage` token that inherits `Ownable` and exposes a `safeMint` function callable only by the owner. Token IDs are issued sequentially from `_nextTokenId`, and each mint stores a URI on-chain.
- `migrations/01-spacebear-deployment.js`: Single deployment script that wires up the contract to an owner address provided via the constructor.
- `truffle-config.js`: Configures Ganache, Truffle Dashboard, Goerli, and Sepolia networks; sets the compiler to Solidity `0.8.27`; and wires up `truffle-plugin-verify` plus polyfills required by `undici`/verification utilities.
- `.infura`, `.secret`, `.etherscan`: Local files (gitignored) that hold the Infura project ID, wallet mnemonic, and Etherscan API key, respectively.

## Smart contract behavior

1. The constructor initializes ERC-721 metadata (`name: "Spacebear"`, `symbol: "SBR"`) and sets the owner who can mint.
2. `_baseURI()` returns a static metadata prefix (`https://ethereum-blockchain-developer.com/.../nftdata/`), so token URIs can be stored as suffixes.
3. `safeMint` increments `_nextTokenId`, mints the token to the supplied address via `_safeMint`, assigns the provided URI with `_setTokenURI`, and returns the new token ID.
4. Overrides for `tokenURI` and `supportsInterface` delegate to OpenZeppelin’s implementations to ensure compatibility with the storage extension.

## Getting started

1. Install dependencies: `npm install`.
2. Create `.secret`, `.infura`, and `.etherscan` (or environment equivalents) for sensitive data; follow the `.gitignore` entries.
3. Run `truffle compile` to regenerate artifacts.
4. Launch the Truffle Dashboard (`truffle dashboard`) and keep the browser tab open before running `truffle migrate --network dashboard --reset` for secure deployments.

## Network workflow

- Use `truffle migrate --network ganache` for local testing via Ganache CLI/GUI.
- Use `truffle migrate --network goerli` or `sepolia` when deploying through Infura; the configuration already handles HDWallet provider setup.
- For dashboard-based deployments, the `dashboard` network points to `localhost:24012` with extended `networkCheckTimeout` and `timeoutBlocks`.

## Verification

1. Ensure `truffle-plugin-verify` is installed and configured (the plugin is listed in `truffle-config.js`).
2. After deploying to Sepolia or Goerli, run `truffle run verify Spacebear --network <network>` to submit the flattened source to Etherscan.
3. The config includes a runtime polyfill that defines `File` globally so `undici` (used by the plugin) can run in Node.js.

## Recommended next steps

1. Write unit tests in `test/Spacebear.test.js` (currently a placeholder) to assert minting behavior and access controls.
2. Add CI scripts to lint/compile contracts before deployment.
3. Consider expanding metadata hosting or integrating IPFS/Arweave for token URIs.
