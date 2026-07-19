const Copyable = require("../copyable");

function parseArmoryGem(row) {
  const ret = {
    option: {
      TenGup: 0,
      TenJak: 0,
      GupLevel: 0,
      GupNum: 0,
      JakLevel: 0,
      JakNum: 0,
      level: 0,
      num: 0,
    },
    Gems: [],
  };

  if (!row) {
    return ret;
  }

  row.Gems?.forEach((element) => {
    const dat = JSON.parse(element["Tooltip"]);
    let name = element["Name"].substring(
      element["Name"].indexOf("<FONT CO") + 22,
      element["Name"].indexOf("</FONT>")
    );
    let isGup = name.includes("겁화");
    let isMeul = name.includes("멸화");
    let isJak = name.includes("작열");
    let isHong = name.includes("홍염");
    let level = parseInt(dat["Element_001"]["value"]["leftStr0"].split(" ")[1]);

    ret.Gems.push({
      name: name,
      isGup: isGup ? 1 : 0,
      isMeul: isMeul ? 1 : 0,
      isJak: isJak ? 1 : 0,
      isHong: isHong ? 1 : 0,
      level: level,
    });

    if (isGup) {
      ret.option.TenGup += 1;
      ret.option.GupLevel += level;
      ret.option.GupNum += 1;
    }
    if (isJak) {
      ret.option.TenJak += 1;
      ret.option.JakLevel += level;
      ret.option.JakNum += 1;
    }
    ret.option.level += level;
    ret.option.num += 1;
  });

  return ret;
}

class ArmoryGem extends Copyable {
  constructor(data) {
    super();
    this.option = data.option;
    this.Gems = data.Gems;
  }
}

module.exports = { parseArmoryGem, ArmoryGem };
