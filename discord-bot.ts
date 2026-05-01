import dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })
import { Client, Events, GatewayIntentBits, Message } from 'discord.js'
import { searchSimilarChunks } from './lib/vectorStore'
import { askAI } from './lib/aiService'

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
})

const CHANNEL_ID = process.env.DISCORD_CHANNEL_ID!

client.once(Events.ClientReady, (c) => {
    console.log(`✅ Bot hazır: ${c.user.tag}`)
})

client.on(Events.MessageCreate, async (message: Message) => {
    if (message.author.bot) return
    if (message.channelId !== CHANNEL_ID) return

    const soru = message.content.trim()
    if (!soru) return

    try {
        if ('sendTyping' in message.channel) {
            await message.channel.sendTyping()
        }

        const chunks = await searchSimilarChunks(soru)
        const context = chunks.map((c) => c.content)

        const cevap = await askAI(soru, context, 'gemini')

        if (cevap.length > 2000) {
            const parcalar = cevap.match(/[\s\S]{1,2000}/g) ?? []
            for (const parca of parcalar) {
                await message.reply(parca)
            }
        } else {
            await message.reply(cevap)
        }
    } catch (err) {
        console.error(err)
        await message.reply('❌ Bir hata oluştu, tekrar dene.')
    }
})

client.login(process.env.DISCORD_TOKEN)