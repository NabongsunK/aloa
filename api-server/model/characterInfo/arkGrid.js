const Copyable = require("../copyable");

class ArkGrid extends Copyable {
  constructor(data) {
    super();
    this.Slots = this._parseSlots(data.Slots || []);
  }

  _parseSlots(slots) {
    return slots.map((slot) => ({
      Index: slot.Index || 0,
      Icon: slot.Icon || "",
      Name: slot.Name || "",
      Point: slot.Point || 0,
      Grade: slot.Grade || "",
      Gems: this._parseGems(slot.Gems || []),
    }));
  }

  _parseGems(gems) {
    return gems.map((gem) => ({
      Index: gem.Index || 0,
      Icon: gem.Icon || "",
      IsActive: gem.IsActive || false,
      Grade: gem.Grade || "",
    }));
  }
}

module.exports = { ArkGrid };
