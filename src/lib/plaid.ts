import {
  Configuration,
  PlaidApi,
  PlaidEnvironments,
  Products,
  CountryCode,
  type AccountBase,
  type Transaction,
  type RemovedTransaction,
} from "plaid";

let _plaidClient: PlaidApi | null = null;

export function getPlaidClient(): PlaidApi {
  if (!_plaidClient) {
    const configuration = new Configuration({
      basePath:
        PlaidEnvironments[
          (process.env.PLAID_ENV || "sandbox") as keyof typeof PlaidEnvironments
        ] ?? PlaidEnvironments.sandbox,
      baseOptions: {
        headers: {
          "PLAID-CLIENT-ID": process.env.PLAID_CLIENT_ID!,
          "PLAID-SECRET": process.env.PLAID_SECRET!,
        },
      },
    });
    _plaidClient = new PlaidApi(configuration);
  }
  return _plaidClient;
}

// Lazy-init proxy so Plaid doesn't throw at build time without API keys
export const plaidClient = new Proxy({} as PlaidApi, {
  get(_target, prop) {
    return (getPlaidClient() as unknown as Record<string | symbol, unknown>)[prop];
  },
});

export async function createLinkToken(userId: string): Promise<string> {
  const client = getPlaidClient();
  const response = await client.linkTokenCreate({
    user: { client_user_id: userId },
    client_name: "Budget Together",
    products: [Products.Transactions],
    country_codes: [CountryCode.Us],
    language: "en",
  });

  return response.data.link_token;
}

export async function exchangePublicToken(
  publicToken: string
): Promise<{ accessToken: string; itemId: string }> {
  const client = getPlaidClient();
  const response = await client.itemPublicTokenExchange({
    public_token: publicToken,
  });

  return {
    accessToken: response.data.access_token,
    itemId: response.data.item_id,
  };
}

export async function getAccounts(
  accessToken: string
): Promise<AccountBase[]> {
  const client = getPlaidClient();
  const response = await client.accountsGet({
    access_token: accessToken,
  });

  return response.data.accounts;
}

export interface TransactionSyncResult {
  added: Transaction[];
  modified: Transaction[];
  removed: RemovedTransaction[];
  nextCursor: string;
  hasMore: boolean;
}

export async function syncTransactions(
  accessToken: string,
  cursor?: string
): Promise<TransactionSyncResult> {
  const client = getPlaidClient();
  const response = await client.transactionsSync({
    access_token: accessToken,
    ...(cursor ? { cursor } : {}),
  });

  return {
    added: response.data.added,
    modified: response.data.modified,
    removed: response.data.removed,
    nextCursor: response.data.next_cursor,
    hasMore: response.data.has_more,
  };
}
