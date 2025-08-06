import { ethers } from 'ethers'
import { Actions, V4Planner } from '@uniswap/v4-sdk'
import { CommandType, RoutePlanner } from '@uniswap/universal-router-sdk'
import dotenv from 'dotenv'
import {
    UNIVERSAL_ROUTER_ADDRESS,
    UNIVERSAL_ROUTER_ABI,
    PERMIT2_ADDRESS,
    PERMIT2_ABI,
    ERC20_ABI,
    ETH_TOKEN,
    USDC_TOKEN
} from './constants'
import { CurrentConfig } from './config'

dotenv.config()

// Initialize provider and signer
const provider = new ethers.providers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL)
const signer = new ethers.Wallet(process.env.PRIVATE_KEY!, provider)

// Initialize contracts
const universalRouter = new ethers.Contract(
    UNIVERSAL_ROUTER_ADDRESS,
    UNIVERSAL_ROUTER_ABI,
    signer
)

const permit2Contract = new ethers.Contract(
    PERMIT2_ADDRESS,
    PERMIT2_ABI,
    signer
)

async function checkAndSetAllowances() {
    // Only needed for ERC20 tokens (not for ETH)
    const tokenContract = new ethers.Contract(
        ETH_TOKEN.address,
        ERC20_ABI,
        signer
    )

    // Check Permit2 allowance
    const currentAllowance = await tokenContract.allowance(
        await signer.getAddress(),
        PERMIT2_ADDRESS
    )

    if (currentAllowance.lt(CurrentConfig.amountIn)) {
        console.log('Approving Permit2 to spend tokens...')
        const tx1 = await tokenContract.approve(
            PERMIT2_ADDRESS,
            ethers.constants.MaxUint256
        )
        await tx1.wait()
        console.log('Permit2 approved!')

        // Approve Universal Router on Permit2
        const deadline = Math.floor(Date.now() / 1000) + 3600 // 1 hour from now
        const tx2 = await permit2Contract.approve(
            ETH_TOKEN.address,
            UNIVERSAL_ROUTER_ADDRESS,
            ethers.BigNumber.from(2).pow(160).sub(1), // MAX_UINT160
            deadline
        )
        await tx2.wait()
        console.log('Universal Router approved on Permit2!')
    }
}

async function executeSwap() {
    try {
        // Check and set allowances if needed
        await checkAndSetAllowances()

        const v4Planner = new V4Planner()
        const routePlanner = new RoutePlanner()

        // Set deadline (1 hour from now)
        const deadline = Math.floor(Date.now() / 1000) + 3600

        // Add swap actions
        v4Planner.addAction(Actions.SWAP_EXACT_IN_SINGLE, [CurrentConfig])
        v4Planner.addAction(Actions.SETTLE_ALL, [CurrentConfig.poolKey.currency0, CurrentConfig.amountIn])
        v4Planner.addAction(Actions.TAKE_ALL, [CurrentConfig.poolKey.currency1, CurrentConfig.amountOutMinimum])

        const encodedActions = v4Planner.finalize()

        routePlanner.addCommand(CommandType.V4_SWAP, [v4Planner.actions, v4Planner.params])

        // Only needed for native ETH as input currency swaps
        const txOptions: any = {
            value: CurrentConfig.amountIn
        }

        console.log('Executing swap...')
        const tx = await universalRouter.execute(
            routePlanner.commands,
            [encodedActions],
            deadline,
            txOptions
        )

        const receipt = await tx.wait()
        console.log('Swap completed! Transaction hash:', receipt.transactionHash)
        return receipt
    } catch (error) {
        console.error('Error executing swap:', error)
        throw error
    }
}

// Execute the swap
executeSwap()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error)
        process.exit(1)
    })