import { DynamoDBClient, PutItemCommand } from "@aws-sdk/client-dynamodb";
import { marshall } from "@aws-sdk/util-dynamodb";

const client = new DynamoDBClient({ region: process.env.AWS_REGION });

export const handler = async (event) => {
    try {
        const body = JSON.parse(event.body);
        
        // Single-Table Design: PK (Partition Key) = EndpointId, SK (Sort Key) = Timestamp
        const params = {
            TableName: process.env.DYNAMODB_TABLE_NAME,
            Item: marshall({
                pk: `ENDPOINT#${body.endpointId}`,
                sk: `METRIC#${Date.now()}`,
                latency: Number(body.latency),
                statusCode: Number(body.statusCode),
                hasError: body.statusCode >= 400
            })
        };

        await client.send(new PutItemCommand(params));

        return {
            statusCode: 201,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ message: "Metric ingested successfully" })
        };
    } catch (err) {
        console.error("Ingestion Error:", err);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Failed to ingest metric" })
        };
    }
};