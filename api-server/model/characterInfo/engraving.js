const Copyable = require("../copyable");

function parseArmoryEngraving(row) {
  if (!row) {
    return [];
  }

  const downEngraving = {
    유물: "전설",
    전설: "영웅",
  };

  let EngravingSum = 0;

  const ret = row.ArkPassiveEffects.map((element) => {
    const retElement = {
      ...element,
      Grade: element.Level == 0 ? downEngraving[element.Grade] : element.Grade,
      Level: element.Level == 0 ? 4 : element.Level,
    };

    if (retElement.Grade == "유물") {
      EngravingSum += retElement.Level * 5;
    }

    return retElement;
  });

  ret["EngravingSum"] = EngravingSum;
  return ret;
}

class ArmoryEngraving extends Copyable {
  constructor(data) {
    super();
    if (Array.isArray(data)) {
      this.ArkPassiveEffects = this._parseArkPassiveEffects(data);
      this.EngravingSum = data.EngravingSum || 0;
    } else {
      this.ArkPassiveEffects = [];
      this.EngravingSum = 0;
    }
  }

  _parseArkPassiveEffects(arr) {
    const ret = [];
    arr.forEach((element) => {
      const { Description, ...filtered } = element;
      ret.push(filtered);
    });

    return ret;
  }
}

module.exports = { parseArmoryEngraving, ArmoryEngraving };
