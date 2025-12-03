import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const CRYPTOBOT_TOKEN = 496146:AAB5pwdCsXsjqVdt5nqCv16dsl9SSm6opVn;
const TELEGRAM_BOT_TOKEN = 8596633175:AAGfoiPiFsi_enjye-vJC8PhOSbFMS1Og_g;

const CRYPTO_API = "https://pay.crypt.bot/api";
const TELEGRAM_API = https://api.telegram.org/bot${8596633175:AAGfoiPiFsi_enjye-vJC8PhOSbFMS1Og_g}


app.post("/createInvoice", async (req, res) => {
    const { user_id, name, price } = req.body;

    const payload = {
        asset: "TON",
        amount: price,
        description: name,
        hidden_message: Покупка: ${name},
        paid_btn_name: "viewItem",
        paid_btn_url: "https://t.me/nhwteam_bot",
        allow_comments: false,
        allow_anonymous: false
    };

    const r = await fetch(`${CRYPTO_API}/createInvoice`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Crypto-Pay-Token": CRYPTOBOT_TOKEN
        },
        body: JSON.stringify(payload)
    });

    const data = await r.json();

    if (!data.ok) return res.json({ error: data });

    return res.json({ pay_url: data.result.pay_url });
});


// Webhook от CryptoBot
app.post(https://durovs-market.vercel.app/, async (req, res) => {
    const update = req.body;

    if (!update.invoice) return res.sendStatus(200);
    if (update.invoice.status !== "paid") return res.sendStatus(200);

    const user_id = update.invoice.user_id;
    const name = update.invoice.description;
    const amount = update.invoice.amount;

    await fetch(`${TELEGRAM_API}/sendMessage`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            chat_id: user_id,
            text: 🎉 Оплата успешно получена!\n\n🛒 Товар: ${name}\n💳 Сумма: ${amount} TON
        })
    });

    res.sendStatus(200);
});


app.listen(3000, () => console.log("CryptoBot server running on port 3000"));