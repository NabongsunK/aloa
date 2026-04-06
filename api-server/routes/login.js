var express = require("express");
var router = express.Router();

const DependencyFactory = require("../factory/dependencyFactory");

// 의존성 주입으로 UserService 생성
const userService = DependencyFactory.createUserService();

// 로그인 시도
// api/login
router.post("/", hLogin);

// 회원가입
// api/login/up
router.post("/up", hLoginUp);

// slt
// api/login/getslt
router.get("/getslt", hLoginGetSlt);

//=====================핸들러======================
//=================================================

// 로그인 시도
// api/login
async function hLogin(req, res, next) {
  const result = await userService.signIn(req.body);
  res.json(result);
}

// 회원가입
// api/login/up
async function hLoginUp(req, res, next) {
  const result = await userService.signUp(req.body);
  res.json(result);
}

// slt
// api/login/getslt
async function hLoginGetSlt(req, res, next) {
  const result = await userService.getSlt();
  res.json(result);
}

module.exports = router;
