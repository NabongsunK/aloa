const Copyable = require("./copyable");
const { ArmoryProfile, isDealer } = require("./characterInfo/profile");
const { parseArmoryEquipment } = require("./characterInfo/equipment");
const { parseArmoryEngraving } = require("./characterInfo/engraving");
const { parseArmoryGem } = require("./characterInfo/gem");
const { parseArmoryCard } = require("./characterInfo/card");
const { parseArkPassive } = require("./characterInfo/arkPassive");
const { ArkGrid } = require("./characterInfo/arkGrid");

class CharacterGetCharacterInfoModel extends Copyable {
  constructor(rawData) {
    super();

    this._validateData(rawData);

    const dealer = isDealer(rawData);

    this.ArmoryProfile = new ArmoryProfile(rawData.ArmoryProfile || {});
    this.ArmoryEquipment = parseArmoryEquipment(
      rawData.ArmoryEquipment || {},
      dealer,
    );
    this.ArmoryEngraving = parseArmoryEngraving(rawData.ArmoryEngraving || {});
    this.ArmoryGem = parseArmoryGem(rawData.ArmoryGem || {});
    this.ArmoryCard = parseArmoryCard(rawData.ArmoryCard || {});
    this.ArkPassive = parseArkPassive(rawData.ArkPassive || {});
    this.ArkGrid = new ArkGrid(rawData.ArkGrid || {});
  }

  _validateData(data) {
    if (!data || typeof data !== "object") {
      throw new Error("Invalid data: data must be an object");
    }

    const requiredFields = ["ArmoryProfile"];
    requiredFields.forEach((field) => {
      if (!data[field]) {
        console.warn(`Missing required field: ${field}`);
      }
    });
  }
}

module.exports = CharacterGetCharacterInfoModel;
