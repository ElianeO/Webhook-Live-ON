import express from "express";
import bodyParser from "body-parser";
import fetch from "node-fetch"; // ou native fetch

const app = express();
app.use(bodyParser.json());

app.post("/twitch/webhook", async (req, res) => {
  console.log("Evento da Twitch:", req.body);

  // Se for notificacao de live
  if (req.body.subscription && req.body.event) {
    const { broadcaster_user_name } = req.body.event;

    // envia pro Discord
        await fetch("https://discord.com/api/webhooks/1391051038047469588/dn44bn3_JHP26UXsOeA8ShNk5vrvscAnsVcjHd7dJZNHhy-mAWgav3TLkQErDYaVXoBY", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: `🔴 **${broadcaster_user_name}** acabou de entrar ao vivo! https://twitch.tv/${broadcaster_user_name}`
      })
    });
  }

  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Rodando em ${PORT}`));
