"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadSecrets = loadSecrets;
const client_ssm_1 = require("@aws-sdk/client-ssm");
/**
 * Production secrets come from AWS SSM Parameter Store at container start (Arch §6, §10): with SSM_PATH=/edtech/prod/
 * every SecureString under it (e.g. /edtech/prod/DATABASE_URL) becomes an env var unless one is already set.
 * Values are never logged. Credentials come from the EC2 instance role.
 */
async function loadSecrets(env = process.env, client) {
    const path = env.SSM_PATH;
    if (!path)
        return [];
    const ssm = client ?? new client_ssm_1.SSMClient({ region: env.AWS_REGION ?? env.S3_REGION ?? 'ap-south-1' });
    const loaded = [];
    let next;
    do {
        const r = (await ssm.send(new client_ssm_1.GetParametersByPathCommand({ Path: path, Recursive: true, WithDecryption: true, NextToken: next })));
        for (const p of r.Parameters ?? []) {
            const name = p.Name?.split('/').pop();
            if (!name || p.Value === undefined || env[name] !== undefined)
                continue;
            env[name] = p.Value;
            loaded.push(name); // names only
        }
        next = r.NextToken;
    } while (next);
    return loaded;
}
//# sourceMappingURL=secrets.js.map