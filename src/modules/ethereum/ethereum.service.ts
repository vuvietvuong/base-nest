import { Injectable, Logger } from '@nestjs/common';
import { ethers, Contract, Provider, Wallet } from 'ethers';
import Web3 from 'web3';
import 'dotenv/config';
import process from 'process';

@Injectable()
export class EthereumService {
  public readonly provider: Provider;
  public readonly logger = new Logger(EthereumService.name);
  public readonly wallet: Wallet;
  public readonly web3Provider;

  constructor() {
    this.provider = ethers.getDefaultProvider(process.env.RPC_URL);
    this.wallet = new Wallet(process.env.PRIVATE_KEY, this.provider);
    this.web3Provider = new Web3(
      new Web3.providers.HttpProvider(process.env.RPC_URL),
    );
  }

  getContract(address: string, abi: any): Contract {
    return new Contract(address, abi, this.wallet);
  }

  getWeb3Contract(address: string, abi: any) {
    const web3 = new Web3(new Web3.providers.HttpProvider(process.env.RPC_URL));
    return new web3.eth.Contract(abi, address);
  }

  async getLatestBlock() {
    const blockNumber =
      (await this.provider.getBlockNumber()) -
      parseInt(process.env.BLOCK_CONFIRMATION);
    return blockNumber;
  }

  async decodeTransactionData(
    contract: Contract,
    transactionHash: string,
  ): Promise<any> {
    const transaction = await this.provider.getTransaction(transactionHash);

    if (!transaction || !transaction.data) {
      throw new Error('Transaction data not available.');
    }

    const parsedData = contract.interface.parseTransaction({
      ...transaction,
      data: transaction.data,
    });
    return parsedData;
  }
}
