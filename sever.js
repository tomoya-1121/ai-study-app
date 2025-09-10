const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// AI提案API（デモ版）
app.post("/ai-suggest", (req, res) => {
  const { log } = req.body;

  // 🚧 本来は OpenAI API を呼び出す処理
  res.json({
    suggestion: `「${log.task}」を学習したなら、次は関連分野を深めると良いですよ！（AI提案デモ返答）`
  });
});

// サーバー起動
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ サーバー起動: http://localhost:${PORT}`);
});
