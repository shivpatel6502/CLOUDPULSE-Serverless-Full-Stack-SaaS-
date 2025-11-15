import { DynamoDBClient, QueryCommand } from "@aws-sdk/client-dynamodb";
import { unmarshall } from "@aws-sdk/util-dynamodb";

const client = new DynamoDBClient({ region: process.env.AWS_REGION });

export const handler = async (event) => {
    try {
        const endpointId = event.queryStringParameters?.endpointId || "GLOBAL";
        
        const params = {
            TableName: process.env.DYNAMODB_TABLE_NAME,
            KeyConditionExpression: "pk = :pk AND begins_with(sk, :sk)",
            ExpressionAttributeValues: {
                ":pk": { S: `ENDPOINT#${endpointId}` },
                ":sk": { S: "METRIC#" }
            },
            Limit: 100 // Fetch latest 100 metrics
        };

        const { Items } = await client.send(new QueryCommand(params));
        
        const metrics = Items ? Items.map(item => unmarshall(item)) : [];

        return {
            statusCode: 200,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify(metrics)
        };
    } catch (err) {
        console.error("Query Error:", err);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Failed to fetch metrics" })
        };
    }
};