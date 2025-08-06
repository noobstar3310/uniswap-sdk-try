import { Token } from '@uniswap/sdk-core'

// Sepolia testnet addresses
export const WETH_ADDRESS = '0xfff9976782d46cc05630d1f6ebab18b2324d6b14'
export const USDC_ADDRESS = '0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238'
export const UNIVERSAL_ROUTER_ADDRESS = '0x3A9D48AB9751398BbFa63ad67599Bb04e4BdF98b'
export const PERMIT2_ADDRESS = '0x000000000022D473030F116dDEE9F6B43aC78BA3'

// Token definitions
export const ETH_TOKEN = new Token(
    11155111, // Sepolia chain ID
    WETH_ADDRESS,
    18,
    'WETH',
    'Wrapped Ether'
)

export const USDC_TOKEN = new Token(
    11155111, // Sepolia chain ID
    USDC_ADDRESS,
    6,
    'USDC',
    'USD Coin'
)

// ABIs
export const PERMIT2_ABI = [
    {
        inputs: [
            { internalType: 'address', name: 'token', type: 'address' },
            { internalType: 'address', name: 'spender', type: 'address' },
            { internalType: 'uint160', name: 'amount', type: 'uint160' },
            { internalType: 'uint48', name: 'expiration', type: 'uint48' }
        ],
        name: 'approve',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function'
    }
]

export const UNIVERSAL_ROUTER_ABI = [
    {
        inputs: [
            { internalType: 'bytes', name: 'commands', type: 'bytes' },
            { internalType: 'bytes[]', name: 'inputs', type: 'bytes[]' },
            { internalType: 'uint256', name: 'deadline', type: 'uint256' }
        ],
        name: 'execute',
        outputs: [],
        stateMutability: 'payable',
        type: 'function'
    }
]

export const ERC20_ABI = [
    {
        constant: false,
        inputs: [
            { name: '_spender', type: 'address' },
            { name: '_value', type: 'uint256' }
        ],
        name: 'approve',
        outputs: [{ name: '', type: 'bool' }],
        payable: false,
        stateMutability: 'nonpayable',
        type: 'function'
    },
    {
        constant: true,
        inputs: [
            { name: '_owner', type: 'address' },
            { name: '_spender', type: 'address' }
        ],
        name: 'allowance',
        outputs: [{ name: '', type: 'uint256' }],
        payable: false,
        stateMutability: 'view',
        type: 'function'
    }
]