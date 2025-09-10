import TelegramBot from "node-telegram-bot-api";
import logger from "../handlers/logger";

export class Telegram {
    private bot: TelegramBot;

    constructor(token: string) {
        this.bot = new TelegramBot(token, { polling: true })
    }

    public sendMessage( chatId: string | number, message: string ) {
        return this.bot.sendMessage(chatId, message)
            .then(() => {
                logger.info(`Mensaje a ${chatId} enviado`)
            })
            .catch((error) => {
                logger.error(`Error ${error.errno}`)
            })
    }
}