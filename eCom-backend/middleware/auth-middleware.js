import jwt from "jsonwebtoken";

async function verifyToken(req, res, next) {
  const token = await req.header("Authorization");
  if (!token) {
    return res.status(401).json({ error: "Access Denied!" });
  }
  try {
    const decode = await jwt.verify(token, "secrete");
    console.log("decode", decode);
    req.user = decode;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid Token!" });
  }
}

function isAdmin(req, res, next) {
    console.log("req.user", req.user);
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(403).json({ error: "Forbidden!" });
  }
}

export { verifyToken, isAdmin };
