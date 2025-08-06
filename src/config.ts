import { ethers } from 'ethers'
import { SwapExactInSingle } from '@uniswap/v4-sdk'
import { ETH_TOKEN, USDC_TOKEN } from './constants'

export const CurrentConfig: SwapExactInSingle = {
    poolKey: {
        currency0: ETH_TOKEN.address,
        currency1: USDC_TOKEN.address,
        fee: 500, // 0.05%
        tickSpacing: 10,
        hooks: "0x0000000000000000000000000000000000000000",
    },
    zeroForOne: true, // true if swapping token0 (ETH) for token1 (USDC)
    amountIn: ethers.utils.parseUnits('0.001', ETH_TOKEN.decimals).toString(), // Swapping 0.001 ETH
    amountOutMinimum: "0", // We'll update this with actual quote
    hookData: '0x00'
}