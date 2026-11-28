import { TokenRequestType } from "types"

const requestList: TokenRequestType[] = []

const tokenRequest: TokenRequestType = {
    coinAddress: null,
    faAddress: "0xca8260e4240b8489362761d0d6a76dd5cbaa8a550a78f2b1d5fb7763f00ed226",
    name: "Cyro",
    symbol: "CYRO",
    decimals: 6,
    logoUrl: "https://raw.githubusercontent.com/AINOID/supra-token-list/main/logos/cyro2.png",
    projectUrl: "https://cyro.com",
    twitterUrl: null,
    telegramUrl: "https://t.me/cyroAI",
    discordUrl: null,
    coinGeckoId: null,
    coinMarketCapId: null,
}

requestList.push(tokenRequest)

export default requestList
