// 의존성 팩토리 - 모든 의존성을 관리하고 인스턴스를 생성
const getExpedition = require("../repo/character.getExpedition");
const getCharacterInfo = require("../repo/character.getCharacterInfo");
const getArkPassive = require("../repo/character.getArkPassive");
const LoginModel = require("../repo/login");
const CharacterService = require("../service/character");
const UserService = require("../service/login.service");

class DependencyFactory {
  // CharacterService 인스턴스 생성
  static createCharacterService() {
    return new CharacterService(getExpedition, getCharacterInfo, getArkPassive);
  }

  // UserService 인스턴스 생성
  static createUserService() {
    return new UserService(LoginModel);
  }

  // 모든 서비스 인스턴스 생성
  static createAllServices() {
    return {
      characterService: this.createCharacterService(),
      userService: this.createUserService(),
    };
  }
}

module.exports = DependencyFactory;
