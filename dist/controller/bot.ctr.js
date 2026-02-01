import TelegramBot from "node-telegram-bot-api";
import { Bot } from "../model/bot.model.js";
import { BotUser } from "../model/botUser.model.js";
Bot.sync({ force: true });
BotUser.sync({ force: true });
const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });
bot.onText(/\/start/, async (msg) => {
    const chatId = msg.chat.id;
    const full_name = msg.from?.first_name;
    const foundUser = await BotUser.findOne({ where: { chat_id: chatId } });
    if (msg.text === "/start") {
        if (!foundUser?.dataValues) {
            await BotUser.create({ full_name, chat_id: chatId });
            bot.sendMessage(chatId, "Iltimos telefon raqamingizni yuboring", {
                reply_markup: {
                    keyboard: [[{ text: "Telefon raqamni yuborish", request_contact: true }]],
                    resize_keyboard: true,
                    one_time_keyboard: true
                }
            });
        }
        else {
            if (foundUser.dataValues && !foundUser.dataValues.phone_number) {
                bot.sendMessage(chatId, "Iltimos telefon raqamingizni yuboring", {
                    reply_markup: {
                        keyboard: [[{ text: "Telefon raqamni yuborish", request_contact: true }]],
                        resize_keyboard: true,
                        one_time_keyboard: true
                    }
                });
            }
            bot.sendMessage(chatId, "Siz allaqachon ro'yxatdan o'tgansiz");
        }
    }
    else {
    }
});
bot.on("message", async (msg) => {
    const chatId = msg.chat.id;
    const foundedUser = await BotUser.findOne({ where: { chat_id: chatId } });
    if (foundedUser) {
        await BotUser.update({ phone_number: msg.contact?.phone_number }, { where: { chat_id: foundedUser.dataValues.chat_id } });
    }
});
export const getMessageFromToday = async (req, res, next) => {
    try {
    }
    catch (error) {
        res.status(500).send({ message: error.message });
    }
};
//# sourceMappingURL=bot.ctr.js.map