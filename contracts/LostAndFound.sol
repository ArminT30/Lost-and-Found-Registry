
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract LostAndFound {

    struct Item {
        uint256 id;
        string name;
        string description;
        string status;
        address reporter;
        uint256 timestamp;
    }

    Item[] private items;

    event ItemReported(uint256 id, string name);
    event ItemReturned(uint256 id);

    function reportItem(
        string memory _name,
        string memory _description,
        string memory _status
    ) public {
        require(bytes(_name).length > 0, "Name required");
        require(
            keccak256(bytes(_status)) == keccak256(bytes("Lost")) ||
            keccak256(bytes(_status)) == keccak256(bytes("Found")),
            "Invalid status"
        );

        uint256 newId = items.length;

        items.push(Item(
            newId,
            _name,
            _description,
            _status,
            msg.sender,
            block.timestamp
        ));

        emit ItemReported(newId, _name);
    }

    function markReturned(uint256 _id) public {
        require(_id < items.length, "Item not found");
        require(
            items[_id].reporter == msg.sender,
            "Only reporter can update"
        );
        require(
            keccak256(bytes(items[_id].status)) !=
            keccak256(bytes("Returned")),
            "Already returned"
        );

        items[_id].status = "Returned";

        emit ItemReturned(_id);
    }

    function getAllItems() public view returns (Item[] memory) {
        return items;
    }
}
 