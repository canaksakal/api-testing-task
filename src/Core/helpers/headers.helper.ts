type Headers = Record<string, string>;

export class HeadersHelper {
    static withoutToken(): Headers {
        return { Accept: "application/json" };
    }

    static withToken(token: string): Headers {
        return {
            ...HeadersHelper.withoutToken(),
            Cookie: `token=${token}`,
        };
    }
}