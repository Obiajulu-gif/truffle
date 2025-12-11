const Spacecbear = artifacts.require("Spacebear");
const truffleAssert = require("truffle-assertions");

contract('Spacebear', (accounts) => {
    it('should credit an NFT to a specific account', async () => {
        const spacebearInstance = await Spacecbear.deployed();
        let txtResult = await spacebearInstance.safeMint(accounts[1], "spacebear_1.json");
        truffleAssert.eventEmitted(txtResult, "Transfer", { from: '0x0000000000000000000000000000000000000000', to: accounts[1], tokenId: web3.utils.toBN("0") });
        assert.equal(txtResult.logs[0].args.from, "0x0000000000000000000000000000000000000000", "it is not from zero address");
        assert.equal(await spacebearInstance.ownerOf(0), accounts[1], "owner of token 1 is not equal account 2");
    })
});