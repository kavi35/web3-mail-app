// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title NFTMail
 * @dev ERC721 contract for sending image NFTs as decentralized mail
 */
contract NFTMail is ERC721, ERC721URIStorage, Ownable {
    uint256 private _tokenIdCounter;

    struct MailMessage {
        uint256 tokenId;
        address sender;
        address receiver;
        string metadataURI;
        uint256 timestamp;
        string subject;
    }

    // tokenId => MailMessage
    mapping(uint256 => MailMessage) public mailMessages;

    // address => tokenIds received
    mapping(address => uint256[]) private _receivedMails;

    // address => tokenIds sent
    mapping(address => uint256[]) private _sentMails;

    event NFTMailSent(
        uint256 indexed tokenId,
        address indexed sender,
        address indexed receiver,
        string metadataURI,
        string subject,
        uint256 timestamp
    );

    constructor() ERC721("NFTMail", "NFTM") Ownable(msg.sender) {
        _tokenIdCounter = 0;
    }

    /**
     * @dev Mint an NFT and send it directly to the receiver
     * @param receiver The wallet address to receive the NFT
     * @param metadataURI IPFS URI containing image and metadata
     * @param subject Optional subject/message for the NFT mail
     */
    function sendNFTMail(
        address receiver,
        string calldata metadataURI,
        string calldata subject
    ) external returns (uint256) {
        require(receiver != address(0), "NFTMail: receiver is zero address");
        require(receiver != msg.sender, "NFTMail: cannot send to yourself");
        require(bytes(metadataURI).length > 0, "NFTMail: empty metadata URI");

        uint256 tokenId = _tokenIdCounter;
        _tokenIdCounter++;

        _safeMint(receiver, tokenId);
        _setTokenURI(tokenId, metadataURI);

        mailMessages[tokenId] = MailMessage({
            tokenId: tokenId,
            sender: msg.sender,
            receiver: receiver,
            metadataURI: metadataURI,
            timestamp: block.timestamp,
            subject: subject
        });

        _receivedMails[receiver].push(tokenId);
        _sentMails[msg.sender].push(tokenId);

        emit NFTMailSent(
            tokenId,
            msg.sender,
            receiver,
            metadataURI,
            subject,
            block.timestamp
        );

        return tokenId;
    }

    /**
     * @dev Get all received mail token IDs for an address
     */
    function getReceivedMails(address user) external view returns (uint256[] memory) {
        return _receivedMails[user];
    }

    /**
     * @dev Get all sent mail token IDs for an address
     */
    function getSentMails(address user) external view returns (uint256[] memory) {
        return _sentMails[user];
    }

    /**
     * @dev Get mail message details by tokenId
     */
    function getMailMessage(uint256 tokenId) external view returns (MailMessage memory) {
        require(tokenId < _tokenIdCounter, "NFTMail: token does not exist");
        return mailMessages[tokenId];
    }

    /**
     * @dev Get total number of NFT mails sent
     */
    function totalMails() external view returns (uint256) {
        return _tokenIdCounter;
    }

    // Required overrides
    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
