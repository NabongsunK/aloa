const Copyable = require("../copyable");

function parseArkPassive(row) {
  if (!row) {
    return {
      Title: "",
      진화: 0,
      깨달음: 0,
      도약: 0,
      Points: [],
    };
  }

  const ret = {
    Title: row.Title || "",
    진화: 0,
    깨달음: 0,
    도약: 0,
    Points: row.Points || [],
  };

  row.Points?.forEach((point) => {
    if (point.Name.includes("진화")) {
      ret.진화 = point.Value || 0;
    } else if (point.Name.includes("깨달음")) {
      ret.깨달음 = point.Value || 0;
    } else if (point.Name.includes("도약")) {
      ret.도약 = point.Value || 0;
    }
  });

  return ret;
}

class ArkPassive extends Copyable {
  constructor(data) {
    super();
    this.Title = data.Title || "";
    this.진화 = data.진화 || 0;
    this.깨달음 = data.깨달음 || 0;
    this.도약 = data.도약 || 0;
    this.Points = this._parsePoints(data.Points || []);
  }

  _parsePoints(points) {
    return points.map((point) => ({
      Name: point.Name || "",
      Value: point.Value || 0,
      Description: point.Description || "",
      Tooltip: point.Tooltip || "",
    }));
  }
}

module.exports = { parseArkPassive, ArkPassive };
